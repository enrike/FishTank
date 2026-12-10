# Fish Tank 2.0

An interactive generative graphics application originally developed in Macromedia Director in 2001, reconstructed from its Shockwave `.dcr` file for modern browsers using HTML5 Canvas and vanilla JavaScript.

## Editions

- [Visual edition](index.html)
- [Sound edition](audio/index.html) — experimental modal collision synthesis.

## Getting started

Download [index.html](index.html) and open it in a web browser. The animation starts automatically with the controls visible. No installation, server, plugins, external libraries or internet connection are required.

## Controls

- **Dominant Color:** choose the base colour of the animated polygons.
- **Background Color:** independently choose the canvas background.
- **Rotation Speed / Orbit:** adjust rotational and orbital motion; use the direction buttons to reverse it.
- **Change Rate:** adjust the rate of colour changes.
- **Random Size / Num of objects:** control polygon size and population (up to 1,000 objects).
- **Gravity:** adjust attraction between objects.
- **Movement Speed:** adjust translation speed from 0% (no translation) to 200% (twice the original speed), independently of rotation and colour changes.
- **Transparency / Trails:** adjust opacity from 0.01% to 100% in 0.01 percentage-point increments, and leave visual traces.
- **Stroke:** toggle polygon outlines on or off. Existing trails are preserved.
- **Reset / Help:** restore defaults or view the original help.

Press **C** (or **Escape**) to hide or show the controls. Click outside the control panel to hide or show it. Press **Enter** to pause or resume the animation.

- **PNG:** download the current canvas as a PNG image at its native pixel resolution, including accumulated trails but excluding interface controls.

## Mobile devices

On small screens and supported touch devices, the controls automatically switch to a larger, two-column touch-friendly layout. Use **Hide** to dismiss the controls, tap outside the controls to hide or show them, and use **Pause** to pause or resume animation. The controls can scroll on short screens, including landscape orientation. The desktop layout remains unchanged.

## Reconstruction

The animation fills the entire browser viewport at any aspect ratio, with no fixed 640 × 480 boundary. Objects retain their relative positions when the window is resized. The controls and logo retain their original positions within a centered 640 × 480 reference overlay. The controls keep their compact size on larger windows and shrink only when necessary. The interface reuses graphics and help material recovered from the Director file, with transparent backgrounds, independent native colour pickers and improved label layout. The Help screen also includes a short note about the work's origins in 2001 and its revival.

The motion engine and some interface details have been reimplemented in JavaScript and are approximate rather than an exact reproduction of the compiled Lingo code. The application runs natively in the browser without Shockwave emulation.
