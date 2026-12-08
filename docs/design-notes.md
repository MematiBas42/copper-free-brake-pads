# Design notes

How the deck is put together, for anyone who wants to reuse the engine or write a scene.

## Beat engine

`engine/deck.js` runs a fixed 1920x1080 stage scaled to the window. Each scene is one file in `scenes/` calling `Deck.scene({ id, title, speaker, music, hud, notes, holds, build })`.

- `build(root, k)` returns `{ tl, ambient? }`. `tl` is a paused GSAP timeline; the labels `b0`, `b1`, ... mark the **end** of each beat. `0 -> b0` is the entrance, which must fully cover the previous scene.
- → plays to the next label; ← seeks back at 2.4x. The engine can also render the whole show frame by frame (`?render`) for video export.
- `ambient(t)` is optional idle life (dust, water shimmer, breathing) and must be a pure function of time.
- `#N.B` in the URL jumps to scene N, beat B.

## Determinism

Everything visible is a function of timeline time, so seeking forwards or backwards gives the same pixels:

- canvas drawing runs from a proxy tween's `onUpdate`, never from accumulated state or the wall clock;
- random values come from the seeded `k.rng(seed)`, never `Math.random()`;
- CSS is scoped per scene (`.s-<id>`), and sounds are `tl.call(k.sfx(...))`, which only fires when playing forward.

## Look

- Palette variables in `engine/deck.css`: copper `--cu`, copper-free `--free`, Euro 7 limit `--limit`, plus ink, paper and night. Colour keeps the same meaning in every scene.
- Fonts: Fraunces for headlines, Inter Tight for text, JetBrains Mono for labels and numbers.
- Motion: entrances `expo.out` / `power3.out`, settles `back.out(1.4)`, camera moves `power2.inOut`; nothing linear. Each beat is a short anticipation, the action, a settle.
- Headlines use `Kit.headline` (masked word reveal) and enter when the point is said, not before.
- Each scene has one visual metaphor and one surprise moment: dust washing into a river, a stamp knocking copper out, a high-jump bar that rises mid-jump, a trophy that cracks.

## Sources and notes

`k.source('Author et al., year')` sets the APA line in the HUD for the current beat; `k.source('')` clears it. `notes` holds the spoken text per beat (shown with `N` and in the presenter window); `holds` is the pause in seconds after each beat, used only by the automatic render mode.
