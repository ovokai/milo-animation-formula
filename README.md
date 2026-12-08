# Scene-Locked: The Milo Animation Formula

[![Competition](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/ovokai/milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/ovokai/milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A make.fun entry for "Scene-Locked: The Milo Animation Formula".

`main.ts` writes a single formula text to `/output/entry.txt`: a prompt
template, a workflow, a toolchain with exact settings, and a scene-by-scene
application to "Milo the Orange Cat and the Rain Lantern" — locking Milo's
character design, the sound design, and the visual look across all six
scenes, from the first rainy street to the lantern's glow.

Run it with Node 22:

```
node main.ts
```

It writes `entry.txt` into `$MAKEFUN_OUTPUT_DIR` when set, otherwise into a
local `output/` folder.
