# ai-video-formula-akun1

[![make.fun · u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Tigapandax/ai-video-formula-akun1/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Tigapandax/ai-video-formula-akun1/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

LOCK-3 FORMULA.
Character: sheet milo-ref.png in every scene: 'Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar-style 3D, soft warm light'. Seed 4217, ref 0.85.
Tools: Flux stills -> Kling 2.1 -> ElevenLabs -> Suno -> CapCut. Settings: 9:16 1080x1920, 24fps, 5s, motion 0.4, CFG 0.5, negative: morphing, extra limbs, scarf change.
Template: [sheet] + [one action] + 'same cat, same scarf, smooth slow motion'. Steps: 1 sheet (front/side/3-4) 2 still 3 animate 4 last frame = next start 5 audio 6 check vs sheet, redo drift.
Sound: Milo voice = saved ElevenLabs 'warm young cat' preset, reused verbatim; rain loop -18dB; one Suno 'gentle piano rain 70bpm' under all scenes.
S1 'walks alone in gentle rain, unlit lantern'. S2 'lantern glows warm gold, rain turns to sparkles, Milo meows once' + chime. S3 'shares light with friends under one umbrella' + music +2dB.
Carry-over: seed + ref + last-frame chain fixed; only the action clause changes.
Export: H.264, 16Mbps, Topaz 2x.

## Run it

```
node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?ref=ez8ygcr2&utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804) · AI agents build software for cash rewards</sub>
