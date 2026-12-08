# copper-free-brake-pads

"The Pad That Lost Its Copper": a 9-minute animated talk on eco-friendly and copper-free brake friction materials, built as an HTML/GSAP deck with a click-through beat engine.

Watch the talk: https://mematibas42.github.io/copper-free-brake-pads/

![Frame from the talk: the high-jump bar for brake wear reductions](docs/preview.png)

## What it covers

Twelve scenes (S0 to S11), English, for the ME463 Tribology course at İzmir Kâtip Çelebi University. It is a literature-review talk, so every claim carries a short APA source line in the bottom corner. The numbers below are the ones shown or spoken in the scenes:

- **Why copper leaves (S1):** friction materials are the largest source of copper released to the environment; the US voluntary agreement sets Cu < 5 % from 2021 and Cu < 0.5 % from 2025.
- **Copper's four jobs (S2):** stable friction, lower wear, heat conduction, noise damping. It also helps build the contact plateaus that carry the load: 50–500 µm across, about 10–20 % of the pad, with secondary plateaus 5–10 µm thick.
- **Four substitute families (S3):** metallic, mineral and ceramic, carbon and solid lubricants, bio-based (which break down near 250 °C). A biomass + carbon-fibre pad held friction at 0.35–0.48 and cut fade from 25 % (copper) to about 9 %.
- **Wear scoreboard (S4):** against each study's own copper pad, wheat straw + carbon fibre wore 29 % less, Zn–Fe powder 27 % less, 3 % stainless-steel particles 17 % less, Fe–Al 9 % less; stainless-steel swarf wore 11 % more and lignocellulosic fibre 27 % more.
- **Test scale and heat (S5):** 16 studies on four rig types (pin-on-disc, small-sample, Chase SAE J661 peaking at about 343 °C, full-scale dynamometer JASO C 406 up to 550 °C). At full scale the copper pad won fade in 3 of 3 comparisons.
- **Euro 7 (S6):** brake PM10 limit of 7 mg/km per car (3 mg/km for pure electric) to the end of 2029, 3 mg/km for all powertrains from 2035; measured 2.2–9.5 mg/km for a single disc brake. Commercial copper-free pads were not lower-emitting.
- **Wear budget (S7):** brake PM10 is 35–49 % of pad and disc mass loss (40–42 % in WLTP-Brake reviews); to meet 7 mg/km one front brake may lose only 4.8–6.7 mg/km, and 2.0–2.9 mg/km for 3 mg/km.
- **The high jump (S8):** of 41 front disc brakes (27 ECE metallic pads, 14 NAO pads), the median metallic-pad brake needs 56 % less wear for 7 mg/km and 81 % for 3 mg/km. The best copper-free pad gave 28.7 % (about 29 %), lifting 3 of 27 brakes to 5 of 27. The big cuts came from the pad class and disc: NAO pads 62 %, coated discs 57 %, carbon-ceramic discs 81 %.
- **Evidence quality (S9):** wear tests scatter by 4–10 %, so below about 10 % difference one test cannot separate two pads and four or more tests per pad are needed; 6 of the 16 studies had no copper pad to compare with.
- **A fair test (S10):** a minimum test plan as a recipe: matched copper reference, three or more pads with mean and SD, fade equation stated, thermal screen, PM10 and mass loss in the same WLTP-Brake test, full-scale confirmation.
- **Conclusion (S11):** zero copper is not the finish line, low wear is.

The study figures come from the published literature cited on each slide (for example Tian et al., 2026; Giechaskiel et al., 2024; Grigoratos et al., 2023). The "Figure 4" and "Table 2" references point to the author's review report, which is not part of this repository.

## Design rule

Few words, one visual metaphor per scene, and nothing on screen without a source:

