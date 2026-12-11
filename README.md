# Fish Tank 2.0

An interactive generative graphics application originally developed in Macromedia Director in 2001, reconstructed from its Shockwave `.dcr` file for modern browsers using HTML5 Canvas and vanilla JavaScript.

Project website: [ixi-audio.net](https://www.ixi-audio.net/).

## Getting started

Open [Fish Tank in your browser](https://enrike.github.io/FishTank/) or download [index.html](index.html) and open it locally. The original Help screen also serves as the introduction. Press **START** to begin the animation with the main controls visible and sound enabled. The screen contains the original artwork, the original Start bitmap button, and a short historical note. On narrow portrait screens the original lettering sits above the three thumbnails in a compact centered layout. No installation, server, plugins, external libraries or internet connection are required.

## Controls

- **Dominant Color:** choose the base colour of the animated polygons.
- **Background Color:** choose the canvas background and stereo reverberation. HSL luminosity controls nominal RT60 (0.25–6.5 s), saturation primarily controls the nominal equal-power wet mix (14–90%, with a smaller lightness contribution), and hue controls low-pass damping on a circular logarithmic scale (450 Hz red, 1.2 kHz yellow, 2.6 kHz green, 6.5 kHz cyan, 14 kHz blue, 3.4 kHz magenta at full saturation; neutral colours use 4.5 kHz). The wet return receives an additional 3.5 dB of gain for a more audible reverberant field; the final compressor and limiter remain in place. The room changes smoothly in real time. Background and dominant colours are randomized at startup and on every Random press;
- **Rotation Speed / Orbit:** adjust rotational and orbital motion; use the direction buttons to reverse it.
- **Change Rate:** adjust the rate of colour changes.
- **Size Range / Num of objects:** control polygon size and population (up to 1,000 objects).
- **Gravity:** adjust attraction between objects.
- **Movement Speed:** adjust translation speed from 0% (no translation) to 200% (twice the original speed), independently of rotation and colour changes.
- **Transparency / Trails:** adjust opacity from 0.01% to 100% in 0.01 percentage-point increments, and leave visual traces.
- **Trail Duration:** when Trails is on, fade accumulated marks toward the background colour over 0.1–20 seconds (1 s by default), using a logarithmic slider for finer adjustment of short trails, or select ∞ at the far right to preserve trails indefinitely. The duration corresponds to an exponential fade to approximately 1% of the original contrast. Changing the slider does not clear the canvas. Trails also enables a shared stereo feedback delay: repeat spacing and nominal decay increase with trail duration (about 57–805 ms spacing for 0.1–20 s). At ∞, the delay stops receiving new input and a spectral freeze takes over. Feedback remains below unity, the delay is allocated only when first needed, and switching Trails off stops new echoes while existing ones fade.
- **Stroke:** toggle polygon outlines on or off. Existing trails are preserved.
- **Pulses:** enabled by default; show a pair of expanding, fading polygon outlines matching each object's shape at impact at each new polygon collision, independently of audio. The outlines share the longest modal decay of each object, even when sound is disabled. Longer decays produce slower expansion and fading. Outlines follow their source objects and rotate with them. Movement Speed scales pulse progress live. Visual pulses follow the acoustic decay up to a maximum of three seconds of active animation time, even at very low movement speeds. Acoustic tails retain their independent duration if speed changes. They do not accumulate as trails.
- **Random:** randomize all visual and audio parameter values, colours, toggles and movement directions except Volume, which remains unchanged. The full object count range is reachable, with a bias toward lighter scenes. The sound on/off and pause states are preserved.

The controls, title and advanced sound panel fade out after five seconds of inactivity and reappear only when the stage is clicked or tapped. Pointer movement and keyboard interaction do not reveal a hidden interface. The cursor also disappears after five seconds of inactivity, but moving or clicking the pointer restores it independently. Dragging a control prevents the idle fade. Click or tap the drawing surface to hide or show the controls. Interactions with any control never toggle the panel. Press **Enter** to pause or resume the animation. Press **F** or the **Full** bitmap button to enter or exit fullscreen when supported by the browser.

- **Rec / Stop:** record the final stereo output, including reverberation, master volume and limiting, then download an uncompressed 16-bit PCM WAV at the audio context sample rate. A persistent red recording indicator displays captured duration and a separate Stop button remains accessible when the main controls fade out. Recording is active only between button presses and automatically saves at a 256 MiB memory limit (roughly 23 minutes at 48 kHz). AudioWorklet capture falls back to native ScriptProcessor where needed. No microphone or external service is used.
- **PNG:** download the current canvas as a PNG image at its native pixel resolution, including accumulated trails and visible pulses but excluding interface controls.

The **Help** bitmap button opens a translucent reference guide in English, Spanish and Basque. The Share/Restore dialog uses the same translucent background as the control panel. The introductory screen links to the project website, source repository and GPL license.

## Sound engine

The advanced **Sound** panel is hidden by default. Press **S** four times consecutively (within 1.5 seconds between presses) to show or hide it. Pressing **Start** activates the sound engine within the user's browser interaction. The main panel contains the Mute/Unmute bitmap button and Volume slider. If audio initialization is blocked, click the Sound button to retry. No samples, audio files or external dependencies are used.

- **Collision:** each new polygon contact excites two independent resonant spectra, one per object. Sustained overlaps do not retrigger. Quiet proximity excitation can trigger a single resonator when a pair enters a 30 CSS-pixel boundary-to-boundary zone without touching, subject to the shared voice/event limits.
- **Geometry and colour:** base frequency combines logarithmic polygon size (75% of the logarithmic pitch position) and RGB colour (25%). Larger objects tend to sound lower; red tones lower the pitch and blue tones raise it, with a smaller brightness contribution. Larger polygons have a higher excitation amplitude, with an approximately 2.5 dB gain difference between the smallest and largest supported sizes at equal impact speed. Edge lengths, compactness, skew and RGB shape partial ratios, spectral weights and damping. Relative impact speed also determines excitation and position relative to the listening point determines stereo pan and attenuation. Fast objects receive a subtle Doppler-style pitch shift at impact, depending on radial velocity toward or away from the listening point, limited to roughly ±4% in frequency; slow and tangential motion remain unaffected. Active resonances follow changes in colour, coupling, spatial position, rotational amplitude and partial spacing; mode count and decay duration are fixed at impact.
- **Resonant partials:** the Resonant partials slider sets the maximum number of independently damped sinusoidal modes (2–12, maximum 8 by default). Each object's luminance determines the actual count between two and that maximum; modes above the anti-aliasing cutoff are omitted. This is an original designed spectrum, not a physical membrane simulation.
- **Frequency:** one logarithmic range slider with two handles sets the minimum and maximum base frequencies (30–8,000 Hz, full range by default).
- **Harmonicity / Decay:** interpolate between inharmonic and harmonic ratios (Harmonicity defaults to 0) and control overall resonance duration (Decay defaults to 5 s). The acoustic decay is inversely proportional to Movement Speed, with a minimum effective speed of 10%. Resonance times are scaled to one quarter of the previous range, with a maximum tail of 5 seconds. The pitch is unaffected. Existing sounds retain their decay at impact.
- **Polyphony / Event rate / Density:** limit simultaneous object voices (2–256, default 256), events per second (1–500, default 250) and event probability (Density defaults to 100%). The rate limiter allows short bursts of up to approximately one tenth of the configured events per second. Collision candidates are randomly selected rather than prioritised from left to right. Where supported, a stereo AudioWorklet processes damped sinusoidal resonances in a single DSP node. The effective budget is at most 1,536 simultaneous partials; if the worklet is unavailable, the native Web Audio fallback is capped at 96 voices and 768 partials. Chromium-based browsers opening a local HTML file use the native fallback for compatibility; on localhost or HTTPS, the DSP is attempted and automatically falls back if initialization or processing fails. Idle banks are reclaimed after two seconds. High settings remain experimental and may overload slower devices. A collision requires two free voices and is skipped if both are not available.
- **Volume:** overall level (80% by default); compression and soft peak saturation protect the output. Off silences the audio without stopping the graphics.

Pausing the animation also fades out the sound. To try the DSP in Chrome from a local Git checkout, run `python3 -m http.server 8000` and open `http://localhost:8000`. Collision testing uses the visible polygon geometry at each simulation step and does not change the visual motion.

## Mobile devices

On small screens and supported touch devices, the controls automatically switch to a compact, two-column touch-friendly layout. Tap the drawing surface to hide or show the controls, and use **Pause** to pause or resume animation. The controls can scroll on short screens, including landscape orientation. The desktop layout remains unchanged.

## Reconstruction

The animation fills the entire browser viewport at any aspect ratio, with no fixed 640 × 480 boundary. Objects retain their relative positions when the window is resized. The controls and logo retain their original positions within a centered 640 × 480 reference overlay. The controls keep their compact size on larger windows, and the original bitmap logo is displayed at twice its native dimensions (228 × 30 pixels), with native dimensions on very narrow screens. The nearest-neighbour search preserves sequential motion while pruning candidates by horizontal distance; collision geometry and contact buffers are reused. The interface reuses graphics and help material recovered from the Director file, with transparent backgrounds, independent native colour pickers and improved label layout. The introduction also includes a short note about the work's origins in 2001 and its revival. Its three geometric examples are manually traced SVG reconstructions of the original compressed 425 × 112 JPEG banner; the original lettering is retained.

The motion engine and some interface details have been reimplemented in JavaScript and are approximate rather than an exact reproduction of the compiled Lingo code. The application runs natively in the browser without Shockwave emulation.

## License

Fish Tank is licensed under the GNU General Public License, version 3 or (at your option) any later version (GPL-3.0-or-later). See [LICENSE](LICENSE) for the full text.

## Shareable situations

**Share** opens a copyable, compact FT1 code containing all visual and audio parameters, colours, toggles, directions and listening point. Send the code to another person, then use **Restore**, paste it and press **Apply**. The code has a version identifier and checksum; no account, server or file is required. Restoring regenerates the objects with the saved settings rather than reproducing the exact frame, individual trajectories or ongoing audio. The code is encoded, not encrypted. The sound on/off and recording states are not changed.

## Audiovisual relationships

Stroke hardens the attack and brightens upper modes; low Transparency damps high partials. Rotation modulates amplitude, Orbit adds stereo motion, Gravity couples pitch to a nearby object's resonant characteristics, Change Rate modulates partial spacing, and Dominant Color biases the spectral family. Collision history changes each object's acoustic memory and exchanges timbre between contacting objects. Proximity checks run at about 7.5 Hz, using exact polygon boundary distances. A pair must move beyond 34 px before a new entry within 30 px can trigger again; existing nearby pairs do not retrigger. Proximity shares the existing voice and event budgets. The virtual listening point is included in Share/Restore codes. The Listen control is hidden in the current interface; the listening-point implementation is retained. The sound engine uses smooth spatial and pitch updates, with the same relationships in native and worklet modes.

## Spectral freeze

Enable Trails and set Trail Duration to ∞. The engine stops feeding the feedback delay and waits for an audible stereo frame. Two native 8192-point FFT analysers measure spectral magnitudes. A single inverse FFT per channel resynthesizes those magnitudes with fixed phases into a short seamless looping buffer, mixed with the continuing live sound. The spectrum is held indefinitely without repeated FFT calculations; the stereo channels share phase choices and retain separate magnitude spectra. Output RMS and peaks are bounded. This is a magnitude-spectrum hold, not a phase-vocoder freeze preserving original phase evolution. Selecting a finite duration, disabling Trails, muting, or regenerating the situation releases the hold smoothly. The freeze buffer itself is not encoded in situation codes.

Proximity excitation uses a slow 1.2–1.8 s linear attack and a linear release of 1.5–2.8 s, unlike the millisecond attacks and exponentially damped impact modes. Only one proximity voice may sound at a time, followed by at least 0.75 s without new proximity excitation. Collisions and effect tails remain independent. Both native and AudioWorklet synthesis use the same envelopes.
