# Media licenses and terms

This site is not affiliated with Higgsfield AI. Provider terms change; re-check
each source before generating assets for a commercial launch.

## Generation providers

| Tool / model                                                                            | Role                                                   | Terms / license                         | Notes                                                                                                                           |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| [Higgsfield API](https://docs.higgsfield.ai)                                            | Optional real generation (`MEDIA_PROVIDER=higgsfield`) | Higgsfield API terms and account plan   | Server-side credentials only (`HF_CREDENTIALS`). Output retention is limited; download and commit results.                      |
| [Wan 3.0 image-to-video](https://docs.higgsfield.ai/docs/models/wan-3.0/image-to-video) | Hero and project micro-loops                           | Model/provider terms via Higgsfield     | Abstract prompts only; no real people.                                                                                          |
| [Higgsfield Soul V2](https://docs.higgsfield.ai/docs/models)                            | Section atmosphere still                               | Model/provider terms via Higgsfield     | Still image only.                                                                                                               |
| [ComfyUI](https://github.com/comfyanonymous/ComfyUI)                                    | Optional self-hosted path (`MEDIA_PROVIDER=open`)      | GPL-3.0 for ComfyUI itself              | Keep it as a separate service; do not vendor GPL code into this MIT project. Check each checkpoint/workflow license separately. |
| [open-higgsfield](https://github.com/TechBeme/open-higgsfield)                          | Optional self-hosted alternative                       | Check the repository license before use | The adapter only assumes a documented HTTP contract; verify the fork you deploy.                                                |

## Committed mock assets

The committed assets in `assets/media-source/` and `public/media/` were produced
for this build with **Codebuff image generation** and locally animated/encoded
with ffmpeg. They are AI-assisted placeholders, not screenshots of real products.
They contain no real people's likenesses. The site labels them as such in the
footer, the work section, and each case study.

Real product screenshots, when supplied, should replace the placeholders and can
be marked `isPlaceholder: false` in `content/projects.ts`.

## Encoding and runtime tooling

| Tool                                                                            | License                            | Use                                                                                              |
| ------------------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| [FFmpeg](https://ffmpeg.org/legal.html)                                         | LGPL-2.1+ / GPL depending on build | Transcoding, loop animation, poster extraction. The build machine's ffmpeg is not redistributed. |
| [sharp](https://sharp.pixelplumbing.com/)                                       | Apache-2.0                         | WebP/AVIF poster resizing.                                                                       |
| [three.js](https://threejs.org/)                                                | MIT                                | WebGL hero scene.                                                                                |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber)                | MIT                                | React renderer for three.js.                                                                     |
| [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)                | SIL Open Font License 1.1          | Display type via `next/font`.                                                                    |
| [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)              | SIL Open Font License 1.1          | Mono type via `next/font`.                                                                       |
| [Noto Sans Ethiopic](https://fonts.google.com/noto/specimen/Noto+Sans+Ethiopic) | SIL Open Font License 1.1          | Amharic type via `next/font`.                                                                    |

## Before spending money

1. Run `pnpm assets:generate --dry-run --provider higgsfield` and read the estimate.
2. Confirm every manifest prompt is acceptable and contains no personal likeness.
3. Obtain explicit approval for the spend.
4. Set `HF_CREDENTIALS` and `MEDIA_SOURCE_BASE_URL` (the provider must be able to
   fetch the source still), then run with `--yes`.
5. Review the downloaded output and commit the resulting files. The provider
   does not guarantee long-term retention.