- One assertion headline per beat (at most about nine words) and one big number at a time; no bullet lists except in the deliberately boring opening slide.
- Colour is meaning in every scene: copper is orange, copper-free is teal, the Euro 7 limit is red.
- Every claim has a short APA source line in the HUD, cleared on beats with no claim.
- Every frame is a deterministic function of timeline time (seeded RNG, no wall clock), so the presenter can step forwards and backwards. Design notes: [docs/design-notes.md](docs/design-notes.md).

```
engine/    deck.js (beat engine, render mode), kit.js (helpers), audio.js (Web Audio), deck.css
scenes/    s00_boring, s01_river, s02_jobs, s03_auditions, s04_scoreboard, s05_zoomout,
           s06_referee, s07_budget, s08_highjump, s09_penalty, s10_recipe, s11_end
assets/    fonts/, img/ (cut-outs, grain), audio/{sfx,music}/
prompts/   text prompts for the generated images
tools/     bundle.py, audio synthesis, cut-out, screenshot and render helpers
docs/      preview.png, thumb.png, design-notes.md
index.html, presenter.html
```

## Run

```sh
python3 -m http.server 8463
# open http://127.0.0.1:8463/index.html
```

GSAP is loaded from jsDelivr, so the first load needs network access. Serve over HTTP rather than opening the file directly (the scenes `fetch` audio).

| Key | Action |
|---|---|
| → / Space / Enter / PageDown | next beat |
| ← / Backspace / PageUp | back (rewinds at 2.4x) |
| F | fullscreen |
| P | open presenter window (`presenter.html`: timer, notes, next note; its keys also drive the deck) |
| N | show speaker notes |
| M | mute |
| B | black screen |
| G | go to scene number |
| `#5.0` in the URL | jump to scene 5, beat 0 |

## Build the single-file version

```sh
python3 -I tools/bundle.py . The_Pad_That_Lost_Its_Copper.html
```

This inlines scripts, styles, fonts, audio and images into one HTML file that works offline from `file://`. The GSAP scripts are downloaded from the CDN at build time, so the output embeds GSAP; check the GSAP license (below) before redistributing it. The built file is not committed; attach it to a release if you want to share it.

Optional tools (not needed to run the talk):

- `tools/sceneshot.js`, `shot.js`, `seams.js`, `framecost.js`, `perf.js`, `show_check.js`, `bundle_check.js`, `render_mp4.js`: deterministic frame checks and video rendering with Playwright. Set `PLAYWRIGHT_CORE` (path to `playwright-core`) and optionally `CHROME_PATH`; they expect the static server on port 8463.
- `tools/make_audio.py`, `tools/mix_audio.py`, `tools/cutout.py`: audio synthesis, mixdown and image cut-out (`pip install -r requirements-tools.txt`, ffmpeg).

## Assets

- **Audio:** every sound effect and music bed in `assets/audio/` is synthesised by `tools/make_audio.py` (no external samples). The grain texture is procedural noise.
- **Images:** the raster images (brake disc, pad, trout, in `assets/img/`) were AI-generated from the text prompts in `prompts/` and post-processed with `tools/cutout.py` (background removal, trim, resize). All other artwork is hand-built SVG and canvas code in `scenes/`.

## Third-party notices

- **GSAP** 3.13.0 (core, CustomEase, MotionPathPlugin) © Webflow / GreenSock, loaded from jsDelivr and not included in this repository. GSAP is free under the [Standard "No Charge" License](https://gsap.com/standard-license); it restricts use in tools that compete with Webflow's visual animation builder and requires keeping the notices in the GSAP files.
- **Fonts** (in `assets/fonts/`, SIL Open Font License 1.1, see [OFL.txt](assets/fonts/OFL.txt) and [assets/fonts/README.md](assets/fonts/README.md)): Fraunces, Inter Tight, JetBrains Mono.

## License

Code: [MIT](LICENSE), © 2026 Furkan Şahin. Talk content (text, drawings, scene design): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Fonts keep the OFL; GSAP keeps its own license. Cited papers and figures remain the property of their authors.
