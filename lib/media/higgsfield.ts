import type {
  MediaJob,
  MediaPollResult,
  MediaProvider,
  MediaSubmission,
  MediaStatus,
} from './types';

const BASE_URL = 'https://api.higgsfield.ai';

type SubmissionResponse = {
  request_id?: string;
  status_url?: string;
  cancel_url?: string;
  detail?: string;
};

type StatusResponse = {
  status?: string;
  images?: { url?: string }[];
  video?: { url?: string };
  error?: string;
  detail?: string;
};

function authHeader(credentials: string) {
  if (!credentials.includes(':')) {
    throw new Error('HF_CREDENTIALS must be in the form "key-id:key-secret".');
  }
  return `Key ${credentials}`;
}

function mapStatus(status: string | undefined): MediaStatus {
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

export function createHiggsfieldProvider(
  credentials = process.env.HF_CREDENTIALS ?? '',
): MediaProvider {
  const authorization = authHeader(credentials);

  return {
    name: 'higgsfield',

    async submit(job: MediaJob): Promise<MediaSubmission> {
      if (!job.sourceUrl) {
        throw new Error(
          `Asset "${job.id}" needs a public source image. Set MEDIA_SOURCE_BASE_URL so ${job.sourceUrl ?? 'the source'} can be fetched by the provider.`,
        );
      }

      const response = await fetch(`${BASE_URL}/${job.model}`, {
        method: 'POST',
        headers: {
          Authorization: authorization,
          'Content-Type': 'application/json',
          'Idempotency-Key': crypto.randomUUID(),
        },
        body: JSON.stringify({
          prompt: job.prompt,
          image_url: job.sourceUrl,
        }),
      });

      const data = (await response.json()) as SubmissionResponse;

      if (!response.ok || !data.request_id) {
        throw new Error(
          `Higgsfield submission failed (${response.status}): ${data.detail ?? 'no request id'}`,
        );
      }

      return {
        id: data.request_id,
        statusUrl: data.status_url,
        cancelUrl: data.cancel_url,
      };
    },

    async poll(id: string): Promise<MediaPollResult> {
      const response = await fetch(`${BASE_URL}/requests/${id}/status`, {
        headers: { Authorization: authorization },
        cache: 'no-store',
      });

      const data = (await response.json()) as StatusResponse;

      if (!response.ok) {
        return {
          status: 'failed',
          error: data.detail ?? `Status request failed (${response.status})`,
        };
      }

      const status = mapStatus(data.status);
      const outputUrl = data.video?.url ?? data.images?.find((image) => image.url)?.url;

      return {
        status,
        outputUrl,
        error: data.error,
      };
    },

    async download(result: MediaPollResult): Promise<Buffer> {
      if (!result.outputUrl) {
        throw new Error('Higgsfield result has no output URL');
      }

      const response = await fetch(result.outputUrl);
      if (!response.ok) {
        throw new Error(`Download failed (${response.status})`);
      }

      return Buffer.from(await response.arrayBuffer());
    },
  };
}
