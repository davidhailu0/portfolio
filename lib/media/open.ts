import type {
  MediaJob,
  MediaPollResult,
  MediaProvider,
  MediaSubmission,
  MediaStatus,
} from './types';

/**
 * Minimal HTTP contract for a self-hosted ComfyUI wrapper or open-higgsfield
 * fork:
 *
 *   POST   {endpoint}                 -> { request_id }
 *   GET    {endpoint}/requests/{id}/status -> { status, video_url | image_url }
 *   GET    {endpoint}/files/{name}    -> media bytes
 *
 * Set OPEN_MEDIA_ENDPOINT and, if the service requires it,
 * OPEN_MEDIA_API_KEY. See docs/media-licenses.md before choosing a backend.
 */
function normalizeStatus(status: string | undefined): MediaStatus {
  switch (status) {
    case 'queued':
    case 'in_progress':
    case 'completed':
    case 'failed':
    case 'nsfw':
    case 'canceled':
      return status;
    default:
      return 'failed';
  }
}

type OpenSubmission = {
  request_id?: string;
  id?: string;
  error?: string;
};

type OpenStatus = {
  status?: string;
  video_url?: string;
  image_url?: string;
  error?: string;
};

export function createOpenProvider(
  endpoint = process.env.OPEN_MEDIA_ENDPOINT ?? '',
  apiKey = process.env.OPEN_MEDIA_API_KEY ?? '',
): MediaProvider {
  if (!endpoint) {
    throw new Error('OPEN_MEDIA_ENDPOINT is required for MEDIA_PROVIDER=open.');
  }

  const base = endpoint.replace(/\/$/, '');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  return {
    name: 'open',

    async submit(job: MediaJob): Promise<MediaSubmission> {
      const response = await fetch(base, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          prompt: job.prompt,
          model: job.model,
          kind: job.kind,
          image_url: job.sourceUrl,
          aspect_ratio: job.aspectRatio,
          duration_seconds: job.durationSeconds,
          seed: job.seed,
        }),
      });

      const data = (await response.json()) as OpenSubmission;
      const id = data.request_id ?? data.id;

      if (!response.ok || !id) {
        throw new Error(
          `Open media submission failed (${response.status}): ${data.error ?? 'no request id'}`,
        );
      }

      return { id };
    },

    async poll(id: string): Promise<MediaPollResult> {
      const response = await fetch(`${base}/requests/${id}/status`, {
        headers,
        cache: 'no-store',
      });

      const data = (await response.json()) as OpenStatus;

      if (!response.ok) {
        return {
          status: 'failed',
          error: data.error ?? `Status request failed (${response.status})`,
        };
      }

      return {
        status: normalizeStatus(data.status),
        outputUrl: data.video_url ?? data.image_url,
        error: data.error,
      };
    },

    async download(result: MediaPollResult): Promise<Buffer> {
      if (!result.outputUrl) {
        throw new Error('Open media result has no output URL');
      }

      const response = await fetch(result.outputUrl);
      if (!response.ok) {
        throw new Error(`Download failed (${response.status})`);
      }

      return Buffer.from(await response.arrayBuffer());
    },
  };
}
