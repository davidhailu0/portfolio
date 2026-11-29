import { createHiggsfieldProvider } from './higgsfield';
import { createMockProvider } from './mock';
import { createOpenProvider } from './open';
import type { MediaProvider } from './types';

export type MediaProviderName = 'mock' | 'higgsfield' | 'open';

export function createMediaProvider(name: MediaProviderName): MediaProvider {
  switch (name) {
    case 'higgsfield':
      return createHiggsfieldProvider();
    case 'open':
      return createOpenProvider();
    case 'mock':
    default:
      return createMockProvider();
  }
}

export type { MediaJob, MediaPollResult, MediaProvider } from './types';
