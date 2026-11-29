export type MediaJob = {
  id: string;
  kind: 'image' | 'video' | 'image-to-video';
  prompt: string;
  model: string;
  sourceUrl?: string;
  aspectRatio: string;
  durationSeconds: number | null;
  seed: number;
};

export type MediaSubmission = {
  id: string;
  statusUrl?: string;
  cancelUrl?: string;
};

export type MediaStatus =
  'queued' | 'in_progress' | 'completed' | 'failed' | 'nsfw' | 'canceled';

export type MediaPollResult = {
  status: MediaStatus;
  outputUrl?: string;
  error?: string;
};

export type MediaProvider = {
  name: string;
  submit(job: MediaJob): Promise<MediaSubmission>;
  poll(id: string): Promise<MediaPollResult>;
  download(result: MediaPollResult): Promise<Buffer>;
};
