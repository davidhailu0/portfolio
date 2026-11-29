import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type {
  MediaJob,
  MediaPollResult,
  MediaProvider,
  MediaSubmission,
} from './types';

/**
 * The mock provider resolves each manifest source to a bundled file. It
 * implements the same lifecycle as a remote provider so the generation script
 * exercises identical code paths with no credentials or spend.
 */
export function createMockProvider(cwd = process.cwd()): MediaProvider {
  const sources = new Map<string, string>();

  return {
    name: 'mock',
    async submit(job: MediaJob): Promise<MediaSubmission> {
      const sourcePath = path.resolve(cwd, sourceForId(job));
      sources.set(job.id, sourcePath);
      return { id: job.id };
    },
    async poll(id: string): Promise<MediaPollResult> {
      const source = sources.get(id);
      if (!source) {
        return { status: 'failed', error: `Unknown mock job ${id}` };
      }
      return { status: 'completed', outputUrl: `file://${source}` };
    },
    async download(result: MediaPollResult): Promise<Buffer> {
      if (!result.outputUrl?.startsWith('file://')) {
        throw new Error('Mock provider expected a local file URL');
      }
      return readFile(result.outputUrl.replace('file://', ''));
    },
  };
}

const sourceByUsage: Record<string, string> = {
  'hero-loop': 'assets/media-source/hero.jpg',
  'atmosphere-contact': 'assets/media-source/atmosphere-contact.jpg',
  'project-telegram': 'assets/media-source/project-telegram.jpg',
  'project-trading': 'assets/media-source/project-trading.jpg',
  'project-helpdesk': 'assets/media-source/project-helpdesk.jpg',
  'project-rovodev': 'assets/media-source/project-rovodev.jpg',
};

function sourceForId(job: MediaJob) {
  return sourceByUsage[job.id] ?? `assets/media-source/${job.id}.jpg`;
}
