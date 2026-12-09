# Fish Tank 2.0

An interactive generative graphics application originally developed in Macromedia Director in 2001, reconstructed from its Shockwave `.dcr` file for modern browsers using HTML5 Canvas and vanilla JavaScript.

## Getting started

Download [index.html](index.html) and open it in a web browser. The animation starts automatically with the controls visible. No installation, server, plugins, external libraries or internet connection are required.

## Controls

- **Dominant Color:** choose the base colour of the animated polygons.
- **Background Color:** independently choose the canvas background.
- **Rotation Speed / Orbit:** adjust rotational and orbital motion; use the direction buttons to reverse it.
- **Change Rate:** adjust the rate of colour changes.
- **Random Size / Num of objects:** control polygon size and population (up to 1,000 objects).
- **Gravity:** adjust attraction between objects.
- **Transparency / Trails:** adjust opacity from 0.01% to 100% in 0.01 percentage-point increments, and leave visual traces.
- **Stroke:** toggle polygon outlines on or off. Existing trails are preserved.
- **Reset / Help:** restore defaults or view the original help.

Press **C** (or **Escape**) to hide or show the controls. Click outside the control panel to hide or show it. Press **Enter** to pause or resume the animation.

- **PNG:** download the current canvas as a PNG image at its native pixel resolution, including accumulated trails but excluding interface controls.

## Experimental sound engine (audio branch)

Open **Sound** and click **Enable sound** to activate native Web Audio synthesis. Sound is off by default. No samples, audio files, or external dependencies are used.

- **Continuous:** sustained voices selected by object velocity, with unquantized pitch determined by RGB colour and polygon size and compactness, stereo pan by horizontal position and amplitude by speed and size.
- **Encounters:** plucks triggered by new collisions between actual transformed polygons (default), with optional neighbour and proximity modes. A sustained overlap does not retrigger; separation and renewed contact do. Each collision excites two independent voices simultaneously, one per polygon, and sums their signals. Each voice uses its own RGB colour, size, compactness, skew and horizontal position; relative speed affects amplitude. Larger polygons have longer pluck decays. Density and event rate apply per collision; two available voices are required, so collisions are skipped rather than partially played when the polyphony limit is reached.
- **Engine switches:** Continuous and Encounters can be switched on or off independently of their volume settings. Collision detection is skipped when Encounters is off.
- **Continuous timbre:** Sine or FM. In FM mode the green and blue colour channels, geometric compactness and skew influence modulation ratio and depth, with adjustable harmonicity.
- **Encounter timbre:** Modal (default), Sine or FM. Modal uses an original designed bank of 2–12 inharmonic sine partials per object, with geometry-dependent frequency ratios, colour-dependent spectral weights and damping, and faster decay of higher partials. It is not a physical membrane simulation. Each collision excites both spectra separately. The Harmonicity slider interpolates between inharmonic and integer ratios; Decay sets the overall resonance duration.
- **Polyphony:** up to 128 continuous and 64 encounter voices (minimum 2), with independent levels, event probability, event rate, frequency range, decay and proximity radius.
- **Master:** overall level; compression and soft peak saturation protect the output. Mute silences the audio without stopping the graphics.

Pausing the animation also fades out the sound. Collision testing uses the visible polygon geometry at each simulation step; it does not change the visual motion or introduce physical bouncing. This branch is experimental; audio performance and musical results need testing on actual devices.

## Mobile devices

On small screens and supported touch devices, the controls automatically switch to a larger, two-column touch-friendly layout. Use **Hide** to dismiss the controls, tap outside the controls to hide or show them, and use **Pause** to pause or resume animation. The controls can scroll on short screens, including landscape orientation. The desktop layout remains unchanged.

## Reconstruction

The animation fills the entire browser viewport at any aspect ratio, with no fixed 640 × 480 boundary. Objects retain their relative positions when the window is resized. The controls and logo retain their original positions within a centered 640 × 480 reference overlay. The controls keep their compact size on larger windows and shrink only when necessary. The interface reuses graphics and help material recovered from the Director file, with transparent backgrounds, independent native colour pickers and improved label layout. The Help screen also includes a short note about the work's origins in 2001 and its revival.

The motion engine and some interface details have been reimplemented in JavaScript and are approximate rather than an exact reproduction of the compiled Lingo code. The application runs natively in the browser without Shockwave emulation.
