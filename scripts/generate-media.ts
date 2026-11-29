import 'dotenv/config';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';
import {
  mediaEstimate,
  mediaManifest,
  type MediaAsset,
} from '../content/media-manifest';
import {
  createMediaProvider,
  type MediaPollResult,
  type MediaProvider,
  type MediaProviderName,
} from '../lib/media';

const execFileAsync = promisify(execFile);

const CWD = process.cwd();
const MEDIA_DIR = path.join(CWD, 'public', 'media');
const LOCK_PATH = path.join(CWD, 'content', 'media.lock.json');
const SCRIPT_VERSION = 1;

const TERMINAL_STATUSES = new Set<MediaPollResult['status']>([
  'completed',
  'failed',
  'nsfw',
  'canceled',
]);

type LockEntry = {
  hash: string;
  generatedAt: string;
  provider: string;
  outputs: Record<string, number>;
};

type LockFile = Record<string, LockEntry>;

type InputFile = {
  path: string;
  isVideo: boolean;
};

const args = process.argv.slice(2);

function flag(name: string) {
  return args.includes(name);
}

function value(name: string) {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
}

const providerArg = value('--provider') ?? process.env.MEDIA_PROVIDER ?? 'mock';
const providerName = ['mock', 'higgsfield', 'open'].includes(providerArg)
  ? (providerArg as MediaProviderName)
  : null;

if (!providerName) {
  console.error(`Unknown provider "${providerArg}". Use mock, higgsfield or open.`);
  process.exit(1);
}

const selectedProvider: MediaProviderName = providerName;

const onlyId = value('--only');
const isDryRun = flag('--dry-run');
const isForced = flag('--force');
const hasApproval = flag('--yes');

function hashAsset(asset: MediaAsset) {
  return createHash('sha256')
    .update(JSON.stringify({ version: SCRIPT_VERSION, asset }))
    .digest('hex')
    .slice(0, 16);
}

async function readLock(): Promise<LockFile> {
  try {
    return JSON.parse(await readFile(LOCK_PATH, 'utf8')) as LockFile;
  } catch {
    return {};
  }
}

function sourceUrlFor(asset: MediaAsset) {
  const base = process.env.MEDIA_SOURCE_BASE_URL?.replace(/\/$/, '');
  if (!base) return undefined;
  const relative = asset.source.replace(/^assets\//, '');
  return `${base}/${relative}`;
}

function describeInput(buffer: Buffer): { extension: string; isVideo: boolean } {
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    return { extension: 'jpg', isVideo: false };
  }
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return { extension: 'png', isVideo: false };
  }
  if (buffer.subarray(4, 8).toString() === 'ftyp') {
    return { extension: 'mp4', isVideo: true };
  }
  if (buffer.subarray(0, 4).toString('hex') === '1a45dfa3') {
    return { extension: 'webm', isVideo: true };
  }
  return { extension: 'bin', isVideo: false };
}

function animatedFilter(width: number, height: number, frames: number) {
  return [
    `scale=${Math.round(width * 1.5)}:-2`,
    `zoompan=z='1.05+0.035*sin(2*PI*on/${frames})':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=${width}x${height}:fps=25`,
    'format=yuv420p',
  ].join(',');
}

async function ffmpeg(argsList: string[]) {
  await execFileAsync(
    'ffmpeg',
    ['-hide_banner', '-loglevel', 'error', '-y', ...argsList],
    {
      maxBuffer: 16 * 1024 * 1024,
    },
  );
}

async function encodeStill(
  input: string,
  output: string,
  width: number,
  height: number,
  frames: number,
) {
  await ffmpeg([
    '-i',
    input,
    '-vf',
    animatedFilter(width, height, frames),
    '-frames:v',
    String(frames),
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '28',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    '-an',
    output,
  ]);
}

async function encodeVideo(
  input: string,
  output: string,
  width: number,
  height: number,
  duration: number,
) {
  await ffmpeg([
    '-i',
    input,
    '-t',
    String(duration),
    '-vf',
    `scale=${width}:${height}:force_original_aspect_ratio=increase,crop=${width}:${height},fps=25,format=yuv420p`,
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '27',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    '-an',
    output,
  ]);
}

