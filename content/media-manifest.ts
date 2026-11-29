import { z } from 'zod';

export const mediaAssetSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  kind: z.enum(['image', 'video', 'image-to-video']),
  prompt: z.string().min(20),
  /** Provider model endpoint. Kept alongside the prompt for reproducibility. */
  model: z.string().min(1),
  /** Local still used by the mock provider and as the image-to-video source. */
  source: z.string().min(1),
  aspectRatio: z.enum(['16:9', '9:16', '1:1', '4:3', '3:4']),
  durationSeconds: z.number().positive().nullable(),
  seed: z.number().int().nonnegative(),
  usage: z.enum(['hero', 'atmosphere', 'project-poster', 'project-loop', 'cinematic']),
  /** Rough budget in USD; actual provider pricing may differ. */
  estimatedCostUsd: z.number().nonnegative(),
  license: z.string().min(1),
});

export const mediaManifestSchema = z.object({
  version: z.literal(1),
  assets: z.array(mediaAssetSchema),
});

export type MediaAsset = z.infer<typeof mediaAssetSchema>;
export type MediaManifest = z.infer<typeof mediaManifestSchema>;

export const mediaManifest = mediaManifestSchema.parse({
  version: 1,
  assets: [
    {
      id: 'hero-loop',
      kind: 'image-to-video',
      prompt:
        'Seamless abstract sci-fi loop: liquid chrome ribbons folding through near-black space, electric cyan and violet rim light, fine film grain, slow volumetric drift, no text, no faces, cinematic wide composition, dark negative space on the left for typography',
      model: 'alibaba/wan-3.0/image-to-video',
      source: 'assets/media-source/hero.jpg',
      aspectRatio: '16:9',
      durationSeconds: 8,
      seed: 90210,
      usage: 'hero',
      estimatedCostUsd: 0.9,
      license: 'Higgsfield API terms; generated output used under account terms.',
    },
    {
      id: 'atmosphere-contact',
      kind: 'image',
      prompt:
        'Subtle dark topographic mesh made of hairline cyan contours over near-black, soft violet bloom in one corner, fine grain, minimal abstract background, no text',
      model: 'higgsfield-ai/soul/v2/standard',
      source: 'assets/media-source/atmosphere-contact.jpg',
      aspectRatio: '16:9',
      durationSeconds: null,
      seed: 4815,
      usage: 'atmosphere',
      estimatedCostUsd: 0.08,
      license: 'Higgsfield API terms; generated output used under account terms.',
    },
    {
      id: 'project-telegram',
      kind: 'image-to-video',
      prompt:
        'Abstract dark interface visualization: glowing chat nodes connected by thin cyan routes, packets of light moving between them, shallow depth of field, near-black background, no readable text, no people',
      model: 'alibaba/wan-3.0/image-to-video',
      source: 'assets/media-source/project-telegram.jpg',
      aspectRatio: '16:9',
      durationSeconds: 3,
      seed: 1731,
      usage: 'project-loop',
      estimatedCostUsd: 0.35,
      license: 'Higgsfield API terms; generated output used under account terms.',
    },
    {
      id: 'project-trading',
      kind: 'image-to-video',
      prompt:
        'Abstract financial data sculpture: luminous cyan and violet ribbons rising like candlesticks through black glass, slow parallax, matte black background, no text, no charts with numbers, no people',
      model: 'alibaba/wan-3.0/image-to-video',
      source: 'assets/media-source/project-trading.jpg',
      aspectRatio: '16:9',
      durationSeconds: 3,
      seed: 2277,
      usage: 'project-loop',
      estimatedCostUsd: 0.35,
      license: 'Higgsfield API terms; generated output used under account terms.',
    },
    {
      id: 'project-helpdesk',
      kind: 'image-to-video',
      prompt:
        'Abstract knowledge-base visualization: stacked translucent document planes floating in dark space, a single lime beam passing through them, soft bloom, no readable text, no people',
      model: 'alibaba/wan-3.0/image-to-video',
      source: 'assets/media-source/project-helpdesk.jpg',
      aspectRatio: '16:9',
      durationSeconds: 3,
      seed: 3301,
      usage: 'project-loop',
      estimatedCostUsd: 0.35,
      license: 'Higgsfield API terms; generated output used under account terms.',
    },
    {
      id: 'project-rovodev',
      kind: 'image-to-video',
      prompt:
        'Abstract terminal monolith: dark glass slab with columns of amber and cyan light glyphs, fine grid, volumetric fog, slow camera drift, no readable language, no people',
      model: 'alibaba/wan-3.0/image-to-video',
      source: 'assets/media-source/project-rovodev.jpg',
      aspectRatio: '16:9',
      durationSeconds: 3,
      seed: 4407,
      usage: 'project-loop',
      estimatedCostUsd: 0.35,
      license: 'Higgsfield API terms; generated output used under account terms.',
    },
  ],
});

export const mediaEstimate = mediaManifest.assets.reduce(
  (sum, asset) => sum + asset.estimatedCostUsd,
  0,
);
