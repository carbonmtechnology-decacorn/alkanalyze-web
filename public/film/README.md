# Film assets

The homepage runs on a code-drawn carbon-chain animation. Drop generated media here to layer it underneath, then set `filmAssets` in `src/data/story.ts` to `true`.

| File | Used for |
| --- | --- |
| `stage-1.jpg` to `stage-6.jpg` | Full-bleed still behind each stage (waste, YieldBoost, Magnet, precursors, specialty chemicals, SAF). 1920x1080, under 250 KB each. `stage-1.jpg` also sits behind the hero. |
| `hero.mp4` | Looping clip behind the hero headline (muted, hidden under reduced motion). `stage-1.jpg` is its poster. |
| `process.mp4` | One continuous clip of all six stages, scrubbed by scroll. |

Encode the video for smooth scrubbing (every frame a keyframe, no audio):

```
ffmpeg -i source.mp4 -an -vf "scale=1280:-2,fps=30" -c:v libx264 -preset veryfast -crf 24 -g 1 -pix_fmt yuv420p -movflags +faststart process.mp4
```