async function encodeWebm(input: string, output: string) {
  await ffmpeg([
    '-i',
    input,
    '-c:v',
    'libvpx-vp9',
    '-crf',
    '37',
    '-b:v',
    '0',
    '-row-mt',
    '1',
    '-cpu-used',
    '4',
    '-pix_fmt',
    'yuv420p',
    '-an',
    output,
  ]);
}

async function encodeScrub(input: string, output: string) {
  await ffmpeg([
    '-i',
    input,
    '-vf',
    'scale=960:540:force_original_aspect_ratio=increase,crop=960:540,fps=25,format=yuv420p',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '25',
    '-g',
    '1',
    '-keyint_min',
    '1',
    '-sc_threshold',
    '0',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    '-an',
    output,
  ]);
}

async function extractPoster(input: InputFile, outputPng: string) {
  if (!input.isVideo) {
    await sharp(input.path).png().toFile(outputPng);
    return;
  }

  await ffmpeg(['-ss', '0.4', '-i', input.path, '-frames:v', '1', outputPng]);
}

async function writePosters(
  input: InputFile,
  posterBase: string,
  width: number,
  tempDir: string,
) {
  const png = path.join(tempDir, `${posterBase}.png`);
  await extractPoster(input, png);

  const webpPath = path.join(MEDIA_DIR, `${posterBase}.webp`);
  const avifPath = path.join(MEDIA_DIR, `${posterBase}.avif`);

  await sharp(png)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(webpPath);

  await sharp(png)
    .resize({ width, withoutEnlargement: true })
    .avif({ quality: 55 })
    .toFile(avifPath);

  return [webpPath, avifPath];
}

async function processAsset(asset: MediaAsset, input: InputFile, tempDir: string) {
  const outputs: string[] = [];
  const isHero = asset.id === 'hero-loop';
  const posterBase = isHero ? 'hero-poster' : `${asset.id}-poster`;
  const videoBase = asset.id;
  const width = isHero ? 1280 : 960;
  const height = isHero ? 720 : 540;

  outputs.push(
    ...(await writePosters(input, posterBase, isHero ? 1600 : 1280, tempDir)),
  );

  if (asset.kind === 'image') {
    return outputs;
  }

  const desktopPath = path.join(MEDIA_DIR, `${videoBase}.mp4`);
  const frames = Math.round((asset.durationSeconds ?? 3) * 25);

  if (input.isVideo) {
    await encodeVideo(
      input.path,
      desktopPath,
      width,
      height,
      asset.durationSeconds ?? 5,
    );
  } else {
    await encodeStill(input.path, desktopPath, width, height, frames);
  }
  outputs.push(desktopPath);

  if (isHero) {
    const mobilePath = path.join(MEDIA_DIR, 'hero-loop-mobile.mp4');
    if (input.isVideo) {
      await encodeVideo(input.path, mobilePath, 960, 540, asset.durationSeconds ?? 8);
    } else {
      await encodeStill(input.path, mobilePath, 960, 540, frames);
    }
    outputs.push(mobilePath);
  }

  const webmPath = path.join(MEDIA_DIR, `${videoBase}.webm`);
  await encodeWebm(desktopPath, webmPath);
  outputs.push(webmPath);

  if (isHero) {
    const scrubPath = path.join(MEDIA_DIR, 'hero-scrub.mp4');
    await encodeScrub(desktopPath, scrubPath);
    outputs.push(scrubPath);
  }

  return outputs;
}

async function pollUntilDone(provider: MediaProvider, id: string) {
  const deadline = Date.now() + 10 * 60 * 1000;

  while (Date.now() < deadline) {
    const result = await provider.poll(id);
    if (TERMINAL_STATUSES.has(result.status)) return result;
    await new Promise((resolve) => setTimeout(resolve, 4000));
  }

  throw new Error(`Timed out waiting for provider job ${id}`);
}

async function main() {
  const assets = onlyId
    ? mediaManifest.assets.filter((asset) => asset.id === onlyId)
    : mediaManifest.assets;

  if (assets.length === 0) {
    console.error(`No manifest asset matches --only "${onlyId}".`);
    process.exit(1);
  }

  const estimate = assets.reduce((sum, asset) => sum + asset.estimatedCostUsd, 0);

  console.log('');
  console.log(`Media provider: ${providerName}`);
  console.log(`Assets: ${assets.length}`);
  console.log('');
  console.log(
    'ID                          MODEL                                EST. USD',
  );
  for (const asset of assets) {
    console.log(
      `${asset.id.padEnd(27)} ${asset.model.padEnd(36)} ${asset.estimatedCostUsd.toFixed(2).padStart(8)}`,
    );
  }
  console.log('');
  console.log(`Estimated provider cost: $${estimate.toFixed(2)}`);
  console.log(`Full manifest estimate:  $${mediaEstimate.toFixed(2)}`);
  console.log('');

  if (isDryRun) {
    console.log('Dry run: no provider request was sent and no files were written.');
    if (providerName !== 'mock') {
      console.log(
        'Real generation requires `--yes` plus configured credentials, after you approve this estimate.',
      );
    }
    return;
  }

  if (providerName !== 'mock' && !hasApproval) {
    console.error('Refusing to spend on a remote provider without explicit approval.');
    console.error('Re-run with `--yes` after reviewing the estimate above.');
    process.exit(1);
  }

  await mkdir(MEDIA_DIR, { recursive: true });
  const tempDir = await mkdtemp(path.join(tmpdir(), 'portfolio-media-'));

  const lock = await readLock();
  const provider = createMediaProvider(selectedProvider);

  try {
    for (const asset of assets) {
      const hash = hashAsset(asset);
      const existing = lock[asset.id];
      const outputsExist = existing
        ? await Promise.all(
            Object.keys(existing.outputs).map(async (file) => {
              try {
                await stat(path.join(MEDIA_DIR, file));
                return true;
              } catch {
                return false;
              }
            }),
          )
        : [];

      if (!isForced && existing?.hash === hash && outputsExist.every(Boolean)) {
        console.log(`skip  ${asset.id} (unchanged)`);
        continue;
      }

      console.log(`gen   ${asset.id} ...`);

      const submission = await provider.submit({
        id: asset.id,
        kind: asset.kind,
        prompt: asset.prompt,
        model: asset.model,
        sourceUrl: sourceUrlFor(asset),
        aspectRatio: asset.aspectRatio,
        durationSeconds: asset.durationSeconds,
        seed: asset.seed,
      });

      const result = await pollUntilDone(provider, submission.id);

      if (result.status !== 'completed') {
        throw new Error(
          `Provider returned "${result.status}" for ${asset.id}: ${result.error ?? 'no detail'}`,
        );
      }

      const buffer = await provider.download(result);
      const detected = describeInput(buffer);

      if (detected.extension === 'bin') {
        throw new Error(
          `Unrecognised downloaded file for ${asset.id}; expected JPEG, PNG, MP4 or WebM.`,
        );
      }

      const inputPath = path.join(tempDir, `${asset.id}.${detected.extension}`);
      await writeFile(inputPath, buffer);

      const outputPaths = await processAsset(
        asset,
        { path: inputPath, isVideo: detected.isVideo },
        tempDir,
      );

      const outputSizes: Record<string, number> = {};
      for (const output of outputPaths) {
        const fileStat = await stat(output);
        outputSizes[path.basename(output)] = fileStat.size;
      }

      for (const [file, bytes] of Object.entries(outputSizes)) {
        const megabytes = bytes / (1024 * 1024);
        let budget = 3;
        if (file.startsWith('hero-loop-mobile') || !file.startsWith('hero-')) {
          budget = 1.5;
        }
        if (megabytes > budget) {
          console.warn(
            `warn  ${file} is ${megabytes.toFixed(2)}MB (budget ${budget}MB)`,
          );
        } else {
          console.log(`      ${file} — ${megabytes.toFixed(2)}MB`);
        }
      }

      lock[asset.id] = {
        hash,
        generatedAt: new Date().toISOString(),
        provider: selectedProvider,
        outputs: outputSizes,
      };
    }

    await writeFile(LOCK_PATH, `${JSON.stringify(lock, null, 2)}\n`);
    console.log('');
    console.log(`Wrote lockfile: ${path.relative(CWD, LOCK_PATH)}`);
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
