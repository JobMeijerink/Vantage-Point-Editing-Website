/**
 * The 100 full animation prompts, 10 per style, keyed by the style ids in animation-library.ts.
 *
 * To edit a prompt, change the text between the backticks. Line breaks show up exactly as typed.
 * needsReference: the prompt only works when the student attaches their own image or clips.
 *
 * Loaded on demand by the hidden library page, so it adds nothing to the homepage.
 */

export interface AnimationPrompt {
  n: number;
  title: string;
  story: string;
  seconds: number;
  needsReference: boolean;
  image: string;
  /** Finished animation, silent. Prompts without one show the still image. */
  video?: string;
  /** True when the preview is a real Blender render instead of a moved still. */
  blender?: boolean;
  text: string;
}

export const ANIMATION_PROMPTS: Record<string, AnimationPrompt[]> = {
  "vox-documentary": [
    {
      n: 1,
      title: "How Editing Began",
      story: "A film strip races past, scissors cut it in two and a strip of tape joins the shots again.",
      seconds: 6,
      needsReference: false,
      image: "/animation-library/p001.webp",
      video: "/animation-library/v001.mp4",
      blender: true,
      text: `Make an overhead documentary animation, six seconds long, titled “How Editing Began.” Build and render it locally in Blender. Hand over a playable film, a stereo effects track as a separate file and the editable project. Work in a new scene so the project I have open stays untouched.

If I attach a style frame, treat its composition, materials, lettering and proportions as the end shot. If I attach nothing, build the still from the visual brief below and show it to me for approval before you animate.

VISUAL BRIEF

We look straight down on an old film editor's desk. A deep blue cutting mat with pale grid lines, ruler numbers and fine knife scratches fills the frame. A strip of film runs across the middle from edge to edge. It has real sprocket holes, a glossy surface and small amber edge print. The left half shows a small car crossing a mountain valley in warm sepia. The right half shows a striped lighthouse at night in cool grey, with its beam turning a little further in every frame. The two shots meet left of centre, under one short vertical piece of orange-yellow splicing tape with zigzag ends.

A large steel film reel lies on the strip at the right. It has five openings that show the wound film, a brass ring at the hub and a brushed finish. A cutting log in blue handwriting sticks out from the top right corner. A red “ADMIT ONE” cinema ticket and torn kraft paper sit at the lower left.

At the top, letter exactly “HOW EDITING” in rough white paint marker with two underlines. Next to it, place “BEGAN” in black on an orange-yellow tape strip that sits slightly askew. At the bottom, add a longer strip that reads exactly “CUT • SPLICE • REPEAT”. Keep that spelling and punctuation.

Light it like late afternoon. Warm sun from the upper left throws the soft diagonal shadow of a window frame over everything, with cooler light filling the shadows. Use one accent colour only: the orange-yellow of the tape.

PRODUCTION

Check whether a local Blender connection is available and render a small test still first. If there is no connection, look for a Blender installation you can run in the background. If neither works, tell me what is blocking you. Do not start any paid, hosted or generative video job.

Draw the film frames, mat, papers and lettering yourself as textures. Do not copy existing film stills. Model the reel, scissors, film strip, tape pieces and papers as separate objects with real thickness. Build the film as two strips that meet exactly at the cut, so they can come apart. Put the words in the surface of the tape, so they bend along with it. Metal parts, film and paper keep their shape. Only the tape curls, and the loose film ends lift slightly.

Use one continuous overhead camera with a 50 mm lens. It starts turned by about seven degrees and slowly comes level.

TIMING AT 30 FPS

Frames 1–36. Open close above the strip while it races past from left to right like film in a projector. A countdown leader flashes by first, then the lighthouse frames. It slows down with motion blur and stops with the join in view.

Frames 26–60. The reel slides in from the right, lands on the film, wobbles briefly and keeps turning slowly. The papers slide in from the corners. The camera pulls back.

Frames 45–85. Write “HOW EDITING” letter by letter. Drop the “BEGAN” tape beside it and let its curved ends flatten. Draw the two underlines.

Frames 68–99. Scissors come in from below with open blades while the camera moves closer. They close exactly on the join between the two shots, and the cut is finished at frame 97.

Frames 97–120. The ends lift and the two halves move apart, so the mat shows between them. The scissors leave at the lower left. The halves slide back together.

Frames 115–132. The splicing tape drops onto the join, bends over the edges of the film and presses flat.

Frames 126–160. The lower strip lands and unrolls to the right. Write its three words with an even rhythm while the camera pulls back to the full composition.

Frames 161–180. Hold the finished frame completely still for editing.

EXPORT AND CHECK

Render 180 frames at 3840 × 2160 and 30 fps with motion blur. Deliver a clean H.264 MP4, a synced six-second 48 kHz stereo WAV with film rattle, metal, marker, scissors and tape sounds, and the project with its textures packed in. Look at the finished video at the opening, the moment the reel lands, the cut, the splice and the final hold. Fix cut-off letters, objects that pass through each other, sliding shadows and flicker before you hand it over. Be honest about any limitations.`,
    },
    {
      n: 2,
      title: "The Aviator",
      story: "A biplane flies across the split in an aviator's portrait. As it flies, its path draws a timeline linking two dates.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p002.webp",
      video: "/animation-library/v002.mp4",
      text: `Make “The Aviator” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A biplane flies across the split in an aviator's portrait. As it flies, its path draws a timeline linking two dates. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Set up a paper portrait on a warm ivory background. A black-and-white pilot in goggles and a dark leather cap faces left. Cut her along a diagonal that runs through the lens and down into the jacket. Inside the coat, add a double exposure of a tiny biplane and clouds. Leave the face intact. Put “1908” on the left and “1972” on the right as widely spaced italic numerals, “Ada North” across two lines, and a thin white dial over the shoulder. This is a fictional biography.

Approach it as editorial motion design. Photos stay photographic and inked shapes stay crisp. Trace masks along true outlines, extend the background only where it becomes newly visible, and let raised pieces throw tight, directional shadows. For charts, generate editable curves from the given data. No added grain, paper props or labels that fight with the source.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–42 Open close enough to catch a glint sweeping across the chrome goggle. Track diagonally down the cut while the dark back print slides 5% of the frame width into alignment under the profile. The chin anchors the eye.

• Frames 20–72 Fly the plane left to right through the coat mask, with clouds moving more slowly underneath. Its slipstream wipes a fine dotted line out from the shoulder and across the page. Follow the plane briefly, then let it pull ahead of the camera.

• Frames 48–100 Ease out to show the full portrait as the dial draws around a fixed pivot point. Reveal both dates from horizontal clipping masks at the moment the line reaches each one. Let the last digit travel two frames further than the others.

• Frames 85–128 Bring the lens square to the page. The dial overshoots its mark by 3 degrees and swings back while the name rises from behind a thin rule. Let the glint fade out.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

At peak speed, check the silhouette of the nose and the diagonal. No doubled eyes, cut-off dates or line running through the name. Optional sound cue at frame 57: a distant propeller passing. Put the final hold next to the reference and compare them. Step through frames 24, 53, 88 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 3,
      title: "After Sunset",
      story: "After dark, two ticket prices split apart. A sliding ruler comes to rest on July and measures the €67 difference.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p003.webp",
      video: "/animation-library/v003.mp4",
      text: `Make “After Sunset” as a finished 16:9 animation of 5 seconds, all in one continuous shot. After dark, two ticket prices split apart. A sliding ruler comes to rest on July and measures the €67 difference. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Rebuild the ivory train-fare chart as a live plot, with thin grey gridlines at €0, €30, €60, €90 and €120 and the months Jan–Dec evenly spaced. Set “After sunset, the fare drops” in heavy navy, with the final three words in burnt orange. Retain “One-way tickets on the same route” and “Illustrative fares”. Plot Intercity [115,101,105,89,87,81,79,79,82,91,99,109] and Night Express [88,66,49,38,28,15,12,21,34,47,63,85], in euros. Tie every dot, label and measurement to this data.

Approach it as editorial motion design. Photos stay photographic and inked shapes stay crisp. Trace masks along true outlines, extend the background only where it becomes newly visible, and let raised pieces throw tight, directional shadows. For charts, generate editable curves from the given data. No added grain, paper props or labels that fight with the source.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–36 Open on January with a shallow 6° tilt. Level out as the orange part of the headline drops down from behind a clipping rule. Fine horizontal rules tighten underneath it.

• Frames 12–76 Two round pen tips draw the routes along the same month axis, the orange one trailing by three frames. Follow the point between them until May, then ease out wide so the dip and the December rebound are visible together. Markers come into focus behind each pen tip.

• Frames 56–99 Pull a translucent apricot inspection strip back from December. It stops exactly on July. Draw a dotted measuring line inward from both July data points. As it arrives, let the navy and orange end labels settle.

• Frames 87–127 Grow a navy lozenge out from the midpoint of the measurement, overstretch its outline by 3%, then let it settle. Reveal “€67 less” a single time, with July highlighted. Level the camera so it reads cleanly.

• Frames 128–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Confirm that €79 minus €12 equals €67. No smoothed-out peaks or troughs, and no overlapping labels. Optional soft ticket-punch sound on frame 98. Put the final hold next to the reference and compare them. Step through frames 16, 61, 90 and 127 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 4,
      title: "Market Turmoil",
      story: "A ripped newspaper clipping drops onto the grid. Just as the camera comes to rest, a yellow stroke highlights the two key words.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p004.webp",
      video: "/animation-library/v004.mp4",
      text: `Animate the attached editorial frame using Blender. A single silent shot: 4s, 16:9, 30 fps. Put the backing sheet, torn clipping, ink and yellow highlight on separate pieces. The masthead, date, line breaks and small columns stay exactly as printed.

Open skimming along the torn edge. Slide the clipping into position on a diagonal, with only the leading corner curling so its shadow shrinks as it lands. Ease the camera to overhead while it slides. Follow the slash in bloomberg/markets down to the last line. At 2.2s, run a slightly uneven yellow stroke left to right behind “market ‘turmoil’”. Leave a thin dry streak running through the ink. Bring the camera to a stop right after the stroke and hold the complete composition for one second.

Build it with real paper geometry and editable masks. No AI-generated video. Before the 4K render, send a 720p preview and a .blend with everything packed.`,
    },
    {
      n: 5,
      title: "The Catch",
      story: "A fish splits into five neat sections. The orange cut faces rotate toward the camera, followed by their labels.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p005.webp",
      video: "/animation-library/v005.mp4",
      text: `Make “The Catch” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A fish splits into five neat sections. The orange cut faces rotate toward the camera, followed by their labels. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a fish facing right, made of five shallow sections, on eggshell paper. Line up the monochrome scales across the seams, and give every cut a thin, flat persimmon cross-section with a pale centre. Left to right, place “Tail”, “Fillet”, “Loin”, “Shoulder”, “Head” on vertical leader lines that alternate up and down. Keep “The catch” in the top left and “FROM HEAD TO TAIL” centred near the bottom. It should stay an editorial diagram with nothing gory.

Approach it as editorial motion design. Photos stay photographic and inked shapes stay crisp. Trace masks along true outlines, extend the background only where it becomes newly visible, and let raised pieces throw tight, directional shadows. For charts, generate editable curves from the given data. No added grain, paper props or labels that fight with the source.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–40 Open close on the eye, with the sections still joined. A thin highlight travels across the scales toward the tail. Glide left alongside it while widening the frame until the whole silhouette is visible.

• Frames 18–70 Split the seams one by one from head to tail, six frames apart. Each neighbouring piece gives a few pixels under the pressure first, then slides off along the backbone. The loin stays fixed on its centre pin. Let the tail swing 5° with slight drag.

• Frames 34–94 Arc 7° toward the nose while each section turns on its own vertical pivot to show its orange face. Stagger the return of each piece and keep the final gaps equal. The tail is the last to settle.

• Frames 60–127 Draw the leaders out from their exact anchor points into the white space and peel the labels out in the direction of each leader. Return toward a level side view. Place the footer the moment the final seam stops moving.

• Frames 128–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

There must be five pieces. Look out for duplicated fins, texture holes along the seams, crossed leaders or labels in the wrong place. Optional: four dry paper-separation sounds, beginning at frame 23. Put the final hold next to the reference and compare them. Step through frames 22, 39, 63 and 127 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 6,
      title: "On Air",
      story: "One minute of radio unrolls and splits into three strips. Their lengths turn out to be music, speech and station IDs.",
      seconds: 4,
      needsReference: false,
      image: "/animation-library/p006.webp",
      video: "/animation-library/v006.mp4",
      text: `Make “On Air” as a finished 16:9 animation of 4 seconds, all in one continuous shot. One minute of radio unrolls and splits into three strips. Their lengths turn out to be music, speech and station IDs. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Recreate “Inside a Minute of Radio” in a black editorial serif, with the last word in italics. On warm uncoated paper, line up three flat teal strips against a single zero line. Label them MUSIC 55%, SPEECH 35%, STATION IDS 10%. Add the line “One sample minute, split between music, speech and station IDs.” Place the percentages on a fixed rail at the right and the ruler underneath, marked every 20% up to 100%. Approach it as editorial motion design. Photos stay photographic and inked shapes stay crisp. Trace masks along true outlines, extend the background only where it becomes newly visible, and let raised pieces throw tight, directional shadows. For charts, generate editable curves from the given data. No added grain, paper props or labels that fight with the source.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–31 Open at a slight tabletop angle on one 60-second strip with two faint cut marks. Drift along the strip while the title sharpens into focus above it. The rule underneath grows out from the same left registration mark.

• Frames 16–62 Cut the strip at the 33- and 54-second marks. Music stays in place. Move the other two pieces diagonally down and to the left by different distances, like audio clips snapping onto separate tracks. Their horizontal lengths never change.

• Frames 34–78 Pull back as the bottom strip travels the farthest. As each strip lands, run a thin moving crease along it. Let the crease ease flat over seven frames. Reveal the track names from above the leading edge of each strip.

• Frames 63–99 Run a fine playhead down the right-hand rail to uncover the three percentages. Once the last 10% is in place, tuck it back under the scale. Finish square-on with the whole chart static.

• Frames 100–120 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

On a single scale, the lengths must be exactly 33, 21 and 6 seconds. No stretchy data edges and no added waveforms. Optional fader clicks at frames 46 and 61. Put the final hold next to the reference and compare them. Step through frames 20, 39, 66 and 99 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over. First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 120 frames, the 4-second running time and the motionless ending.`,
    },
    {
      n: 7,
      title: "Sounding Line",
      story: "A high-precision 3D sonar transducer builds itself above a seabed depth contour, then sends out a pulse that locks the depth at −82.4 m.",
      seconds: 4,
      needsReference: false,
      image: "/animation-library/p007.webp",
      video: "/animation-library/v007.mp4",
      text: `Make “Sounding Line” as a finished 16:9 animation of 4 seconds, all in one continuous shot. A high-precision 3D sonar transducer builds itself above a seabed depth contour, then sends out a pulse that locks the depth at −82.4 m. Hand over a working, locally rendered animation along with the editable project files.

SETUP

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

START WITH THE FINAL HELD FRAME

If I attach an image, study it before you build anything. Copy its layout, typography and colours while turning the flat graphic into premium, dimensional motion design.

Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing.

On pale stone-coloured paper, draw a seabed profile that slopes downward. Use five fine, parallel indigo curves fading to powder blue toward the lower right, a hairline dotted vertical guide, a concentric blue transducer, a halftone halo and a rounded dark-blue readout reading “−82.4 m”. Keep the wide empty space on both sides of the sample point. Generate the offset lines along smooth curve normals.

3D ART DIRECTION

Rebuild the whole composition as a premium 3D editorial animation, with the precision and material finish of a high-end tech commercial.

• Make the central transducer from three separate, physically modelled concentric parts.

• The outer housing gets a pale blue porcelain finish, smooth bevels and subtle metal detailing.

• The middle ring is polished cobalt blue with a recessed inside.

• The centre disc is sapphire blue, gently domed and reflective.

• Extrude the depth readout into a rounded enamel capsule with a deep blue gradient, soft reflections and beautifully rounded edges.

• Give the contour lines a slight physical relief with fine bevels.

• Add soft directional studio light, realistic contact shadows, ambient occlusion and controlled specular highlights.

• The background stays clean, warm and just off-white.

• Typography stays razor-sharp, modern and editable.

It should all feel tactile, expensive and precision-made. Keep the simplicity of the original graphic.

No excessive reflections, dramatic lighting, distracting textures, unneeded detail, heavy grain or fake glow effects.

ANIMATE AT 30 FPS

The frame ranges below are absolute and overlap one another. Open mid-movement. Use weighted acceleration, smooth cinematic easing and a touch of physical inertia.

Frames 1–30 Open on a close perspective view of the central transducer, at an angle of roughly 55 degrees.

Its three concentric parts hang at different heights above the contour as a clean exploded assembly.

Animate them gliding down and nesting into one another with overlapping timing. The outer housing lands first, then the cobalt ring, then the sapphire centre. A soft highlight slides over their bevelled surfaces while the camera rises slightly and pulls back.

The contour lines are visible from the very first frame. Don't add a long, winding line-draw animation or have the camera follow the whole contour.

Frames 10–40 Bring the dotted vertical guide in from both edges toward the sample point. As the parts seat together, let their contact shadows tighten naturally. Give the inner blue disc a short, satisfying mechanical press inward and release.

Keep raising the camera toward a more overhead view.

Frames 31–57 Send out a single, elegant blue sonar ring from the assembled transducer.

As the ring grows, gradually uncover the circular halftone field from the centre outward.

Sync the reveal exactly to the moving edge of the ring. Let the ring fade away naturally while the dots stay.

Frames 42–70 Slide the dimensional blue capsule out horizontally from behind the transducer. Its ends stay perfectly rounded the entire time. Give it smooth, confident acceleration and deceleration.

Reveal the white text through a precise mask. Roll only the tenths digit into place before it lands on “−82.4 m”.

All other characters stay still. Add subtle travelling reflections and contact shadows as the capsule extends.

Frames 65–99 Keep pulling the camera back smoothly to reveal the whole sloping contour and the empty space around it.

Ease into a fully overhead, steady composition that matches the supplied reference while keeping the dimensional materials, bevels and soft shadows.

Frames 100–120 Hold the final composition completely still, camera, lighting, typography and every visible element included, so there is a clean point to cut.

MOTION QUALITY

The focus stays on the transducer assembly, the sonar pulse and the depth readout.

Several elements should move at once, with carefully staggered timing. Every move should feel deliberate, fluid and professionally art-directed.

Use real 3D camera moves, physical geometry and natural parallax. No flat screenshot zooms, exaggerated bounces, needless camera rotation or animations that play one after another without connection.

QUALITY CONTROL

Check the tight bends for crossing offset lines, and make sure the minus sign is a true minus. Look for clipping, floating parts, jittery shadows, illegible type and wrong reflections.

The sonar ring must appear only once.

Put the final composition next to the supplied reference and compare them. Check frames 1, 22, 49, 65 and 99 one by one.

Watch the whole animation at normal speed and fix any problems before you deliver.

DELIVERY

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion.

Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable Blender scene, all assets packed or linked through relative paths.

Leave out music, sound effects and voice.

Open the exported files again and confirm all 120 frames, the exact 4-second running time and the fully static ending.`,
    },
    {
      n: 8,
      title: "The Festival Split",
      story: "A spinning record snags on a beat and breaks apart into a festival budget, each label attached to its own slice.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p008.webp",
      video: "/animation-library/v008.mp4",
      text: `Make “The Festival Split” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A spinning record snags on a beat and breaks apart into a festival budget, each label attached to its own slice. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Model a violet vinyl record on a white page, with faint concentric grooves, a vermilion label and a small spindle. Cut the real disc into the wedges shown in the source, keeping their uneven angles. Match the black flag callouts: “Artists” and “Venue” on the left, “Crew” and “Promotion” on the right. Give all pieces one shared UV centre and a separate radial slide control each. Don't add made-up numbers to any unlabelled wedges.

Approach it as editorial motion design. Photos stay photographic and inked shapes stay crisp. Trace masks along true outlines, extend the background only where it becomes newly visible, and let raised pieces throw tight, directional shadows. For charts, generate editable curves from the given data. No added grain, paper props or labels that fight with the source.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–42 Open on a low, oblique macro shot of the moving highlight in the grooves. Let the whole disc coast clockwise beneath the lens. Rise to overhead with a 10° camera arc in the opposite direction, so the centre hole becomes the fixed pivot.

• Frames 24–68 Apply a single short turntable brake. As the spin slows to its final position, let the narrow wedge on the right break away first. The small wedge opposite it on the left slides out in response. No spinning backwards.

• Frames 43–96 The large sectors follow from heaviest to lightest, swinging out along their bisectors with a slight lift at the edge. Each overshoots its final gap by 4% and eases back while its shadow shrinks. Keep the cut faces thin.

• Frames 72–128 Draw four elbow lines outward from their moving attachment points as the last heavy sector settles. Unfold the black pennants along the horizontal rule, keeping the letters inside them sharp. The highlight stops at the outer edge.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Put the pieces back together at frame one and confirm the grooves and red centre line up perfectly. Labels must never orbit. Optional short vinyl-brake sound at 42. Put the final hold next to the reference and compare them. Step through frames 28, 48, 75 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 9,
      title: "The Night Shift",
      story: "A late-night radio show assembles itself on newsprint. Two presenter cards take turns in focus until a headline ties them together.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p009.webp",
      video: "/animation-library/v009.mp4",
      text: `Make “The Night Shift” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A late-night radio show assembles itself on newsprint. Two presenter cards take turns in focus until a headline ties them together. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Create a tactile archive spread. Lay out overlapping sepia newspaper pages with darker corners; two black-and-white radio portraits in navy mounts, June in a round ivory mat on the left and Ray in a tall rectangular mat on the right; cream name strips reading “June Bell” and “Ray West”; and a torn condensed headline, “THE NIGHT SHIFT”. A woman and a man, both in headphones at microphones, face toward each other. The people are fictional. Distant newspaper text stays subdued and out of focus.

Approach it as editorial motion design. Photos stay photographic and inked shapes stay crisp. Trace masks along true outlines, extend the background only where it becomes newly visible, and let raised pieces throw tight, directional shadows. For charts, generate editable curves from the given data. No added grain, paper props or labels that fight with the source.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–41 Glide on a shallow diagonal over two overlapping newspaper edges. Pull focus from a curled edge to the left microphone as June's card slides out from under a clipping and pivots to rest on its bottom corner.

• Frames 22–72 Ray's mount slides in from the other side. A small gap of air beneath it casts a soft, moving shadow. Shift focus only once, from June to Ray, as his card lands, then deepen the focus so both faces are sharp.

• Frames 44–91 Slide the cream name strips in under their portraits, five frames apart. Draw the rust-coloured waveform between the two mounts, timed to their landing. Let the loose paper between the prints lift slightly in reaction to the landing. The faces stay photographic and still.

• Frames 68–128 Thread the torn headline through the middle, passing behind June and her mic but in front of Ray's jacket. It bows first, then flattens out from left to right just above the waveform. Follow that motion back to a centred overhead shot of both of them. Its shadow must finish settling before the hold.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Each name must stay with the right face, with no wobbling lips or readable filler text competing for attention. Optional paper slap at 84, plus a brief dry rustle. Put the final hold next to the reference and compare them. Step through frames 26, 49, 71 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 10,
      title: "Two Careers",
      story: "Two career histories are drawn behind a pair of commuters. As the yearly totals appear, their briefcases come to rest.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p010.webp",
      video: "/animation-library/v010.mp4",
      text: `Make “Two Careers” as a finished 16:9 animation of 5 seconds, all in one continuous shot. Two career histories are drawn behind a pair of commuters. As the yearly totals appear, their briefcases come to rest. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

On a bone-coloured paper grid, place two full-length mid-century office workers holding briefcases, a woman on the left and a man on the right. Fill their head cutouts with solid coral and teal ovals that line up with matching lines behind them. Put “Annual hours worked / Example data” on top. Plot the years 2015 through 2025, both included. Coral [2040,1962,1978,1844,1834,1768,1651,1610,1520,1490,1400], teal [1920,1880,1770,1736,1640,1580,1610,1470,1410,1315,1210]. Add matching rectangular tickets at the line ends.

Approach it as editorial motion design. Photos stay photographic and inked shapes stay crisp. Trace masks along true outlines, extend the background only where it becomes newly visible, and let raised pieces throw tight, directional shadows. For charts, generate editable curves from the given data. No added grain, paper props or labels that fight with the source.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–36 Open on the two left-hand tickets, at the same scale as their lines. Ride down the first step as a ruled grid unfolds to the right. Raise the paper fibres only within the shadows.

• Frames 17–83 Draw both lines at the same time, in calendar order. Dolly out and truck right to reveal the commuters on planes closer to camera. Their feet slide onto fixed marks from opposite sides. Swing each briefcase once around its handle with a small, damped motion.

• Frames 47–101 Each line briefly vanishes behind its matching silhouette. As the lines pass, the masks get a subtle colour boost. Keep the same speed underneath both cutouts and come out exactly on the next segment.

• Frames 81–128 Draw the end tickets into view from the chart endpoints. Land “1,400” above the coral line and “1,210” below the teal line. Square up to the full chart as the briefcases come to a stop.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Both lines share one vertical scale. The starting tickets say “2,040” and “1,920”. No made-up years and no floating hands. Optional: two muted heel taps at 56 and 62. Put the final hold next to the reference and compare them. Step through frames 21, 52, 84 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
  ],
  "diagram-explainer": [
    {
      n: 11,
      title: "Anatomy Notebook",
      story: "Under an anatomical plate, a well-used notebook flips open and the research question types itself onto the page.",
      seconds: 6,
      needsReference: true,
      image: "/animation-library/p011.webp",
      video: "/animation-library/v011.mp4",
      text: `Turn my attached archival anatomy artwork into a single continuous six-second 3D documentary shot. The hero is the open notebook at the bottom of the image. The illustration, eraser, paper texture, typography and notebook all have to come from the artwork I supplied.

The final hold must keep the image's original composition. Render locally only. No generative video models and no spending of cloud credits.

Find out whether you can drive a local Blender instance. If you can, work in a new scene and don't touch my existing project. If I included a packed Blender scene, use that first. If not, take the highest-resolution version of the artwork and build the shot described below. If there's no live connection, try the local Blender executable, and after that a native local 3D renderer that supports deformable meshes and shadows. If local rendering isn't possible, tell me what's blocking it. If the source is missing, ask me for the artwork before you begin. Building the shot

• Recreate the overhead view with a perspective camera. Plan everything backwards from the end frame. Project the artwork onto the desk so that every printed detail lines up by the end. Give the eraser and the mounted cell drawing only enough depth for a hint of parallax.

• For the whole shot, the open base of the notebook stays locked over the figure's pelvis. Keep the diagram's original lower edge behind the book. Do not rebuild the hidden part of the body.

• Follow the angle of the binding as it is. Model three double-sided paper leaves, each animated on its own. Print the existing anatomy, cell, kidney, notes and hand studies onto the in-between sheets. The final page turn has to reveal exactly the hand-study spread from the source. The print must stay stuck to each page surface while it curls.

• The corner rises first. The bend travels from the outer edge toward the binding, with the bottom corner trailing a little. Page length must not change through the bend. Every page throws a soft-edged, moving shadow onto the paper beneath. Don't let the sheets touch each other. Let each one spring back slightly when it lands.

• Light comes from the upper left. Use warm paper, slight light transmission, fine grain and natural motion blur. Every illustration stays fully printed. No sketch-style reveals, animated brushstrokes, new labels, extra blue marks, glow or made-up text.

Timing at 30 fps

1–38 Open close on the notebook. Turn the first page from right to left. Begin the second turn at frame 19, while the first is still settling.

39–93 Turn the final page a little slower. Reveal the two hand studies. Pull back smoothly and level the camera gently.

94–143 Type out the existing three-line question in its original italic lettering. Reveal the source lettering in small, timed steps and keep the original highlights. Nothing else on the page moves.

145–149 Add the original “+5” note next to “75 years” as a quiet last beat. 150–180 Complete the move into the original framing and give the editor a steady hold.

Deliverables Deliver a clean six-second 3840 × 2160 H.264 MP4, a version with sound, a separate 48 kHz stereo WAV and the editable scene with textures packed. Sync soft page turns, short paper contacts and quiet typing. No music and no narration.

Before you deliver, compare the last frame against my source. Check the page corners as they lift, the binding at the top of each arc, the contact shadows and the text reveal. Look for paper passing through paper, mirrored ink, stray mask edges or gaps showing under the notebook. Open the encoded clips again and confirm all 180 frames, the duration, the audio sync and the resolution.`,
    },
    {
      n: 12,
      title: "The Lost Expedition",
      story: "A blue cord tightens across four photos from an expedition. The clue from January 1913 shows a single figure vanishing into the fog.",
      seconds: 6,
      needsReference: false,
      image: "/animation-library/p012.webp",
      video: "/animation-library/v012.mp4",
      text: `Make “The Lost Expedition” as a finished 16:9 animation of 6 seconds, all in one continuous shot. A blue cord tightens across four photos from an expedition. The clue from January 1913 shows a single figure vanishing into the fog. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a weathered album lying open on walnut, with a real gutter, stacked pages, a blue bookmark, a typewriter at upper left, a pocket watch at lower left, a lens at the top and a pen nib on the right. Keep the title “THE LOST EXPEDITION”. Arrange the four prints across the spread in a high, low, high, low pattern. Caption them “Last port – OCT 1912”, “Compass – NOV 1912”, “Empty camp – DEC 1912” and “Where next? – JAN 1913?”. Pin a blue thread to the edges of the prints. Pin each callout and fold to local coordinates. Diagrams get curves, live text and vector masks; physical pages get pinned meshes with slight edge thickness. Hold the fine illustration detail in aligned textures. The visual hierarchy must still read at half size. Don't re-trace existing linework with a sketch filter.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–49 Open low over the watch. Move past its chain toward the ship stuck in ice. Use the keys in the foreground for a soft edge wipe, then pull focus onto the October date. The photo bends down under its first pin.

• Frames 25–92 Pull the thread across to the compass with a slack loop travelling along it. The tug turns the print 3° and pushes its needle slightly past north. Let the needle swing back as the camera passes over the binding.

• Frames 64–125 Follow the string across the spine, lifting slightly at the gutter. The tent photo drops down from one taped corner. The shadow from its lower edge closes up as it makes contact, and the December stamp lands.

• Frames 101–154 The last card flips on a top hinge, from its blank back to a lone figure in fog. The figure comes clear a moment before the “Where next?” caption. The final loose bit of thread catches against it. Rise to the full overhead layout while the loose bookmark settles half a beat late.

• Frames 155–180 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Check carefully that the thread clears the book and that the dates run in order. All four photos must stay clearly different. Optional twine pluck at 74 and card slap at 131. Put the final hold next to the reference and compare them. Step through frames 29, 69, 104 and 154 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 180 frames, the 6-second running time and the motionless ending.`,
    },
    {
      n: 13,
      title: "Weekend Log",
      story: "A journal opens on a weekend getaway. Taped photos bend, the rings catch the light and a single blueberry rolls into place.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p013.webp",
      video: "/animation-library/v013.mp4",
      text: `Make “Weekend Log” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A journal opens on a weekend getaway. Taped photos bend, the rings catch the light and a single blueberry rolls into place. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a dark three-ring notebook on a muted sage background. The left page holds four taped snapshots, of a lake, a forest trail, a cabin and a sunset, with doodles reading “Friday night” and “First light”. The right page has graph paper titled “TRAIL LOG”, a paperclip, three empty boxes for Map, Water and Camera, pine sprigs, a bowl of blueberries and “Back by sunset.” Below the book, centre the white serif line “A weekend off the grid.”

Pin each callout and fold to local coordinates. Diagrams get curves, live text and vector masks; physical pages get pinned meshes with slight edge thickness. Hold the fine illustration detail in aligned textures. The visual hierarchy must still read at half size. Don't re-trace existing linework with a sketch filter.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–45 Open close to the bottom ring. Raise a double-sided page by its outer corner and turn it from right to left, held at the holes. The front of it is blank. The four snapshots are taped to the back. Truck diagonally along with the page curl until the back lies flat on the left, uncovering the list beneath it on the right.

• Frames 23–75 As the page passes, the loose edges of the four taped prints rise and drop in the air it pushes. The farther a print is from the seam, the longer its delay. Each tape point stays stuck down. Glide back over a reflected highlight on the middle ring.

• Frames 48–102 The list rotates gently until it sits squarely under the clip. Reveal the three items with short mask sweeps. The little sun rays unfold while a loose berry rolls around the inside rim of the bowl and bumps into the others.

• Frames 84–127 Bring the bowl into the same plane of focus as the landscape photos. Ease out to the sage border, bringing the caption up into view from behind the bottom edge of the book.

• Frames 128–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Watch for pages going through the rings, leftover duplicate photos and berries hovering above the rim. All the boxes stay empty. Optional page-curl sound at 22 and soft tap at 90. Put the final hold next to the reference and compare them. Step through frames 27, 53, 87 and 127 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 14,
      title: "From Script to Screen",
      story: "A moving playhead draws eleven production milestones out of a single line. The pace shifts at the shoot.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p014.webp",
      video: "/animation-library/v014.mp4",
      text: `Make “From Script to Screen” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A moving playhead draws eleven production milestones out of a single line. The pace shifts at the shoot. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Place a single thin black horizontal arrow on plain white. Space the milestones as in the artwork. Five stems point up with coloured lozenges, four short stems point down, and two longer ones point down. Week labels are small and monospaced. Week 01 Script, 02 Script readthrough, 03 Casting, 04 Location scouting, 05 Rehearsals, 06 Production design, 07 Camera tests, 08 Shoot, 09 Picture lock, 10 Sound mix and grade, 11 First screening. Copy the line breaks from the reference.

Pin each callout and fold to local coordinates. Diagrams get curves, live text and vector masks; physical pages get pinned meshes with slight edge thickness. Hold the fine illustration detail in aligned textures. The visual hierarchy must still read at half size. Don't re-trace existing linework with a sketch filter.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–38 Open on the ink dot at Script. From a slightly high angle, follow a single moving nib toward the right. The axis draws in behind it. As the nib passes, the stems above and below extrude from their aligned junctions.

• Frames 14–77 Follow the nib at 1.35×, keeping the front third of the frame empty. The coloured chips unfold sideways from the end dots while the multi-line labels below unmask downward in small groups. Text size never changes. Four stems overlap in motion at any one time.

• Frames 58–98 Pause for a few frames on the green Shoot junction while two short marks snap together like a clapperboard, then pull them back. Speed the nib up through picture lock and sound. Lower the camera slightly ahead of the last tall drop.

• Frames 84–128 Widen out as First screening reaches full length, and turn the moving nib into the arrowhead of the axis. The two longest stems recover from a tiny 2 px sway. All text sits on the grid.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Count eleven weeks and confirm five are above and six below. Make sure the clapper has disappeared by the hold. Optional short slate snap at 71. Put the final hold next to the reference and compare them. Step through frames 18, 63, 87 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 15,
      title: "Desert Archive",
      story: "A brass compass settles on a heading and unfolds a desert map. A red trail snakes toward the western gate.",
      seconds: 6,
      needsReference: false,
      image: "/animation-library/p015.webp",
      video: "/animation-library/v015.mp4",
      text: `Make “Desert Archive” as a finished 16:9 animation of 6 seconds, all in one continuous shot. A brass compass settles on a heading and unfolds a desert map. A red trail snakes toward the western gate. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Place an old expedition journal in a dark leather case. Keep the black progress rail on the left, “68%” and “The Lost Temple”, worn index tabs, an engraved Sandstone Arch and buried temple on the left, Field Notes with a brass compass under them, and a caramel-coloured route map on the right. Keep the arch, cistern, temple, oases and Western Gate on the map. Treat the supplied engravings as finished ink on paper. Every printed line stays locked to the paper beneath it.

Pin each callout and fold to local coordinates. Diagrams get curves, live text and vector masks; physical pages get pinned meshes with slight edge thickness. Hold the fine illustration detail in aligned textures. The visual hierarchy must still read at half size. Don't re-trace existing linework with a sketch filter.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–51 Open on the compass hinge. Open its real metal lid toward the top right while sliding sideways to catch one streak of reflection. The needle comes loose, swings toward the gate and settles through two smaller swings.

• Frames 26–97 Follow the needle's direction as the right-hand map flap opens on a vertical fold. The outer edge curls slightly, a little behind the rest. At the fold, a shadow slides across the page. The neighbouring notes and sketches come into view as the occlusion shifts.

• Frames 72–132 Follow the red dashed route along its actual traced curves. Show each arrowhead only once its bend has formed. A small tick appears next to the lower turn while the other end carries on to the gate. Follow the branch directions in the artwork.

• Frames 105–155 When the route reaches the gate, ease to overhead and sweep a brass progress arc to exactly 68%. The four top tabs come to rest, pressing slightly into the leather beneath.

• Frames 156–180 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Compare the lid shadow, fold hinge and final route with the reference. The geography stays fictional and the tiny notes stay intact. Optional metal catch at 34 and map crease at 68. Put the final hold next to the reference and compare them. Step through frames 30, 77, 108 and 155 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 180 frames, the 6-second running time and the motionless ending.`,
    },
    {
      n: 16,
      title: "Rainbow Trout",
      story: "A trout glides onto the page of a field guide. A skimming highlight runs along its pink stripe while the habitat drawings appear.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p016.webp",
      video: "/animation-library/v016.mp4",
      text: `Make “Rainbow Trout” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A trout glides onto the page of a field guide. A skimming highlight runs along its pink stripe while the habitat drawings appear. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Create a bright page from a freshwater field guide. The left side holds “RAINBOW TROUT” in dark navy and two short paragraphs. Keep the table “Back — Olive with dark spots”, “Flank — Rose-pink stripe”, “Tail — Spotted, slightly forked”. On the right, put a large silver trout facing left over faint Lake Taupo contour lines. Underneath, three small watercolours are labelled “Habitat”, “Diet” and “Spawning”. Rig the trout with a tapering body, a separate gill cover and fins anchored at their roots.

Pin each callout and fold to local coordinates. Diagrams get curves, live text and vector masks; physical pages get pinned meshes with slight edge thickness. Hold the fine illustration detail in aligned textures. The visual hierarchy must still read at half size. Don't re-trace existing linework with a sketch filter.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–43 Come in close on the contour map as a single fine ripple spreads from the lake pin. Track left as the trout's head enters from the right. The tail makes two side-to-side sweeps that get smaller, with a travelling bend that is strongest in the back third. Keep the eye steady.

• Frames 22–78 Glide beside the fish as it slows above its soft shadow. Spread the near fin by a few degrees. A thin reflected highlight runs from the gill along the pink stripe to the small fin in front of the tail.

• Frames 49–101 Keep pulling back until the heading is in frame. As the highlight reaches each body area, slide the matching table rule from its label across to its description. Uncover the printed text above each rule as it is, without scrambling individual letters.

• Frames 75–127 The blurred lake contours sharpen as the three illustrations appear together behind slightly staggered waterline masks. The gill closes once, almost too subtly to notice. Bring the whole guide into alignment.

• Frames 128–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Body volume, spot pattern and number of fins stay consistent. No stretched eye and no floating map labels. Optional low water brush at 35. Put the final hold next to the reference and compare them. Step through frames 26, 54, 78 and 127 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 17,
      title: "The Editing Process",
      story: "Two paths race from footage to a rough cut, join up, then split again for finishing.",
      seconds: 4,
      needsReference: false,
      image: "/animation-library/p017.webp",
      video: "/animation-library/v017.mp4",
      text: `Make “The Editing Process” as a finished 16:9 animation of 4 seconds, all in one continuous shot. Two paths race from footage to a rough cut, join up, then split again for finishing. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Recreate “The Editing Process” along with “Two passes take a film from raw footage to the final cut.” Draw two slim branching loops connecting Footage, Rough cut and Master. Loop one: the upper stack is Selects, Sync audio, Build scenes; the lower stack is Review takes, Story beats, Assembly. Loop two: upper is Trim, Lock picture, Mix audio; lower is Colour, Titles, Export. Copy the thin black arrows, white pills and the five accents in blue, yellow, gold, mint and lilac.

Pin each callout and fold to local coordinates. Diagrams get curves, live text and vector masks; physical pages get pinned meshes with slight edge thickness. Hold the fine illustration detail in aligned textures. The visual hierarchy must still read at half size. Don't re-trace existing linework with a sketch filter.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–32 Open just to the left of the Footage sockets. A short horizontal movement divides into two black ink runners that lean into the upper and lower paths. Truck right along the centreline they share. Draw the trails by equal arc length.

• Frames 14–54 Each stack spreads sideways within its loop as the runners pass its peak. The lower stack trails by three frames. Arrowheads stay tangent to the curves. When they arrive, Rough cut squashes horizontally by 3% and then releases both runners onward.

• Frames 42–82 Follow the handoff in a single move. Trim and Colour come into view together as the second loop unrolls more quickly. The white pills drop into their measured slots, and a lilac fill catches up with Export exactly at the merge.

• Frames 69–100 Settle to the full width, with the last pair of arrows on either side of Master. Complete the brief subtitle reveal in the empty space above as the endpoints settle.

• Frames 101–120 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Make sure the upper and lower paths never merge into each other at any point. Every pill must be readable at half size. Optional pair of quiet edit clicks at 43 and 81. Put the final hold next to the reference and compare them. Step through frames 18, 47, 72 and 100 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over. First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 120 frames, the 4-second running time and the motionless ending.`,
    },
    {
      n: 18,
      title: "The Shoot Schedule",
      story: "A date cursor sweeps across a winter production. Overlapping tasks build up into a schedule that ends on delivery in April.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p018.webp",
      video: "/animation-library/v018.mp4",
      text: `Make “The Shoot Schedule” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A date cursor sweeps across a winter production. Overlapping tasks build up into a schedule that ends on delivery in April. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Lay out an ivory production sheet with “Field production”, a large serif “Winter shoot”, “Production schedule” aligned right and “January to April” in italics. Make four equal months, each divided into four layout units. Place bars at their exact start and end positions on a 0–16 scale. Prep 0–3.05 teal, Travel 1.25–4.2 sky, Cameras 3.7–7.6 blue, Location sound 5.4–8.8 scarlet, Edit 7.35–12.4 pink, Colour grade 11–14.25 teal, Delivery 13.8–16 orange. Line up PHASE and the row names along a fixed rail on the left.

Pin each callout and fold to local coordinates. Diagrams get curves, live text and vector masks; physical pages get pinned meshes with slight edge thickness. Hold the fine illustration detail in aligned textures. The visual hierarchy must still read at half size. Don't re-trace existing linework with a sketch filter.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–35 Open close on the title rule. Tilt down from a 5° paper angle while the rule pulls across the calendar. Unfold the four month divisions from that one edge, with the header staying pinned.

• Frames 14–92 Move diagonally with a fine playhead across all sixteen units. The cursor drives the visible end of each bar, clipped between that bar's own start and end. Show tasks running in parallel at the same moment. The labels on the left come into focus just before their bars.

• Frames 58–108 Let the camera drift briefly and more slowly over the pink edit bar as it spans the months. Run a thin, lighter reflection across it as the grade catches up. The cursor and row geometry keep to the schedule.

• Frames 89–129 Rise to overhead. End the orange delivery bar exactly at the border, with a tiny squash in the cursor cap only. Pull the cursor down below the last rule and hold.

• Frames 130–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Check every overlap against the numbers. Bar ends stay square, and dates must not drift through interpolation. Optional pencil drag from 15 to 92, then a stop. Put the final hold next to the reference and compare them. Step through frames 18, 63, 92 and 129 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 19,
      title: "The Last Signal",
      story: "A satellite signal weaves through six photos mounted on frosted glass. A shadow crosses at the exact moment the astronaut loses contact.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p019.webp",
      video: "/animation-library/v019.mp4",
      text: `Make “The Last Signal” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A satellite signal weaves through six photos mounted on frosted glass. A shadow crosses at the exact moment the astronaut loses contact. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a pale frosted wall with a dark vignette, thin vertical glass seams, a soft hand shadow behind the far right, a black eye emblem and widely spaced “THE LAST SIGNAL”. Give each of the six mounted photos its own offset and a clear frame. Satellite view at lower left, orbital diagram on the left, lunar panorama on top, astronaut tagged “LOST SIGNAL” in the centre, red eclipse at upper right and observatory at lower right. Connect them with fine right-angled lines, keeping the open gaps.

Pin each callout and fold to local coordinates. Diagrams get curves, live text and vector masks; physical pages get pinned meshes with slight edge thickness. Hold the fine illustration detail in aligned textures. The visual hierarchy must still read at half size. Don't re-trace existing linework with a sketch filter.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–40 Look at the satellite image at an angle, past a nearby seam. Move right on a shallow arc so the seam moves faster than the photos. A pinpoint signal turns two corners, lights up the orbital diagram and carries on toward the moon.

• Frames 23–78 Pull focus across the edge of the moon onto the visor. One cool reflection travels across the helmet. The signal drops out for four frames at the centre connector, and the paper “LOST SIGNAL” tag suddenly becomes readable.

• Frames 58–103 A thin red crescent travels around the eclipse rim once. Shift the light behind the frosted panel so the blurred hand silhouette moves sideways by about a palm's width. The mounted photos are not affected by the shadow.

• Frames 84–128 Reveal the observatory connector from the lower right edge of the portrait as the camera eases to straight-on. At upper left, over the lunar panorama, bring the title and eye into sharp focus. The eclipse stays the only strong colour.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

No extra fingers, flash cuts or glow that stays on the connectors. The hand stays behind the glass and well away from the title. Optional signal dropout at 60. Put the final hold next to the reference and compare them. Step through frames 27, 63, 87 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 20,
      title: "City In Bloom",
      story: "A time rail opens onto ten years of garden goals. Four green discs grow to show how much of each target has been reached.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p020.webp",
      video: "/animation-library/v020.mp4",
      text: `Make “City In Bloom” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A time rail opens onto ten years of garden goals. Four green discs grow to show how much of each target has been reached. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Make the off-white “City in Bloom” report. Keep the slim navigation, the small orange underline on the active tab, a horizontal 2025–2035 rail and four evenly spaced grey circular targets with olive centres. Underneath, put Gardens 15 community plots planted, Trees 500 new trees planted, Volunteers 1,200 hours volunteered, Harvests 2,500 pounds of produce harvested. The goals are 30, 625, 3,000 and 10,000, in that order. Keep the note about illustrative figures and the black timeline segment from the source.

Pin each callout and fold to local coordinates. Diagrams get curves, live text and vector masks; physical pages get pinned meshes with slight edge thickness. Hold the fine illustration detail in aligned textures. The visual hierarchy must still read at half size. Don't re-trace existing linework with a sketch filter.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–40 Glide from the active tab down toward the 2025 mark. Carry the direction of its underline into the timeline rules. The black progress strip runs only as far as its visible position in the source, while the far 2035 endpoint holds the other end.

• Frames 23–70 Move down and widen as four small seeds visually break away from the rule. Drop them onto the centres of the grey guides with a 3-frame ripple running left to right. The guides absorb the first elastic impact.

• Frames 44–102 Grow the green centres together on one shared progression. Each number is driven by the same fraction, and each radius by the square root of the fraction reached. Trees pass Gardens early on. Every fill stays inside its circle.

• Frames 82–128 Slide the thin accounting rules in under the figures. Reveal the units on their own baselines, ease to a straight-on view and keep the explanatory footer readable.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Confirm area ratios of 50%, 80%, 40%, 25%. Keep the thousands separators and don't extrapolate future totals. Optional: four muted seed taps starting at frame 40. Put the final hold next to the reference and compare them. Step through frames 27, 49, 85 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
  ],
  "apple-style": [
    {
      n: 21,
      title: "Time to Work",
      story: "A phone spins into position while a glass widget springs out and two soft waves ripple behind it.",
      seconds: 3,
      needsReference: false,
      image: "/animation-library/p021.webp",
      video: "/animation-library/v021.mp4",
      text: `Make “Time to Work”, a three-second, Apple-style product animation, as one continuous shot. Stage it as one coordinated reveal. While a 3D phone spins up into a violet studio, a round clock pops out of the moving screen and expands into a floating glass widget. During that same move, two waves spread out behind the phone. As the waves glide to a stop, the checkmark confirms the action. Hand over the finished animation and the editable source. Do all work locally. Look for a Blender install you can reach or a connected local Blender MCP. Use a new scene, leave open work alone and save into a new file. If I supply the animated Time-to-Work-Fast.blend, work on a copy and keep its materials, curves, camera and timing. If you start from an older six-second scene, retime every track separately to match the cues below.

If neither applies, build it from the specs below. If Blender isn't available, use local WebGL with real geometry, shaders and repeatable frame stepping. Don't buy credits, render in the cloud or generate AI video.

Compose the final frame first

• If I supply a purple phone reference, use it as the target for framing, colour and type. Rebuild each layer separately. Place an iPhone facing forward in the centre, its top 12% down from the top edge and its bottom cropped off. It should be 43% of the frame width. Shoot on a long lens. Show the curved corners, metal rim, side buttons, thin black bezel, speaker and black camera island, with a single small blue reflection in the lens.

• Build a dark plum studio with a soft violet glow high up behind the phone. The screen grades from glowing pink-lilac at the top, through saturated violet, down to deep aubergine. As the phone turns, run a thin softbox reflection along the side rail.

• Float a lavender glass capsule across the screen, centred at 54% of frame height. It is 54% of the frame wide and 25% high. Give it a rounded lip, soft frosted transmission, a darker tint in the middle and fine lavender reflections along the edges. The phone should slightly influence the brightness seen through the glass. Add a faint shadow on the screen and a thin line of reflected light beneath it.

• Set “Time to Work” in a bold white modern sans serif, with a smaller pale “On” below it. Build the lettering as sharp vector outlines. Put a violet clock on the left, three small dots on the right, and a separate glass confirm button centred below at 78% of frame height. Top it off with a lilac checkmark with rounded line ends. No additional text. Animate the following overlapping tracks on a SINGLE 30 fps timeline. All frame numbers are absolute. At frame 24, the phone has to still be turning, the glass still opening and both waves still spreading.

• Phone, frames 1–50. Raise it fast from below, with the metal rail visible at roughly 50° of yaw. Pass 23° at about frame 21. Ease to nearly square by frame 36, then let it settle. Run a thin reflection across the rim.

• Waves, frames 1–65. Send out the first circular pulse behind the moving phone, then a second one roughly six frames after. Their edges should appear from behind the phone at around frames 15 and 21. Slow them down to final radii of 37% and 30% of frame width. Keep them see-through with thin edges.

• Widget, frames 9–45. Pop a small round glass clock forward out of the angled screen. Turn its hands toward nine o'clock. From frame 20, stretch only the centre of the glass using a shape key and slide the clock into the left end. Both ends stay round and the shading stays attached.

Overshoot the target width by roughly 4% around frame 34. Settle with one small rebound.

• Title and controls, frames 28–60. Lift and fade the whole title in while the glass expands. From frame 31, bring in the three dots two frames apart while the confirm button rises. Press the button in on frame 45, then release. Raise the title to make space for “On”. Draw the short stroke of the check, then the long one, finishing on frame 53.

• Finish, frames 32–90. While everything else settles, run one subtle glint along the glass rim from right to left. The glint ends at frame 69. Frames 70–90 are completely still. The camera does not move.

If the look hasn't been approved yet, review the last frame before rendering in full. Check the phone edge mid-turn, the glass outline at half extension, the title during the bounce and the checkmark at the moment of contact. Fix any clipping, flicker or stretched text. Export a clean 3840 × 2160 H.264 MP4, a MOV with sound, a separate 48 kHz stereo WAV and the editable project. Sound design: a soft lift, a glass pop around frame 33, a tiny press at frame 45 and two confirmation tones around frames 48 and 53 with a fading tail. No music and no narration. Open the exports again and confirm three seconds, 90 unbroken frames, the final hold and the audio sync.`,
    },
    {
      n: 22,
      title: "Focus Timer",
      story: "A 25-minute preset stretches out into a running timer. The mint ring winds round until it matches the clock.",
      seconds: 3,
      needsReference: false,
      image: "/animation-library/p022.webp",
      video: "/animation-library/v022.mp4",
      text: `Make “Focus Timer” as a finished 16:9 animation of 3 seconds, all in one continuous shot. A 25-minute preset stretches out into a running timer. The mint ring winds round until it matches the clock. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a low, black, rounded timer with a mint control inset, against a cool grey background. Above it, put “5 min”, “15 min” and a selected “25 min”. White “Focus” label, tabular “18:45”, a grey Stop key on the left, a round black pause button and a mint arc with rounded ends on the right. Copy the thin home indicator underneath. Leave 25% of the full ring empty at the top right. Handle the interface as if it were a physical product. Model the bevels and recesses that pick up light, put icons and type on their own planes, and clip content inside each control. Shoot with a long product lens, keep corner radii continuous, and add wide softbox reflections where the material calls for them. UI text stays crisp throughout the move. Protect the clean negative space.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–24 Open above the presets with a slight yaw. Slide the translucent selection surface beneath 5, 15 and 25. Stop under 25 as the black timer rises from its bottom edge, two fine highlights catching on its corners.

• Frames 8–39 Straighten up and ease out along with the rising body. The mint inset pushes forward from its recess and the panel widens to the left, revealing the text without stretching it. After contact, the inset settles back by 2%.

• Frames 15–54 Wind the progress arc counterclockwise from twelve o'clock to exactly three quarters of a full turn. Run a highlight along its rounded tip. The pause bars rise behind the mask of the central black disc while the Stop key slides into place.

• Frames 27–69 Keep the digits on 18:46 for thirty frames, then roll the last 6 up into a 5 through a tight mask over six frames. Time the slight release of the selected key to the digit change. End on a locked front view.

• Frames 70–90 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Confirm that 18:45 is 75% of 25 minutes. The ending hold is a freeze frame. Optional press at 19 and a single soft digital tick at 57. Put the final hold next to the reference and compare them. Step through frames 12, 20, 30 and 69 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over. First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 90 frames, the 3-second running time and the motionless ending.`,
    },
    {
      n: 23,
      title: "The Studio Bundle",
      story: "Three creative tools fan out from behind a black film card. A sweeping highlight brings the microphone, camera and storage cloud to life.",
      seconds: 4,
      needsReference: false,
      image: "/animation-library/p023.webp",
      video: "/animation-library/v023.mp4",
      text: `Make “The Studio Bundle” as a finished 16:9 animation of 4 seconds, all in one continuous shot. Three creative tools fan out from behind a black film card. A sweeping highlight brings the microphone, camera and storage cloud to life. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

The product stage is plain white. Put the Forma wordmark, a bold “The studio bundle.” and “For independent creators.” above three upright cards of equal size with soft rounded corners. Vermilion Audio showing a singer at a mic, black Film showing an operator at a camera, violet Storage showing a dimensional cloud and small files. Below, add a black “Try it free” pill and “One plan. Three creative tools.” Inset the media and keep the front labels separate.

Handle the interface as if it were a physical product. Model the bevels and recesses that pick up light, put icons and type on their own planes, and clip content inside each control. Shoot with a long product lens, keep corner radii continuous, and add wide softbox reflections where the material calls for them. UI text stays crisp throughout the move. Protect the clean negative space.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–36 Open on a three-quarter view of a tight, offset stack with Film at the front. Orbit toward the centre as the camera-operator card rises. Catch the microphone grille and the violet edge on opposite sides before the cards are fully in view.

• Frames 11–61 Fan the two side cards out from behind Film. They follow mirrored paths, three frames apart, angled 6° outward. Pull them apart in depth before moving them sideways. Their outer edges settle with one small rebound. Reveal the headline as they spread.

• Frames 30–80 Run a thin studio reflection from the mic across to the camera lens. When it reaches Storage, raise the cloud slightly off the panel and swing the small files halfway around behind it. Then return them to where they started.

• Frames 61–99 Move to a straight-on pack shot. Unmask all three names under the media at once as a shadow in the centre turns into the CTA pill, then let its baseline ease into alignment.

• Frames 100–120 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

The cards stay the same size, and the hands and singer stay still inside their photos. The files must pass correctly behind the cloud. Optional soft layered clicks at 49 and 52. Put the final hold next to the reference and compare them. Step through frames 15, 35, 64 and 99 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 120 frames, the 4-second running time and the motionless ending.`,
    },
    {
      n: 24,
      title: "Hold to Confirm",
      story: "As the amount rolls up, a violet coin turns into place. The glass button presses in and sends light running around its rim.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p024.webp",
      video: "/animation-library/v024.mp4",
      text: `Recreate the attached transfer card in Blender, with glass, text and icon on separate layers. A single silent shot: 4s, 16:9, 30 fps.

Open close on the violet coin as it turns in from its edge. Follow its reflection along the bevel while the camera arcs back to a straight-on view. During the move, unmask the recipient and roll the amount up to $12,450.80 using clipped columns of digits. The decimal point stays put. 4.82 ETH and the fee rows settle just after it. At 2.5s, press “Hold to confirm” in over four frames. Send purple light around its rim, let it release with one small rebound, then hold on the exact reference for half a second. The original text stays sharp. No success screen. Key the easing by hand. No AI-generated video. Before the 4K render, send a 720p preview and a .blend with everything packed.`,
    },
    {
      n: 25,
      title: "Listening Streak",
      story: "A progress bar dashes to 45 minutes and lights up Thursday. As the streak hits 28, the note does a short, weighted bounce.",
      seconds: 3,
      needsReference: false,
      image: "/animation-library/p025.webp",
      video: "/animation-library/v025.mp4",
      text: `Make “Listening Streak” as a finished 16:9 animation of 3 seconds, all in one continuous shot. A progress bar dashes to 45 minutes and lights up Thursday. As the streak hits 28, the note does a short, weighted bounce. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a very dark device coming in from the bottom edge against a burgundy-black background. The glass inset has a restrained reflection; the left tile holds a glowing lavender note, “28 days” and “Listening streak”. Put “45 / 60 min” above a white progress bar, with Mon through Sun underneath in round wells. Mon through Thu get violet checks. Keep the body cropped off below the frame.

Handle the interface as if it were a physical product. Model the bevels and recesses that pick up light, put icons and type on their own planes, and clip content inside each control. Shoot with a long product lens, keep corner radii continuous, and add wide softbox reflections where the material calls for them. UI text stays crisp throughout the move. Protect the clean negative space.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–27 Move over the curved top rail as the screen rises into focus at 15° of yaw. Shoot on a long lens. The highlight rounds the corner to show the dark inset, with the first two checks already sunk into it.

• Frames 8–46 Speed the readout up from 30 to 45 minutes while the glowing end of the white bar moves from half to three quarters. Pin the left end, and drive both the text and the width from a single value. Ease the camera toward the centre.

• Frames 20–57 A pulse of light travels beneath the wells. Wednesday locks in first, then Thursday as the fill completes. Draw each check as two joined strokes. Pass a short downward squash into the note's tile, then lift just the note with a 5° rotation.

• Frames 43–69 Turn 27 into 28 with a masked units wheel, landing as the note rebounds. Let the purple glow drop away from the letters, keeping only the soft edge light in the final crop.

• Frames 70–90 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Friday through Sunday stay empty, and “45 / 60 min” stays as is. The progress bar must not clip to white. Optional: two short pitched ticks at 32 and 46. Put the final hold next to the reference and compare them. Step through frames 12, 25, 46 and 69 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over. First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 90 frames, the 3-second running time and the motionless ending.`,
    },
    {
      n: 26,
      title: "Motion Suite",
      story: "A strip of ten tools folds into a grid. A ripple moves through the icons, which cut, draw and mix as it passes.",
      seconds: 4,
      needsReference: false,
      image: "/animation-library/p026.webp",
      video: "/animation-library/v026.mp4",
      text: `Make “Motion Suite” as a finished 16:9 animation of 4 seconds, all in one continuous shot. A strip of ten tools folds into a grid. A ripple moves through the icons, which cut, draw and mix as it passes. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Recreate the black stage, the white crossed-orbit logo and “Motion Suite”. Lay out two rows of five rounded graphite tiles. Top row: Cut purple blade, Sound blue waveform, Layers red stack, Titles cyan T, Draw orange brush. Bottom row: Levels green meters, Curve teal Bézier, Keys pink gem, Warp yellow spiral, Mix turquoise sliders. Put the correct labels underneath in white. Every glyph is its own raised relief piece.

Handle the interface as if it were a physical product. Model the bevels and recesses that pick up light, put icons and type on their own planes, and clip content inside each control. Shoot with a long product lens, keep corner radii continuous, and add wide softbox reflections where the material calls for them. UI text stays crisp throughout the move. Protect the clean negative space.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–37 Look down the row from the left side. Arc the camera backward as a folded bank of tiles opens out like two joined keyboards. Each row hinges along the inner seam. The front faces must already be visible by frame 20.

• Frames 12–57 Send a small travelling tilt diagonally through the tiles, 3 frames apart per column. As they turn, the blade completes a line, a wave runs through Sound, and the red plates slide apart and then restack. The T lifts and the brush pivots on its tip.

• Frames 33–76 Repeat that energy in the row below. The meter bars peak once, the control handle traces its curve, a reflection passes over the gem, the spiral winds 18° and the faders come to rest at three different heights. All changes happen inside the tiles.

• Frames 56–99 Ease to head-on. Draw the two orbit strokes so they take turns passing over and behind one another. The title comes out from their right edge as all the labels finish a short upward reveal at once.

• Frames 100–120 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Confirm ten different tools, with no clipped labels, extra logos or overlapping tiles. Optional soft two-note pulse at 32 and 58. Put the final hold next to the reference and compare them. Step through frames 16, 38, 59 and 99 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 120 frames, the 4-second running time and the motionless ending.`,
    },
    {
      n: 27,
      title: "Made in Frame",
      story: "A lens picks Video out of a scrolling list. A beat later its play icon catches up and the words snap into focus.",
      seconds: 3,
      needsReference: false,
      image: "/animation-library/p027.webp",
      video: "/animation-library/v027.mp4",
      text: `Make “Made in Frame” as a finished 16:9 animation of 3 seconds, all in one continuous shot. A lens picks Video out of a scrolling list. A beat later its play icon catches up and the words snap into focus. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

On off-white, build a short vertical picker to the left of a fixed black “in Frame”. Photos with a multicoloured iris at the top, Video with a purple play icon in the middle, Audio with a coral icon at the bottom. The active label is blue on a raised white pill. Inactive rows are semi-transparent and gently out of focus. Build each row as a reusable icon-plus-text unit, and the selection lens as a separate rounded mask.

Handle the interface as if it were a physical product. Model the bevels and recesses that pick up light, put icons and type on their own planes, and clip content inside each control. Shoot with a long product lens, keep corner radii continuous, and add wide softbox reflections where the material calls for them. UI text stays crisp throughout the move. Protect the clean negative space.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–23 Open close on the multicoloured iris inside the lens. Pull back and slightly to the right to reveal the fixed end layout. Slide the word Photos in behind the lens from the left, with the other options just visible out of focus.

• Frames 9–43 Flick the strip upward by two rows. Video sharpens briefly as it passes, then the strip stops on Audio for six frames. Blur, scale and opacity are all driven continuously by distance from the fixed focus band. The lens itself stays sharp.

• Frames 35–59 Go back one row only, with a quick, decisive magnetic snap. Video stops 4 px below its mark and corrects once. The purple play icon trails the text by two frames and turns slightly inside its circle.

• Frames 48–69 A short highlight runs across the lip of the pill and the exact white background returns. Shift the camera sideways until “Video in Frame” reads as a single line.

• Frames 70–90 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

There is only one copy of each label, and the baseline under the lens stays steady. No blurry letter edges in the active row. Optional soft scroll-wheel clicks at 26, 37 and 53. Put the final hold next to the reference and compare them. Step through frames 13, 40, 51 and 69 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 90 frames, the 3-second running time and the motionless ending.`,
    },
    {
      n: 28,
      title: "Modes Carousel",
      story: "A fast swipe carries the cards past the centre. The teal Modes card snaps back and the glass controls catch up.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p028.webp",
      video: "/animation-library/v028.mp4",
      text: `Recreate the attached carousel in Blender, with separate rounded cards, clipped wallpapers, glass controls and editable labels. A single silent shot: 4s, 16:9, 30 fps.

Open close on the coral card. Swipe the strip to the right while the camera drifts a little left and back. Each wallpaper trails slightly inside its mask. Link the active dot to the strip position so it slides exactly one step left. Coast slightly past the teal card, then spring back once. The linked Modes pill follows three frames behind. The controls stay anchored at the bottom. As the card locks in, run a teal reflection across Personalize to the plus button, which dips and bounces back. For the final half-second, hold the reference crop, including both partly visible cards. No AI-generated video. Before the 4K render, send a 720p preview and a .blend with everything packed.`,
    },
    {
      n: 29,
      title: "Gear Search",
      story: "A field of floating camera gear drifts past the lens. Focus brackets lock onto each item and clear a space for Gear Search.",
      seconds: 4,
      needsReference: false,
      image: "/animation-library/p029.webp",
      video: "/animation-library/v029.mp4",
      text: `Make “Gear Search” as a finished 16:9 animation of 4 seconds, all in one continuous shot. A field of floating camera gear drifts past the lens. Focus brackets lock onto each item and clear a space for Gear Search. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Frame a pale grey board with a stepped title, “Gear” above “Search”, in black on staggered white rectangles, plus a blue square holding a magnifying glass. Around the centre, place separate bracketed cutouts: a camera top left, a lens top centre, headphones top right, a light high on the right, a tripod on the right, a gimbal bottom right, a monitor at the bottom and a shotgun mic bottom left. Edge cropping is fine where shown. The centre stays empty until the search completes.

Handle the interface as if it were a physical product. Model the bevels and recesses that pick up light, put icons and type on their own planes, and clip content inside each control. Shoot with a long product lens, keep corner radii continuous, and add wide softbox reflections where the material calls for them. UI text stays crisp throughout the move. Protect the clean negative space.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–39 Come in through the front element of the lens. Dolly back quickly as a curved reflection crosses the glass. The closer monitor and light come in from opposite edges of the frame, faster than the camera body and headphones behind them.

• Frames 13–62 Follow a shallow clockwise sweep of focus toward the centre. As the focal plane passes each item, tighten its four crop corners around it. The tripod tilts a little as it settles, the gimbal makes a counter-swinging stabilised move and the headphones hinge briefly.

• Frames 39–85 Move the central camera and lens cards out of the empty space. Reveal “Gear” right to left and “Search” left to right on interlocking tracks. The blue magnifier lands at the endpoint with a little spring.

• Frames 65–99 As it passes, the magnifier's lens catches the last letter and enlarges it for a moment. Settle it inside the blue square. Flatten the plane of focus across the whole layout and keep the scattered edge crops.

• Frames 100–120 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Make sure no bracket overlaps the text, no gear appears twice and the magnifier stops clear of the final h. Optional autofocus-lock sound at 80. Put the final hold next to the reference and compare them. Step through frames 17, 44, 68 and 99 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over. First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 120 frames, the 4-second running time and the motionless ending.`,
    },
    {
      n: 30,
      title: "Start a Project",
      story: "A pointer catches the chevron, opens a project menu and closes it again with a soft mechanical click.",
      seconds: 3,
      needsReference: false,
      image: "/animation-library/p030.webp",
      video: "/animation-library/v030.mp4",
      text: `Make “Start a Project” as a finished 16:9 animation of 3 seconds, all in one continuous shot. A pointer catches the chevron, opens a project menu and closes it again with a soft mechanical click. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Recreate a single midnight-navy split capsule placed exactly halfway down a pure white background. It is 50% of the frame wide and 14% high. Inside, put “Start a project” in white with plenty of padding, a thin vertical divider at 80% and a small chevron pointing down. Use a black pointer with a white outline, its hotspot at the tip, and a faint contact shadow just below the chevron. Create one temporary two-row menu reading “Blank project” and “From template”.

Handle the interface as if it were a physical product. Model the bevels and recesses that pick up light, put icons and type on their own planes, and clip content inside each control. Shoot with a long product lens, keep corner radii continuous, and add wide softbox reflections where the material calls for them. UI text stays crisp throughout the move. Protect the clean negative space.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–25 Open on the right end at 1.3×. Stretch the body out to the left from the round end while the pointer arcs in from the lower right. Unmask the title against the moving left end. The divider grows from its centre as the camera moves to the middle of the button.

• Frames 14–39 The tip crosses the end quickly, corrects slightly, then clicks on frame 25. Only that segment presses in, by about 2 px. Flip the chevron as a white panel hinges down behind it. Reveal both rows under a single moving mask.

• Frames 31–55 Move the cursor down to From template. A subtle selection highlight follows the tip into the second row. Curve back toward the chevron, letting the highlight fade as the cursor leaves. The button title stays still.

• Frames 48–69 A second click closes the panel, releasing the divider and flipping the chevron back down. End on the hover pose from the source, with a sharp shadow under the raised cursor.

• Frames 70–90 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Test the click hotspot at frames 25 and 53. No leftover panel, duplicate cursors or project being created by accident. Optional quiet down-and-up click pair on each press. Put the final hold next to the reference and compare them. Step through frames 18, 36, 51 and 69 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 90 frames, the 3-second running time and the motionless ending.`,
    },
  ],
  "3d-documentary": [
    {
      n: 31,
      title: "Book of the Oracle",
      story: "A brass key rises out of the binding while five pages turn, spins, and comes to rest in a beam of sunlight.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p031.webp",
      video: "/animation-library/v031.mp4",
      text: `Make “Book of the Oracle”, a single continuous four-second 3D documentary shot. An ornate antique key rises out of the fold of an open astronomy book resting on a stone plinth. Five vellum pages flip as the key lifts and spins. The key slows to a diagonal hover inside a beam of temple sunlight. Make the strange action believable through the weight of the metal, the flex of thin paper and contact shadows that move.

Work locally, in a new scene. Leave existing projects untouched and save to new paths. Look for a local Blender install or a connected local Blender MCP. Use Cycles on the available GPU if you can. If that's not possible, use local WebGL with real mesh geometry, physically based materials and repeatable frame stepping. No paid services, cloud rendering or generative video.

Source and framing

• If I provide Oracle-Book-Daylight.blend, use the animated scene inside it, with its wide camera, packed geometry, materials, page prints and animation curves. If I supply the matching sound file, start it on frame 1.

• If not, match my temple reference. Keep the original statues, far-off architecture, title, atmospheric depth and sunlight from the upper left. Project the temple as a backdrop, filling the doorway behind the original key using the surrounding stonework. Make sure no baked-in key is left behind. If both the scene and the reference are missing, ask me for the temple reference.

• Use a 16:9 frame. Place the open book bottom centre, about 35% of the frame width in the final view. The leather board and ribbon stay in view. The key ends just right of centre, tilted roughly 34° clockwise from vertical with the crown at upper right, standing about 40% of the frame height on screen. Keep a gap between the key and the title.

Materials and light

• Build an open oxblood leather book with separate cover boards, aged brass corners, a stitched fold, slightly uneven layers of thin ivory parchment and a slim burgundy silk ribbon. The page blocks curve at the spine. Set it on a low, dark stone plinth.

• Print fine astronomical plates on both sides of every page. Use round star charts, subtle red and brown borders and restrained serif type. Lock each design to its surface so it moves with the paper and reads the right way on the back. Let light come slightly through the paper at the edges, with a fine surface grain.

• Use the temple's directional light, plus a wide, soft daylight fill bouncing off the stone. Paper stays matte, the spine in shadow, and contact shadows soft but visible. No glowing book materials, orange glow, light leaking out of the seam, sparks from the pages or glowing page edges. The only particles are sparse dust already floating in the sunbeam around it.

• Model both sides of the key, with open scrollwork, a loop at the top, tiny beads, a central rosette, turned collars, an engraved shaft and notched teeth. Set polished rims against weathered gold and dark, recessed ornament. Slide a thin reflection across the bevels as the key turns.

Animate at 30 fps. Everything runs on one timeline.

• Frames 1–17. Open on the small, foreshortened key lying along the fold. Raise the crown first, tip the key upright and pull it toward the camera until it clears the book. The first page starts turning on frame 2. Push the camera in slightly, keeping the edges of the original composition.

• Frames 18–56. Keep the spin around its axis going without the angles wrapping. Show the back and the edge. Hit the highest point at frame 44, then let the key slow to a nearly face-on view around frame 56. The key stays in front of the turning pages. Check clearance around the teeth and crown on every frame.

• For the local spin around its axis, use continuous Euler degrees at the following frames. Frame 1 is −180°, 5 is −161°, 11 is −59°, 17 is 47°, 24 is 132°, 33 is 236°, 44 is 321°, 56 is 359°, 70 is 350°, 88 is 347° and 120 is 352°. Tilt, lift and axial rotation stay separately editable.

• Turn five separate pages from right to left over frames 2–29, 10–36, 18–45, 27–56 and 38–70. Pin every page to the binding. Use a dense, deformable mesh with a curl that travels in from the outer edge. Keep the arc length constant, let the corners trail a little and settle the paper into the curved stack. The page turns overlap. The print stays put and the pages never touch.

• Frames 57–120. Let the spin settle with a slight downward drift. The final page has settled by frame 70. The rest of the hover stays calm, with subtle reflections and dust in the sunlight. Review and delivery

For a new look, show me frame 51, with two pages mid-turn, for approval before rendering the full 4K sequence. If I ask, include a short motion review. Under the page turns, layer five soft paper flutters and page landings, a low room rumble, passes of air and a subtle metallic accent at the top of the lift.

No music and no narration.

Export 120 unbroken frames at native 3840 × 2160 and 30 fps, with natural motion blur. Deliver a clean H.264 MP4, a MOV with sound, a separate 48 kHz stereo WAV and the editable Blender file with textures packed. Open the exports again and check the duration, frame continuity, sync, paper shadows, the lower edge of the book and the final pose.`,
    },
    {
      n: 32,
      title: "Alpine Rescue",
      story: "A rescue roster scrolls to Scout. A reflection on the helmet leads into a three-quarter portrait as the scout grabs her harness.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p032.webp",
      video: "/animation-library/v032.mp4",
      text: `Make “Alpine Rescue” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A rescue roster scrolls to Scout. A reflection on the helmet leads into a three-quarter portrait as the scout grabs her harness. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Set up an unbranded alpine rescue selector on a warm stone-white background. On the right is a waist-up scout looking left, wearing a red helmet, snow goggles pushed up, an ochre shell jacket, olive gloves, webbing and metal carabiners. One hand holds the shoulder strap; the other hangs naturally. On the left: “ALPINE RESCUE”, 01 Scout, 02 Medic, 03 Climber, 04 Pilot. Fine rules separate the rows. The active strip is charcoal with a thin orange leading edge.

Use Blender Cycles where possible, starting with a quick preview pass. Lay out the foreground occluder, the subject, the practical lights and the far set at true depths. Build geometry for every surface the camera will uncover. Give everything believable scale, surface roughness and contact shadows. Light it from believable sources, keep to one unbroken camera path and control the plane of focus.

Leave texture in the blacks and stop highlights from clipping.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–43 Open close to a brushed buckle. Rise along the diagonal strap in a short arc, rolling a wide white reflection across the goggles as the face comes into view. The helmet and background stay clearly separated.

• Frames 15–78 Slide the four labels onto a shared left edge as the active strip glides up from Climber, through Medic, to Scout. The orange edge leads by three frames and squashes against its stop. The text inverts only inside the moving strip.

• Frames 36–102 When the selection lands, turn the scout's shoulders 7° toward the list. Lift the gloved hand onto the harness. Lock the fingertips at the point of contact, pull the strap tight and pass a smaller, delayed rotation into the chest buckle. Her eyes stay on the top row.

• Frames 74–128 The dangling clip swings once under gravity. Ease into the source crop, with a slight lift of the chin as the hardware comes to rest and all material detail returns.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Check the anatomy of the hand and the strap clearance. If only flat artwork is available, keep the grip as supplied and animate the tension, hardware and breathing on separate depth layers. Optional buckle click at frame 72. Put the final hold next to the reference and compare them. Step through frames 19, 41, 77 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 33,
      title: "Summit Club",
      story: "The camera moves past a climber in the foreground to discover a tiny summit diorama. As the valley sharpens, a miniature hiker throws both arms up.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p033.webp",
      video: "/animation-library/v033.mp4",
      text: `Make “Summit Club” as a finished 16:9 animation of 5 seconds, all in one continuous shot. The camera moves past a climber in the foreground to discover a tiny summit diorama. As the valley sharpens, a miniature hiker throws both arms up. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a sunlit miniature alpine ridge. In the centre is a painted climber on a round ivory base: cyan jacket, red backpack, yellow trousers, dark boots and gloves, with both hands ending in victory signs. A second figure holding an ice axe looms out of focus on the left, and a third celebrates far right. Jagged dark rock pokes through wind-carved snow. Add a far-off glacial valley, warm backlight from the right and a cool sky fill. Keep the scale of a tabletop collectible. Use Blender Cycles where possible, starting with a quick preview pass. Lay out the foreground occluder, the subject, the practical lights and the far set at true depths. Build geometry for every surface the camera will uncover. Give everything believable scale, surface roughness and contact shadows. Light it from believable sources, keep to one unbroken camera path and control the plane of focus. Leave texture in the blacks and stop highlights from clipping.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–40 Open behind the blurry backpack in the foreground. Track right along the ridge with the feel of a 70 mm macro lens. The near figure wipes past quickly while the distant peaks hardly move. Shift focus from the edge of an ice crystal to the central figure's boots.

• Frames 15–66 Rise up the central figure. Both soles stay pinned to the base as the knees straighten and the torso rises. The arms swing into a wide V, elbows following the shoulders, with the second glove arriving four frames after the first. The pre-posed fingers stay as they are.

• Frames 43–93 Move through a low 12° arc around the base. The backpack settles slightly after a short delay. A few loose grains of snow blow off the ridge into the side light. The far figure repeats the gesture on a smaller scale.

• Frames 76–128 Drift back to the wider hero angle as a beam of sun clears the far-off saddle. Focus lands on the central figure's face and jacket. The other two climbers stay noticeably softer.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

If the figurine is rigid, animate the articulated parts around their seams. No sliding feet, snapping elbows, oversized snow or fake lens streaks. Optional breeze lifting at 56. Put the final hold next to the reference and compare them. Step through frames 19, 48, 79 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 34,
      title: "Signal 88",
      story: "An analogue tuner locks onto FM 88. Its warm picture comes on in curved glass and reaches the headphones on the other side of the desk.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p034.webp",
      video: "/animation-library/v034.mp4",
      text: `Make “Signal 88” as a finished 16:9 animation of 5 seconds, all in one continuous shot. An analogue tuner locks onto FM 88. Its warm picture comes on in curved glass and reaches the headphones on the other side of the desk. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a desk at night beside a wide blue-violet window. A small silver CRT sits on a wooden speaker just left of centre. In front, place a vintage tuner, a coiled cable, a stack of cassettes, over-ear headphones on a stand and a second radio near the edge. The tube has convex glass, a recessed amber landscape display with the exact pixel text “FM 88”, tiny coloured controls and a faint sky reflection. The city lights outside the window stay out of focus.

Use Blender Cycles where possible, starting with a quick preview pass. Lay out the foreground occluder, the subject, the practical lights and the far set at true depths. Build geometry for every surface the camera will uncover. Give everything believable scale, surface roughness and contact shadows. Light it from believable sources, keep to one unbroken camera path and control the plane of focus. Leave texture in the blacks and stop highlights from clipping.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–42 Open at the height of the tuner, with crisp scale markings. Truck sideways past the coiled cable and turn the knurled dial. Connect the mechanical tuning needle to the dial and let it ease back a touch at the 88 mark.

• Frames 22–74 As the needle slows, tilt up toward the curved tube. Squeeze a dim amber raster into a thin band, then open it smoothly out to the masked edges of the screen. Reveal the landscape and lock the two digits in one after the other.

• Frames 46–99 Slide along at a tangent to the face of the CRT. Reflections of the window bars drift over the curved glass while the image inside stays locked to the phosphor layer. Spill a low amber bounce across the wood and along the nearest headphone cup.

• Frames 74–128 Ease back until the cassette stack and stand frame the right side. The last status light settles, leaving a steady, readable signal against distant cold bokeh.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

The text stays parallel to the display, behind the glass. Check for moiré and lamp exposure on a compressed preview. Optional quiet tuning sweep that locks at frame 62. Put the final hold next to the reference and compare them. Step through frames 26, 51, 77 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 35,
      title: "The Last Rental",
      story: "A grey rental van pulls into the last space. As the camera finds its spot, the final van turns electric yellow.",
      seconds: 4,
      needsReference: false,
      image: "/animation-library/p035.webp",
      video: "/animation-library/v035.mp4",
      text: `Make “The Last Rental” as a finished 16:9 animation of 4 seconds, all in one continuous shot. A grey rental van pulls into the last space. As the camera finds its spot, the final van turns electric yellow. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Recreate a miniature open-sided parking garage in cool slate-blue concrete, with two diagonal rows of small grey vans and a single acid-yellow van in the closest space on the left. Keep the upright “Van Rental” sign, thin safety rails, dark ramp on the right and visible floor slabs. Match the strong isometric perspective with a long lens. Instance the grey vans, and give the featured van its own wheels, paint and suspension.

Use Blender Cycles where possible, starting with a quick preview pass. Lay out the foreground occluder, the subject, the practical lights and the far set at true depths. Build geometry for every surface the camera will uncover. Give everything believable scale, surface roughness and contact shadows. Light it from believable sources, keep to one unbroken camera path and control the plane of focus. Leave texture in the blacks and stop highlights from clipping.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–35 Open just beneath the front slab. Crane up over the guard rail to reveal rows of roofs sliding into perspective. The nearest pillar creates a clean moving wipe. The last space stays empty for a moment.

• Frames 14–56 Follow a van driving down the aisle. It reverses in a tight arc into the near left space, nose toward the aisle, while two neighbouring vans inch the last bit into their own spaces. They brake three frames apart. Wheel rotation equals distance travelled divided by radius. The far row stays still as a depth reference.

• Frames 38–76 As the front van crosses its parking line, run a sharply masked material change from the rear doors to the front bumper, tracking the parking line as the van reverses in. Yellow covers the body, while windows and tyres stay dark. A small pool of yellow reflects on the concrete.

• Frames 55–99 Its springs dip once when it stops. Orbit outward by 8° to bring the sign and ramp into the final high three-quarter shot. The lead van is the only saturated object.

• Frames 100–120 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Check wheel contact and spacing, rail clearance, and that there is exactly one yellow van. No floating selection icon. Optional tyre roll ending in a soft suspension stop at 62. Put the final hold next to the reference and compare them. Step through frames 18, 43, 58 and 99 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 120 frames, the 4-second running time and the motionless ending.`,
    },
    {
      n: 36,
      title: "Forest Arcade",
      story: "Leaves part to uncover a forgotten arcade cabinet. A joystick springs back and wakes a tiny spaceship on the screen.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p036.webp",
      video: "/animation-library/v036.mp4",
      text: `Make “Forest Arcade” as a finished 16:9 animation of 5 seconds, all in one continuous shot. Leaves part to uncover a forgotten arcade cabinet. A joystick springs back and wakes a tiny spaceship on the screen. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a weathered turquoise arcade cabinet among damp ferns, moss, vines and tall tree trunks. Match the tilted cabinet, coral control ledge, recessed tube, tiny white triangle ship and pink-and-blue “ORBIT” marquee. Keep the paint chipped along the edges and the untouched surfaces dull. A soft sunbeam from the upper right separates the leaves from the darker canopy behind. Model the foliage at clearly different distances, with roots that stay put.

Use Blender Cycles where possible, starting with a quick preview pass. Lay out the foreground occluder, the subject, the practical lights and the far set at true depths. Build geometry for every surface the camera will uncover. Give everything believable scale, surface roughness and contact shadows. Light it from believable sources, keep to one unbroken camera path and control the plane of focus. Leave texture in the blacks and stop highlights from clipping.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–46 Open behind an out-of-focus fern very close to the lens. Move forward and a little to the left between two fronds. Push the nearest leaf aside with a bend that travels from stem to tip. When it springs back, it must miss the cabinet. Focus shifts off the dew and onto the joystick.

• Frames 22–73 A falling droplet catches the sun on its way to the panel. When it hits, the loose joystick tips a few degrees and springs back upright. As the camera rises, a faint electrical flicker runs across the marquee letters. Forest exposure stays the same.

• Frames 47–98 Bring the tube on with a subtle green-grey scan. Fly the white ship across the screen behind its bezel in a quick banking path. Passing pixels light up the inner rim. The neon letters come on in one staggered ignition.

• Frames 79–128 Ease around the front corner into the low, wide view from the source. Let a single diagonal beam come through a shifting gap in the leaves. The ship comes to rest near the centre of the screen and a few specks drift through the light.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Check all foliage for intersections, that ORBIT is readable, and that light only falls on nearby surfaces. Optional joystick click at 49, followed by a short arcade tone. Put the final hold next to the reference and compare them. Step through frames 26, 52, 82 and 128 looking for clipping, drift, illegible type or jittery shadows.

Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 37,
      title: "Pocket Racer",
      story: "A blue handheld racing game springs to life. A tiny car takes a bend as the camera turns over a repair bench.",
      seconds: 4,
      needsReference: false,
      image: "/animation-library/p037.webp",
      video: "/animation-library/v037.mp4",
      text: `Make “Pocket Racer” as a finished 16:9 animation of 4 seconds, all in one continuous shot. A blue handheld racing game springs to life. A tiny car takes a bend as the camera turns over a repair bench. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a royal-blue moulded handheld on a dark green gridded cutting mat, in warm light coming through window slats. Match the two recessed control wells, the yellow cross pad on the right and two buttons on the left, the paired vents, the thick clear screen showing a coastal race, and the white “TURBO” lettering on the top bezel. Put loose batteries at upper left, and fine pliers, an instruction sheet, a badge, a screwdriver and a lamp base around the edges. Use rounded seams, light plastic wear and a separate scene rendered onto the screen.

Use Blender Cycles where possible, starting with a quick preview pass. Lay out the foreground occluder, the subject, the practical lights and the far set at true depths. Build geometry for every surface the camera will uncover. Give everything believable scale, surface roughness and contact shadows. Light it from believable sources, keep to one unbroken camera path and control the plane of focus. Leave texture in the blacks and stop highlights from clipping.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–33 Open looking along a loose cylindrical battery as it rolls a little way and stops against the one next to it. Move over it in a clockwise arc toward the console. Pull focus past the mould seam to the nearer yellow button.

• Frames 17–57 Press that button down and let it spring back up. The display wakes up under the glass. Inside the display, a low chase camera races along a coastal road while a small red car rounds the bend. Road markings move faster near the bottom edge.

• Frames 36–77 Link a left press on the D-pad to the car reaching the apex. The outer camera leans the same way, only 3°, then recovers. A real window reflection moves across the cover glass on its own.

• Frames 61–99 Rise up to the full workbench view. The red car stays locked on the road, a glint catches the white TURBO print above the glass, and the screwdriver's metal edge stays in secondary focus.

• Frames 100–120 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

The car stays inside the screen and the lettering stays fixed to the case. Look for a doubled horizon or a moving mat grid. Optional tactile switch click at 26 and a short rising motor pitch. Put the final hold next to the reference and compare them. Step through frames 21, 41, 64 and 99 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 120 frames, the 4-second running time and the motionless ending.`,
    },
    {
      n: 38,
      title: "Terminal 04",
      story: "An empty office chair swivels out of the way to reveal a security camera feed. The monitor shows this exact same desk, waiting.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p038.webp",
      video: "/animation-library/v038.mp4",
      text: `Make “Terminal 04” as a finished 16:9 animation of 5 seconds, all in one continuous shot. An empty office chair swivels out of the way to reveal a security camera feed. The monitor shows this exact same desk, waiting. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a lonely workstation on teal carpet in the middle of a deep open-plan office. Place a cream CRT, a keyboard, two drives, a small dark cup, a drawer pedestal on the right and a cable on the left. A padded swivel chair on five casters fills the foreground. Repeat the square columns and wide strips of fluorescent light toward the upper right. The desk sits in the closest strip of light. The screen shows a monochrome security view of this very workstation. Drive it with a second camera, one level of recursion only.

Use Blender Cycles where possible, starting with a quick preview pass. Lay out the foreground occluder, the subject, the practical lights and the far set at true depths. Build geometry for every surface the camera will uncover. Give everything believable scale, surface roughness and contact shadows. Light it from believable sources, keep to one unbroken camera path and control the plane of focus. Leave texture in the blacks and stop highlights from clipping.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–46 Open just above the curved back of the chair, looking at a nearly dark screen. Track sideways as the chair rotates 17° on its own spindle, revealing the keyboard and the bottom of the screen. The wheels don't move. The cable stays slack.

• Frames 25–75 Push in close enough for a thin scan band to reveal the grey image of the desk. Delay that feed by six frames so the chair on screen is still turning just after the real one stops. The monitor inside the feed stays dark.

• Frames 52–102 Pull back diagonally down the aisle as the chair slowly turns back against friction. Let the pillars spread apart in perspective. Bring one bank of overhead lights up to working brightness behind the desk.

• Frames 86–128 Ease into the three-quarter view with the chair to the left of the CRT. Frame the corridor stretching away over the desk's right side, with a dark pillar along the right edge. The nested view must still be visible at the end.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Make sure the second camera can't see its own live texture, the chair doesn't pass through the desk and the scan lines survive the export. Optional relay click at 35 with a short fluorescent hum rising. Put the final hold next to the reference and compare them. Step through frames 29, 57, 89 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 39,
      title: "The Surveyor",
      story: "Gliding past a brass telescope reveals a tabletop explorer. Three tiny flags mark the route while the explorer lowers his binoculars.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p039.webp",
      video: "/animation-library/v039.mp4",
      text: `Make “The Surveyor” as a finished 16:9 animation of 5 seconds, all in one continuous shot. Gliding past a brass telescope reveals a tabletop explorer. Three tiny flags mark the route while the explorer lowers his binoculars. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a sunlit macro tabletop scene on dark wood. In the centre, place a khaki surveyor miniature on a thin brass base, standing on a creased contour map. He wears a brimmed hat and boots and holds binoculars. Plant three small teal pennants on needle-thin poles at different depths. A big polished brass spyglass lies diagonally in the near right foreground. Warm window bokeh in the background, and a long, sharp-edged shadow falling toward the lower left.

Use Blender Cycles where possible, starting with a quick preview pass. Lay out the foreground occluder, the subject, the practical lights and the far set at true depths. Build geometry for every surface the camera will uncover. Give everything believable scale, surface roughness and contact shadows. Light it from believable sources, keep to one unbroken camera path and control the plane of focus. Leave texture in the blacks and stop highlights from clipping.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–44 Open close on the black eyepiece end of the telescope. Track left along the raised brass rings. Drift through a stretched reflection and pull focus to the closest teal pennant. Parallax should move the lens barrel clear of the figure.

• Frames 17–74 Move toward the miniature in a low arc while the three flags swing upright on hinges at map level, starting with the tallest visible arc. Their fabric follows the poles with a short delay. A thin shadow crosses the route between them.

• Frames 42–101 Turn the miniature from facing sideways to facing the viewer. The binoculars hinge down from his eyes to his chest, elbows following. His feet stay on the base. If the model is rigid, rotate the whole plinth and keep the binoculars at chest height.

• Frames 78–128 The last pennant flutters once as the camera settles into a head-on macro with the telescope soft in the foreground. Hold on the face and the gold base. Keep the long contact shadow.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

The map doesn't move, all shadows point away from the same window, the binocular strap stays connected, and there are three flags. Optional brass scrape at 21 and pin tap at 58. Put the final hold next to the reference and compare them. Step through frames 21, 47, 81 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 40,
      title: "The Last Tape",
      story: "A record key clicks down and two spools start turning. A VU needle jumps as the camera rises above a desk covered in evidence.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p040.webp",
      video: "/animation-library/v040.mp4",
      text: `Make “The Last Tape” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A record key clicks down and two spools start turning. A VU needle jumps as the camera rises above a desk covered in evidence. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a black vintage cassette recorder lying diagonally across typed pages. Keep the six mechanical keys, the recessed tape window, the small red REC light and the amber needle meter. Dress the edges with a brown folder at lower left, a looped black cable, loose tapes at upper right, a tangle of tape ribbon and a worn photo at lower right. Light it with a warm desk lamp that falls off steeply, and add subtle wear on the edges. Leave the evidence print exactly as supplied.

Use Blender Cycles where possible, starting with a quick preview pass. Lay out the foreground occluder, the subject, the practical lights and the far set at true depths. Build geometry for every surface the camera will uncover. Give everything believable scale, surface roughness and contact shadows. Light it from believable sources, keep to one unbroken camera path and control the plane of focus. Leave texture in the blacks and stop highlights from clipping.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–45 Open at key level with a shallow depth of field. Track along the length of the bevelled keys. Push the record and play keys down together with one short linked travel. The keys stay locked down and the case shakes very slightly on contact.

• Frames 20–72 Bring up the red light and warm the meter from behind its scale. Move focus past the cassette cover. Turn both hubs in the feed direction, with tape speed equal and each spool's radius setting its angular speed.

• Frames 47–102 Follow the tape path toward the meter. The needle makes two clear jumps with a slower, damped return, as if someone just started speaking. The light stays steady. A loose loop of tape relaxes a few millimetres onto the paper.

• Frames 75–128 Crane up and rotate into the final overhead diagonal. Carry one soft reflection off the tape window onto the visible edge of the photo. Ease into a deliberate editorial freeze.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Check reel direction, that the ribbon is continuous, the needle pivot and the contact shadows. No floating keys and no blown-out red glow. Optional latch click at 24 and a short tape-transport whir. Put the final hold next to the reference and compare them. Step through frames 24, 52, 78 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
  ],
  "maps": [
    {
      n: 41,
      title: "Eastern Mediterranean",
      story: "Follow a yacht past Cyprus as the camera rises to reveal Syria traced in gold.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p041.webp",
      video: "/animation-library/v041.mp4",
      text: `Make Eastern Mediterranean, a four-second 3D documentary map animation in a single shot. The camera trails a miniature yacht over deep blue water, sweeps up past Cyprus and lands on Syria. A gold line runs around the border as the country lifts, a red locator pin drops, and then two flag panels and the words “NEW LEADERSHIP” appear over the terrain. Use the map I supply as the visual reference.

Production

First look for local Blender or a local Blender MCP. Start a new scene, don't touch existing projects and save under new filenames. Use Blender Cycles on the available GPU if you can. As a fallback, use a local WebGL renderer with mesh terrain, physical lights, shadows, depth of field and repeatable frame sampling. No paid APIs, AI video or cloud rendering. If I supply Atlas-Syria.blend, use the animated scene already in it. The matching AtlasFlight.wav starts on frame 1. If you build from scratch, treat the reference as art direction. Begin with geographic polygons for the eastern Mediterranean. Project longitude and latitude around 38.45° E, 35.05° N, using x = 0.82 × (longitude − 38.45), y = latitude − 35.05, with north pointing along positive Y. For another destination, re-centre and rescale. For any factual news map, use verified borders, terrain data and a dated source. This example uses exaggerated relief, an oversized boat and a symbolic pin. The caption is creative copy I've supplied. Art direction

• Render a miniature relief atlas from an oblique angle. Build strong topography along the mountains, a low river valley and a finely mottled ground surface. Use pine and moss greens, with olive and dry amber terrain further east. Add thin blue paths for the Euphrates and Tigris. Tie the country and its river to a single lift control. Add dark sidewalls and a continuous recessed base beneath the country.

• Syria starts flush with the surrounding terrain. Run a fine, warm brass line close to the ground. Send a second, brighter travelling tip around the top bevel. Keep the sidewall dark enough to read the height. Only bright edges get bloom. Use deep navy water, shallow turquoise shelves, short wind ripples, reflected sky and a thin ivory outline around Cyprus.

• Model a white motor yacht with a dark blue hull, two levels of windows, teak decking, guardrails, radar and antennas. Animate a foam wake that is turbulent and tapers off. The start of the wake stays attached to the stern. Sail the boat east-northeast, south of Cyprus, from (−6.36, −1.75) to (−4.75, −1.09) across the four seconds. Give it a subtle, natural roll.

• Use a glossy red 3D pin with a bevelled teardrop shape and a round hole lined in brass. Set “SYRIA” in widely spaced ivory capitals on the raised land. Centre two flag panels at the top, split by a fine diagonal cut. The left flag has red, white and black stripes with two green stars. The right flag has green, white and black stripes with three red stars. Underneath, put “NEW LEADERSHIP” in bold white sans serif between two short gold rules. This title stays fixed relative to the frame.

• Light it with a low, warm sun, a soft blue fill and a thin specular highlight on the pin. Use gentle vignetting and focus that falls off gradually. Check the contrast and make sure the boat stands out from the shore.

Motion at 30 fps

• Frames 1–15. Open behind and beside the yacht, with its foamy wake leading the eye toward Cyprus. Use a 35 mm lens, angled about 22° downward. Start the crane move straight away, banking around 5°. The yacht must stay readable.

• Frames 15–44. Speed up through a physical pullback and a smooth turn from northeast round to north. Cross the water toward the coast. Shift focus from the yacht to the rising country. The border trace starts at frame 27 and the lift at frame 31. Let the camera level off.

• Frames 44–65. The end of the border trace overlaps with the lift and the pin drop. The country reaches a peak of 0.354 units on frame 55, then settles at 0.318. Turn the pin toward the camera and land its tip on frame 54. Use two hairline ripples spreading out, a small bounce and a second touch on frame 64. The name is readable when the pin lands.

• Frames 55–78. Bring in the flags and heading together as the pin settles. Don't cover the pin. The headline reaches full size with an overshoot of only 3 percent.

• Frames 78–120. Keep a slow arc going with a slight forward drift. The country stays at roughly 37 percent of the frame width. Settle at about a 37 mm lens, a 44° downward angle and 9° off north. The yacht keeps moving in the lower left. Use a 144° shutter.

Sound and sign-off

Use a quiet stereo water wash panning left, a broad rush of air during the climb, a rising shimmer following the border, and one short low impact with a metallic tick at frame 54. No narration and no music. Before the full render, show me frame 95 and a motion test. After approval, deliver 120 frames at native 3840 × 2160 and 30 fps, a silent H.264 MP4, a MOV with sound, a 48 kHz stereo WAV, a PNG and the editable scene. Check the first frame, the coast crossing, the country lift, the title and the final pose. Confirm frame continuity and audio sync.`,
    },
    {
      n: 42,
      title: "Iceland After Dark",
      story: "A cyan line works its way around Iceland's fjords while a drifting patch of moonlight reveals the ice caps.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p042.webp",
      video: "/animation-library/v042.mp4",
      text: `Make “Iceland After Dark” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A cyan line works its way around Iceland's fjords while a drifting patch of moonlight reveals the ice caps. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a night-time relief map of Iceland centred in a near-black navy ocean. Very dark, rough volcanic land, pale mint glacier caps that are highest in the southeast, a single thin cyan coastline and subtle ridges on the seabed. The Westfjords stay sharply indented. Keep the land displacement, coastline spline, ice material mask and ocean plane separate. No labels anywhere in the frame.

Align every element to a single map coordinate system. Work with a true camera, and keep relief, routes, surface detail and labels separately editable. Re-project the attached graphics from their geographic anchor points on every frame. Keep the topology intact. Handle this as an illustration; before presenting any real-world geography as accurate, check it against the map data I provide. Don't make up borders or labels.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–43 Open low along the dark northwest inlets, looking across the ridges. A thin glowing edge moves through the fjords just ahead of the lens. Follow the tip on a smooth offset path so the camera doesn't have to dart in and out of every inlet.

• Frames 19–85 Start a second, dimmer front from the same point, heading the other way. Rise while the two traces advance by distance along the coastline. Slow the nearer one briefly around the eastern inlets. They leave a steady hairline behind them.

• Frames 42–107 Rake a cold light across the central plateau toward the big ice cap in the southeast. Only the snow picks up the brighter fill. Draw attention away from the moving outline as the two tips meet along the south coast.

• Frames 76–128 Complete a shallow bank toward north-up and ease to overhead. Spread a single faint ripple across the water from where the tips meet, fading it out before the frame locks. Keep a full margin of ocean around the island.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Check the fjord detail and how well coast and land line up, at both low and overhead angles. The interior stays dark and the ice highlights keep their texture. Optional glassy closing sound at 84. Put the final hold next to the reference and compare them. Step through frames 23, 47, 79 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 43,
      title: "Signal Acquired",
      story: "A surveillance camera sweeps across a harbour pier. Six amber brackets close in around a rooftop and confirm the signal.",
      seconds: 4,
      needsReference: false,
      image: "/animation-library/p043.webp",
      video: "/animation-library/v043.mp4",
      text: `Make “Signal Acquired” as a finished 16:9 animation of 4 seconds, all in one continuous shot. A surveillance camera sweeps across a harbour pier. Six amber brackets close in around a rooftop and confirm the signal. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Present the overhead view of a warehouse pier, bridge and white storage tanks as a fictional control-room screen. Desaturate the block textures to a deep petrol tone, keep the soft UI strips around the edges and the angled screen, and raise only a handful of roof planes for parallax. In the centre, put a thin amber hexagon around the target with a black tab on its left. Set “SIGNAL” in amber over “ACQUIRED”, and “CAM 04” in pale grey. No new places or identifiers.

Align every element to a single map coordinate system. Work with a true camera, and keep relief, routes, surface detail and labels separately editable. Re-project the attached graphics from their geographic anchor points on every frame. Keep the topology intact. Handle this as an illustration; before presenting any real-world geography as accurate, check it against the map data I provide. Don't make up borders or labels.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–35 Open tight over the bridge. Sweep diagonally across the water toward the warehouse roofs while the out-of-focus edge of the physical monitor drifts faster. Make a measured focus pull onto one roof edge just ahead of centre.

• Frames 15–54 Pull back slightly as two opposing sets of amber segments glide in from opposite edges. Rotate each one 30° and close them into a hexagon around the target. The camera drifts 2% of the width past centre, then re-centres.

• Frames 37–79 On every frame, project the target's real world position into the HUD. Tighten the hexagon in two stages with a single 3% rebound. A short scan crosses the roof, only inside the shape. The black tab slides out to the left underneath it.

• Frames 61–99 Reveal SIGNAL as the lock closes, then ACQUIRED below it. CAM 04 stays put at the top right. Ease into the original angled crop, with a sharp centre and subtle blur at the edges.

• Frames 100–120 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Scrub through the final camera correction. The hexagon must stay centred on a single roof, and the HUD must not drift. Optional low lock tones on frames 53 and 61. Put the final hold next to the reference and compare them. Step through frames 19, 42, 64 and 99 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over. First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 120 frames, the 4-second running time and the motionless ending.`,
    },
    {
      n: 44,
      title: "Australia",
      story: "A field of lights rises to form the shape of Australia. One pulse travels across the dots and brings up the country label.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p044.webp",
      video: "/animation-library/v044.mp4",
      text: `Make “Australia” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A field of lights rises to form the shape of Australia. One pulse travels across the dots and brings up the country label. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build an angled, navy-blue digital atlas. Keep the coastline and the faint landforms around it. Fill Australia, and a separate Tasmania, with a dense grid of pale magenta points, trace a hot pink outline and add a bright node inside, linked by a thin angled leader line to “AUSTRALIA”.

The ocean grid stays blue and dim. Instance the points from a clipped lattice and calculate a single signed-distance field from the outline.

Align every element to a single map coordinate system. Work with a true camera, and keep relief, routes, surface detail and labels separately editable. Re-project the attached graphics from their geographic anchor points on every frame. Keep the topology intact. Handle this as an illustration; before presenting any real-world geography as accurate, check it against the map data I provide. Don't make up borders or labels.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–44 Come in over the ocean grid from the southeast, with the nearest nodes out of focus. Pass over Tasmania's first points as the lens tilts up to show the mainland behind. Two rows briefly catch the key light.

• Frames 16–81 Send a single radial wave out from the interior node. Inside its narrow moving band, raise each lattice point and then set it back on the same plane. Brightness locks to normal behind the wave. The gap to Tasmania must never fill in with land.

• Frames 45–99 When the wave reaches the outline, light the rim along two paths going in opposite directions. Swing the lens 9° toward the north coast while rising. Snap into precise geographic alignment at the cape and complete the island outline separately.

• Frames 71–127 Draw the leader out from the fixed node, bend its elbow, then slide the name out from behind the horizontal line. Pulse the end dot once. Attach the label to its projection as the camera eases into the reference angle.

• Frames 128–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Check the southern island, the empty strait and the label alignment. Filter the point field so it doesn't produce moiré in motion. Optional soft electronic sweep reaching the coast at 70. Put the final hold next to the reference and compare them. Step through frames 20, 50, 74 and 127 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 45,
      title: "The Night Route",
      story: "A navigation arrow rounds the first bend while a quicker amber trace scouts the streets ahead and drops the pin.",
      seconds: 4,
      needsReference: false,
      image: "/animation-library/p045.webp",
      video: "/animation-library/v045.mp4",
      text: `Make “The Night Route” as a finished 16:9 animation of 4 seconds, all in one continuous shot. A navigation arrow rounds the first bend while a quicker amber trace scouts the streets ahead and drops the pin. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Recreate the quiet graphite street grid and wide dark waterways, with an amber route zigzagging from lower left to upper right. A white triangle traveller sits about a quarter of the way along, and a hollow white destination pin at the end. Keep the “TIME 12 min” and “DISTANCE 4.8 km” readouts on the left, and the small map, search and settings icons low in the centre. Use one continuous route spline snapped to the streets in the source. This is a sample journey.

Align every element to a single map coordinate system. Work with a true camera, and keep relief, routes, surface detail and labels separately editable. Re-project the attached graphics from their geographic anchor points on every frame. Keep the topology intact. Handle this as an illustration; before presenting any real-world geography as accurate, check it against the map data I provide. Don't make up borders or labels.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–33 Open close to the starting point. Follow a white arrow through the first two turns from a shallow tilt. Turn it on short arcs into each new street direction and shift where the camera is looking ahead toward the next junction.

• Frames 13–71 Split a faster amber route preview off from the arrow. Race it through the bends in the middle, drawing the route to the destination. The arrow slows and stops on its reference segment while the camera carries on with the preview.

• Frames 40–83 Ease out in one rising sweep until both ends are in frame. Seat the tip of the pin exactly in the last turn. On contact, squash the hollow ring vertically and let it recover once, with a single soft pool of gold underneath.

• Frames 61–99 Bring the readouts in from the left and raise the three controls up from the bottom of the frame together. Shrink the moving light down to a thin, steady line with no tail trailing past the pin.

• Frames 100–120 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Check where the pin sits and the angle of the triangle against the route. They show different points in the journey. The label info stays the same and the route never crosses the river. Optional soft arrival sound at 72. Put the final hold next to the reference and compare them. Step through frames 17, 45, 64 and 99 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 120 frames, the 4-second running time and the motionless ending.`,
    },
    {
      n: 46,
      title: "Island Hop",
      story: "A small plane banks over a chain of islands. A white itinerary line links four stops to a tiny lodge beneath a palm tree.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p046.webp",
      video: "/animation-library/v046.mp4",
      text: `Make “Island Hop” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A small plane banks over a chain of islands. A white itinerary line links four stops to a tiny lodge beneath a palm tree. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Create a charcoal travel board for the Hawaiian island chain. Draw slim pale-green island outlines over a fine square grid with subtle diamond-shaped junctions. At the lower right, put a white airplane inside an ivory origin ring close to the big island. At the upper left, put a tiny dimensional lodge and palm tree inside a second ring. Connect the two markers with the ivory curve from the source and four small pale waypoints. The symbols are illustrative itinerary markers. Align every element to a single map coordinate system. Work with a true camera, and keep relief, routes, surface detail and labels separately editable. Re-project the attached graphics from their geographic anchor points on every frame. Keep the topology intact. Handle this as an illustration; before presenting any real-world geography as accurate, check it against the map data I provide. Don't make up borders or labels.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–42 Open at wing height with the plane on its marker. Rise and arc around its nose as it lifts a little on the spot. It banks toward the upper left, casting a moving contact shadow, then settles back in its ring as a small travelling light takes over.

• Frames 18–89 That light leads along the exact curve toward the lodge. A white line traces out behind it. At each of the four waypoints, press the small disc into the board and let it pop back once. Ease through the changes in curvature without moving the endpoints.

• Frames 55–104 Widen out over the island outlines while the far ring draws itself around the lodge site. The wooden walls rise up from their footprint. Slide both slopes of the roof together along the ridge while a little palm unfurls above.

• Frames 78–128 The roof sets down, with one frond catching up afterward. Light the front of the lodge with a warm sweep from above and settle at the original diagonal angle. Both destination and origin stay readable.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Make sure the plane stays with the lower-right ring and all four route dots sit exactly on the curve. Optional rising taps on the four contacts. Put the final hold next to the reference and compare them. Step through frames 22, 60, 81 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over. First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 47,
      title: "New Zealand",
      story: "A low camera skims over violet mountain ridges. As it climbs, the two islands of Aotearoa throw separate shadows onto white.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p047.webp",
      video: "/animation-library/v047.mp4",
      text: `Make “New Zealand” as a finished 16:9 animation of 5 seconds, all in one continuous shot. A low camera skims over violet mountain ridges. As it climbs, the two islands of Aotearoa throw separate shadows onto white. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Design a gallery-white plinth with a deep indigo relief of New Zealand placed to the right. Keep the upper left wide open for a thin black “NEW ZEALAND” above a smaller “AOTEAROA”. Keep the two main islands apart, the southern island smaller, and the northeast diagonal from the source. Use sculpted mountain ends, a subtle navy bevel and soft lavender-grey shadows falling down and to the right.

Align every element to a single map coordinate system. Work with a true camera, and keep relief, routes, surface detail and labels separately editable. Re-project the attached graphics from their geographic anchor points on every frame. Keep the topology intact. Handle this as an illustration; before presenting any real-world geography as accurate, check it against the map data I provide. Don't make up borders or labels.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–45 Look along the high ridge of the South Island from an almost parallel angle. Fly northeast on a low track while a strip of cool side light picks out the peaks. The near clip plane must never cut into the terrain.

• Frames 19–78 As the lens nears the strait, raise both island meshes out of shallow recesses with a rolling delay from south to north. Let the shadows lengthen to match. Coastlines stay locked horizontally, and the strait passes beneath the camera.

• Frames 53–103 Climb quickly into a three-quarter overview, curving left so both islands sit on the right. Reveal the first word of the heading as the nearest ridge clears the title area. Gently open up the letter spacing to its final value.

• Frames 80–127 Let the land settle at its final plinth height. AOTEAROA slides onto its baseline beneath the settled heading. Bring the fill down slightly to keep the finest folds in the violet rock.

• Frames 128–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

At the highest camera point, check the water gaps and offshore pieces. Keep the thin type; no noisy shadows or blown-out whites. Optional low stone-lift sound at 42. Put the final hold next to the reference and compare them. Step through frames 23, 58, 83 and 127 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
    {
      n: 48,
      title: "North Atlantic",
      story: "A low-pressure centre draws the eye across the North Atlantic. Short wind trails curve into the nested contours as the chart opens out.",
      seconds: 6,
      needsReference: false,
      image: "/animation-library/p048.webp",
      video: "/animation-library/v048.mp4",
      text: `Make “North Atlantic” as a finished 16:9 animation of 6 seconds, all in one continuous shot. A low-pressure centre draws the eye across the North Atlantic. Short wind trails curve into the nested contours as the chart opens out. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Recreate the monochrome North Atlantic weather chart. Charcoal ocean, pale Greenland at upper left, Iceland above centre and the eastern landmass along the right edge. Match the fine white pressure lines winding around a white central disc with a black “L”, the very thin, widely spaced “NORTH ATLANTIC” below, tiny island labels, sparse light tracers and a see-through fringe of cloud. This is an illustrative weather graphic, not a live forecast.

Align every element to a single map coordinate system. Work with a true camera, and keep relief, routes, surface detail and labels separately editable. Re-project the attached graphics from their geographic anchor points on every frame. Keep the topology intact. Handle this as an illustration; before presenting any real-world geography as accurate, check it against the map data I provide. Don't make up borders or labels.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–55 Open close to the southern tip of Greenland. Slide diagonally southeast, with a shallow cloud layer moving faster than the map beneath it. The first broad contours show through gaps in the cloud. The coastline behind them stays steady.

• Frames 21–99 Increasingly tight pressure lines draw themselves around the same centre, following their real shapes. A scattering of short tracers moves counterclockwise along the curves, drifting slightly inward. They speed up visibly toward the centre and their tails taper.

• Frames 61–127 Arc 6° toward the low, then rise into a north-up overview. Shrink a single ring of light into the central white marker as the “L” appears. The closest group of tracers passes behind the disc.

• Frames 100–157 Bring the widely spaced ocean name up through a thin mask at the bottom. Ease the cloud edge away from Iceland and let the remaining tracers shrink back to the points in the source. Let the camera settle without rotating the weather chart.

• Frames 158–180 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Make sure the pressure lines never cross and are still visible after encoding. Keep the low clear of the name. Optional filtered wind tightening at frame 90. Put the final hold next to the reference and compare them. Step through frames 25, 66, 103 and 157 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 180 frames, the 6-second running time and the motionless ending.`,
    },
    {
      n: 49,
      title: "Paris In Relief",
      story: "A paper map unfolds into a miniature Paris. Bridges join over the river as the camera flies between the tower's legs.",
      seconds: 6,
      needsReference: false,
      image: "/animation-library/p049.webp",
      video: "/animation-library/v049.mp4",
      text: `Make “Paris In Relief” as a finished 16:9 animation of 6 seconds, all in one continuous shot. A paper map unfolds into a miniature Paris. Bridges join over the river as the camera flies between the tower's legs. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a travel-book diorama rising from a pale green map centred on France. Match the raised square of Paris from the source, with its blue river, stone quays, arched bridges, tree-lined avenues, cream apartment blocks with mansard roofs and a detailed iron Eiffel Tower. Keep the surrounding map text “FRANCE”, “ENGLISH CHANNEL” and “BELGIUM”. The city is an enlarged inset with a soft contact shadow along its edge.

Align every element to a single map coordinate system. Work with a true camera, and keep relief, routes, surface detail and labels separately editable. Re-project the attached graphics from their geographic anchor points on every frame. Keep the topology intact. Handle this as an illustration; before presenting any real-world geography as accurate, check it against the map data I provide. Don't make up borders or labels.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–51 Open just above the printed edge of the map. A blue channel deepens as the miniature base lifts a few millimetres. Move forward over a sliding quay edge. Sections of embankment lock together along the river.

• Frames 21–91 Raise the nearby buildings block by block, rooftops already in place. Bring two halves of a bridge in along their shared arches and seat the keystones before a tiny boat slips underneath. The tree crowns follow the blocks a few frames behind. The tower is already built.

• Frames 59–122 Fly a clear path between two of the iron legs, aiming through the open lower arch. Tilt up as the nearest lattice wipes across one edge of the frame. Pull away in a climbing curve over the next street, keeping the tower in view on the inside of the turn.

• Frames 102–158 Settle at a raised three-quarter angle. Catch the boat leaving with its short wake as the map labels around the edge return. Afternoon light skims across the roofs and the landmark ends up fully in frame.

• Frames 159–180 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Check the camera's clearance through the tower with a path preview. If it's too tight, skim past beside the nearest leg instead. Check every bridge span and that the water is continuous. Optional interlocking stone sounds at 72. Put the final hold next to the reference and compare them. Step through frames 25, 64, 105 and 158 looking for clipping, drift, illegible type or jittery shadows.

Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 180 frames, the 6-second running time and the motionless ending.`,
    },
    {
      n: 50,
      title: "The Italian Peninsula",
      story: "Italy rises in brushed gold out of a dark atlas. A low raking light travels from the Alps down to Sicily as the camera climbs.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p050.webp",
      video: "/animation-library/v050.mp4",
      text: `Make “The Italian Peninsula” as a finished 16:9 animation of 5 seconds, all in one continuous shot. Italy rises in brushed gold out of a dark atlas. A low raking light travels from the Alps down to Sicily as the camera climbs. Hand over a working, locally rendered animation along with the editable project files.

Setup

Look for a local Blender install or a connected local Blender MCP. Start a new scene, leave anything I have open untouched and save under new filenames. If you have neither, build the same scene locally in WebGL or a native renderer, with separate layers, genuine depth where it matters and repeatable, frame-accurate stepping. If it can't run in this environment, send me the runnable source with short instructions for launching it. Don't use AI video generation, paid services or cloud renders.

Start with the final held frame

If I attach an image, study it before you build anything. Copy its layout, materials, typography and colours. Where I've edited the reference, my edits take priority over the defaults that follow. Fit the animated elements to those edits without changing the timing. If nothing is attached, follow the art direction here, and only ask me for a missing hero asset if you truly can't proceed without it.

Build a bronze-black atlas with a raised gold Italian peninsula, Sicily, Sardinia and the separate offshore shapes around them. Use surface finish to set neighbouring countries apart. Keep the ridged Alps and Apennines, the sharp bevels, the recessed seas and the subtle engraved borders. Set “FRANCE” on the left, “AUSTRIA” up high and “ADRIATIC SEA” running parallel to the water, in a restrained, spaced serif. Warm key light high on the right, soft negative fill near the camera.

Align every element to a single map coordinate system. Work with a true camera, and keep relief, routes, surface detail and labels separately editable. Re-project the attached graphics from their geographic anchor points on every frame. Keep the topology intact. Handle this as an illustration; before presenting any real-world geography as accurate, check it against the map data I provide. Don't make up borders or labels.

Animation at 30 fps

The frame ranges below are absolute and overlap one another. Open mid-movement. Give every move a weighted acceleration and flow through each camera target without pausing in between. Add spring only to the details named. Text and straight edges must not wobble. Stage the action in real depth rather than scaling up a flat screenshot.

• Frames 1–43 Open almost level with the northern relief. Move southeast as a narrow softbox stripe catches the Alps. Let the terrain height break up the highlight naturally. The base map stays still.

• Frames 16–83 Raise the whole peninsula straight up out of its dark cutout, like a precision die. Drift along the ridge toward the toe as the sidewalls appear. Use one short mechanical ease into the stop, without the land bending.

• Frames 48–103 Follow the specular edge around the toe. Sicily and Sardinia rise from their own aligned sockets one after the other, travelling less far, each with its own occlusion shadow. The small islands rise together with the nearest larger group.

• Frames 76–128 Climb and turn back to the warm oblique view of the source. A broad light passes across the engraved labels and leaves the Adriatic before the hold. Keep coastline texture even in the brightest metal.

• Frames 129–150 Freeze on the reference composition exactly, camera and every visible element included, so there is a clean point to cut.

Quality control

Check the strait, that the offshore outlines are distinct, and the thin coastal gaps in the relief. No merged islands, made-up flags or melted-metal distortion. Optional muted metal seating sounds at frames 77 and 94. Put the final hold next to the reference and compare them. Step through frames 20, 53, 79 and 128 looking for clipping, drift, illegible type or jittery shadows. Watch the whole shot at normal playback speed. Resolve any issues before you hand it over.

First send me the end frame as a still, plus a light 1280 × 720 preview of the motion. Don't start the full render until I approve, unless I've already asked for the final version. After that, export a clean, silent 3840 × 2160 H.264 MP4 at 30 fps, together with the editable scene, its assets packed or linked through relative paths. If I asked for audio, deliver it on its own as a 48 kHz stereo WAV. Leave out music and voice. Open the exported files again and confirm all 150 frames, the 5-second running time and the motionless ending.`,
    },
  ],
  "2d-storytelling": [
    {
      n: 51,
      title: "Signal in the Rain",
      story: "A neon projection blinks and brings her finger down. A pulse of light crosses the rain toward a solitary figure.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p051.webp",
      video: "/animation-library/v051.mp4",
      text: `Turn my uploaded neon illustration into a four-second 2D scene in a single shot, titled “Signal in the Rain”. The huge projected woman notices the small man standing on the wet walkway. She blinks, lowers her index finger and sends a short pulse of light through the rain. He doesn't move. Keep the gap between them. No cars, no dialogue and no captions.

The supplied image is the actual source artwork. If it's missing, ask me to attach it. Keep faces, anatomy, clothing, colour palette, outlines and the printed halftone texture consistent. This is a local multiplane 2D animation. Build editable, timed layers in native code, using Core Graphics on a Mac or an equally high-quality vector and bitmap compositor. Final encoding can be done in Blender's video sequencer. No AI video, outside paid services or regenerating the frame. Leave my original files untouched. Study the full-resolution artwork before drawing any masks. For this pilot, the reference is 5504 × 3072. Fit every path and pivot to the real drawing. In the matching artwork, measured from the top left, the near eye is at about (2100, 900), the two index-finger pivots are at (2944, 1924) and (3192, 1914), and the tip is near (3476, 1914). If I supply the native project, use it. For any other artwork, re-trace the matching shapes. Check every moving edge at full resolution.

Build the depth before animating the gesture

• Trace the woman, the front strand of hair, her forearm and hand, the man, the walkway, the overhead trusses, the front gantry and the railings as separate pieces. The face stays rigid; use the wrist and the roots of the hair as registration points. Extend the city behind every edge that gets uncovered, matching the shapes, colours, grain and windows. Get rid of any duplicate silhouettes.

• Use a single camera for every layer. The woman sits at the reference distance of 1.0. Put the sky at 3.9, the three groups of towers at 2.67, 1.89 and 1.34, the rear supports at 1.44 and 1.14, the hair at 0.943, her hand at 0.826 and the front gantry at 0.817. Sideways movement scales with the inverse of distance. As the camera pulls back, the fingertip passes across the towers, the far skyline drifts slowly and the nearby railing sweeps past fastest. Check the perspective at the start, at the widest point and at the end.

• Project the railing posts along a line that recedes into depth and join the top beam between its moving supports. The neon stays fixed to its beam. Foreground elements cover the skyline naturally. Look for holes behind the posts, sliding feet, doubled outlines and hair coming loose.

Camera and timing at 30 fps

• Open mid-movement, with both her eye and his face in view. Frame roughly 68 percent of the artwork's width, centred near (2980, 1595), with a roll of about 2.5 degrees counterclockwise. Ease out to a wide shot that shows the wet walkway. His shoes stay planted on the wet deck. Keep this camera path through the whole depth pass. Level the frame as it widens.

• At frames 19 and 23, the pink overhead light dips for a moment. Use local light spill, never flashes across the whole frame.

• Frames 30–41. Animate a single coordinated blink. By frame 34, the near upper eyelash has closed along the natural curve of the eye. The far lashes follow with a smaller movement. Hold for a moment, then open smoothly. Keep the brow, the dots on the cheek and the shape of the eye. The catchlight comes back.

• Frames 38–72. As the camera eases out wide, lower the pointing finger from a slightly raised starting pose. Rotate it around two joints, with smooth weighting on each transition and the fingertip following a fraction behind. The thumb, palm and other fingers stay fixed relative to the forearm. Uncover the extended skyline behind the moving finger. Keep the print on the skin and the rim light. Check for seams through the whole move.

• Frame 70. At the lowest point of the gesture, a small, hot pink-white glint flares at the fingertip with a thin horizontal reflection. The pink neon responds, and light catches his coat and the wet ground. The finger bounces back slightly and settles. The gap between the two figures stays visible.

• Up to frame 120, ease back in toward her eye line and fingertip. End with a quiet hold on the characters while the camera and the weather keep moving.

Render fine diagonal rain at three depths. Speed, brightness and streak length change with distance. Animate faint ripples in the puddles, distant pinpoint lights and a few soft bands of projected light moving across the hair. Keep the darker empty space around the man. Add an original stereo mix of rain, a faint distant electrical hum, two short relay clicks and a restrained resonant tone timed to the glint. Leave room for a voice-over. For review, deliver a 1920 × 1080 motion test with sound and a 3840 × 2160 still at the light cue. Once approved, render straight from the source at 3840 × 2160, 30 fps, 120 frames. Export a MOV with 48 kHz stereo audio, a silent H.264 MP4, a separate WAV and the editable project files. Open the results again, check that the timing is continuous, and examine the eye, finger, skyline and bridge edges at the tightest framing.`,
    },
    {
      n: 52,
      title: "The Star Chart",
      story: "A moon in motion slides behind the portrait and catches the brass rim as it comes out.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p052.webp",
      video: "/animation-library/v052.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Retain the painted textures. Split the image into depth layers and fill in the edges hidden behind them.

Put the chalkboard, orbit, walnut plaque, brass oval and portrait on separate pieces. Open close on the moon at lower left. Truck right and ease back as it travels along the chalk ellipse behind the solid frame. The far moons drift more slowly. As the moon comes out at the top, run one warm reflection along the bevel and pull focus to Eliza's eyes. The nameplate's two lines settle on that light cue. Her portrait stays still, the orbit stays unbroken and the handwritten notes stay fixed to the board.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 53,
      title: "Greywater",
      story: "At 5 AM, Rudolph Messenger walks across a rain-soaked ferry landing toward a glowing phone booth. An operator tells the story line by line.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p053.webp",
      video: "/animation-library/v053.mp4",
      text: `Make “Greywater” in a new local Blender scene. One unbroken 4-second shot, 16:9, 30 fps. The last frame matches my attached still. Work on a 640 × 360 pixel-art grid with nearest-neighbour sampling. Keep the rain-darkened blues, the red FERRY neon and the cold light of the PHONE booth.

Split the mountains, fog, ferry building, booth, wet pavement and foreground cables into depth layers. Fill in the scenery that is hidden. From frame 1, track gently right with Rudolph, with the nearby poles sliding past faster than the hills. Ease to a stop as he reaches the booth.

Frames 1–94. Walk him from under the ferry sign to the phone. Animate a side-view sprite walk cycle with heels that plant, a swinging coat hem and a reflection broken up by raindrops. Make his last step shorter. Blue light catches the brim of his hat as he lifts the receiver to his ear. Fine rain and mist move independently of each other.

Lock the operator panel to the screen. “In 1968,” is visible from the start. Type out the rest over the first two seconds in crisp pixel lettering, matching both lines exactly: In 1968, Rudolph Messenger walked up to that phone booth at 5 AM.

Make “5 AM.” amber. The operator blinks once, her tiny waveform pulses with the letters, and then the small down arrow appears. The final 12 frames must be easy to read. Check for sliding feet, shimmering edges and spelling mistakes. Before the 4K master, send a silent 720p preview and a packed .blend. If Blender isn't available, give me local source code I can run. No AI-generated video.`,
    },
    {
      n: 54,
      title: "The Last Cinema",
      story: "A gust of wind parts the grass just as the ORBIT CINEMA sign powers up.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p054.webp",
      video: "/animation-library/v054.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Retain the painted textures. Split the image into depth layers and fill in the edges hidden behind them.

Open just below the tips of the grass. A moving gust bends three staggered rows of blades from left to right. Rise through the gap and glide toward the nearest corner of the building as focus shifts to the sign. Rebuild the three bars and ORBIT CINEMA as separate amber tubes. The bars light up in quick succession, then the wordmark catches with one short voltage dip. Warm light spills across the ribbed siding. Slow the camera to a stop while the closest grass springs back and the distant clouds hardly move.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 55,
      title: "The First Flight",
      story: "We skim along the hangar wall and rise over the roofline to reveal the chapter title.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p055.webp",
      video: "/animation-library/v055.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Retain the painted textures. Split the image into depth layers and fill in the edges hidden behind them.

Model shallow corrugations, mounted cream letters and the lamps on the roof. Open skimming the face of the first A, moving fast up the wall. Arc out to reveal AERON, with real shadows sliding across the ribs. Time the thin shadow of an aircraft to race across the wall as the camera clears the roof. Use that shadow edge to reveal THE FIRST FLIGHT from below the roofline. The orange chapter strip snaps sideways briefly, with a tiny recoil. End square to the sign, with the sun just touching its right edge.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 56,
      title: "The Last Broadcast",
      story: "The clock ticks forward and a warm signal travels from the dial to the listener.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p056.webp",
      video: "/animation-library/v056.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Retain the painted textures. Split the image into depth layers and fill in the edges hidden behind them.

Open with the glowing radio dial in focus and the listener's shoulder soft. Slide from the dial into the central aisle of the composition, letting the metal microphone pass close across the lens. Move a fine tuning needle past its mark and ease it back. When it locks, brighten the dial and run the reflection across the rim of the headphones. The listener leans in by a few millimetres as the clock hand ticks forward one notch. Pull focus to the headphones and settle beneath the circle of light. Desk and background stay calm.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 57,
      title: "Four Tickets",
      story: "Four paper tickets feed into the ring and a silver token lands on the beat.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p057.webp",
      video: "/animation-library/v057.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Retain the painted textures. Split the image into depth layers and fill in the edges hidden behind them.

Build four punched paper tickets, a printed red disc and a bevelled silver token with a recessed crescent. Open overhead as the disc winds back a little and turns a quarter turn. Feed the tickets in along its radius four frames apart, overlap their braking and let the perforated ends flex once. As the final ticket engages, spin the token down from edge-on to flat, with a brief wobble on contact. Follow it in with a small move along the axis. Draw the two chalk arrows along their curves, revealing the exact exchange labels as they arrive.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 58,
      title: "Chasing Light",
      story: "A baby elephant reaches up toward a boy, and their huge shadows almost touch.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p058.webp",
      video: "/animation-library/v058.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Retain the painted textures. Split the image into depth layers and fill in the edges hidden behind them.

Put the projector, boy, calf and wall on separate pieces. Build matching shadow silhouettes driven by the same joint controls as the figures in front. Track gently right through the blue beam as the boy shifts his weight onto his planted hand and lowers his head. The calf raises its trunk in a delayed curl that travels from base to tip. The enlarged shadows almost meet before the real silhouettes do. Add a small follow-through in one ear and a puff of dust inside the cone of light. Come to rest on the tiny blue gap between them. Pin both pairs of feet and the boy's fingers. Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 59,
      title: "A Wall of Ice",
      story: "A focus pull across an old room brings the ice photo into sharp detail.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p059.webp",
      video: "/animation-library/v059.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Retain the painted textures. Split the image into depth layers and fill in the edges hidden behind them.

Build the plaster wall, three shallow wooden frames and the reflections on their glass. Put the dried flowers, coat and finely matted braid on separate pieces. Open just behind the flowers, then slide right and a little forward over her shoulder. Pull focus from the ship to the ice photo at lower right as her head tilts a few degrees toward it.

The braid settles against the collar a beat later. A cool window reflection slides off the glass to reveal the glacier. All three prints stay still, and the fine flyaway hairs stay without any cutout halo. Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 60,
      title: "Catch Vera",
      story: "A racing headline brakes behind Vera as her helmet catches the last of the light.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p060.webp",
      video: "/animation-library/v060.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Retain the painted textures. Split the image into depth layers and fill in the edges hidden behind them.

Put the pit lane, tyre stacks, rider, helmet and text on separate pieces. Open tight on the orange helmet. Track quickly left and outward along the garage perspective, with the foreground tyres passing the lens faster than the far bays. Sweep CATCH VERA in from the left behind her head, tighten its letter spacing slightly as it brakes, then settle at the reference spacing. Lock the smaller NOBODY COULD strip in on the rebound. End with a single glint rolling off the helmet. Keep the orange duotone edges, and the rider's hands stay firmly on the helmet.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
  ],
  "premium-saas": [
    {
      n: 61,
      title: "Zenith",
      story: "Tiles flip over in a wave. A cursor tries two options, then clicks the Z and sends it through a full turn.",
      seconds: 3.5,
      needsReference: true,
      image: "/animation-library/p061.webp",
      video: "/animation-library/v061.mp4",
      text: `PREMIUM SAAS / ZENITH Hover, click and flip 360°

Make a single continuous 3.5-second 3D product shot, 16:9 at 30 fps, frames 1–105. A wave of flipping tiles turns into an interactive launcher. The hand tries two options before choosing Z. The click sends the Z through one full end-over-end flip and releases a bright amber pulse. The final pose matches the attached Zenith reference.

WORK LOCALLY

Look for local Blender or an available Blender MCP connection. Start a new scene and leave any open work untouched. If the Zenith project is attached, work on a copy of that scene and its animation. If not, build editable geometry and keyframes following the directions below. If Blender can't run here, provide a standalone Blender Python script and explain how to run it. No generative video and no paid rendering. The reference is for art direction only. Every bit of geometry, light and motion must be rendered from the scene.

DESIGN THE HERO FRAME

Frame 86 matches the reference. The middle keycap hovers above a grid of near-black tiles with soft bevels. Fit five columns and three rows, with the outer tiles cropped. Leave thin channels between the tiles, roughly 1.3 percent of the frame width. Graduated amber light glows up through the channels. Put the two brightest pools just behind the keycap's upper-left and lower-right corners, fading into deep espresso toward the frame edges. Use subtle soft rays and warm reflections on the bevelled rims.

Make a slightly warm ivory keycap about a fifth of the frame width, with rounded corners, a copper-tinted side wall and a capital Z that is truly recessed. The recess has a rounded lip, vertical walls and a satin taupe floor. Use a clean, geometric Z with heavy horizontal strokes. Keep broad flat areas between the bevels. Check for shading seams before you animate.

Build a solid, hand-shaped interface pointer with a long raised index finger, three rounded curled fingers, a thumb and a short cuff. Give it a pearl enamel front and back, a thin metallic trim and a dark titanium core. The fingertips stay distinct while it spins. In the end, the fingertip sits visually over the upper-right edge of the widget and doesn't cover the letter. The hand is about 14 percent of the frame across. Light with a large softbox above left, a strip light, a softer fill on the right and a warm bounce from behind.

Only once the icons recede, fade in small, light monospaced labels along the top. Put “Project:” above “ZENITH” on the left, “Services:” above “DESIGN” in the centre and “Field:” above “DIGITAL” on the right. At bottom centre, set “A new era of digital clarity” above “and innovation.” Add small four-part marks in both lower corners. Use precise vector lettering and keep every label clear of the action.

BUILD THE LAUNCHER

Every tile gets a dark satin back, a thin copper seam and its own horizontal pivot through the middle. Mount a shallow, bevelled metal symbol on each face. Use the following rows, left to right.

Play · Cloud · Layers · Calendar · Grid

Search · Analytics · Recessed Z · Mail · Chat

Plus · Spark · Waveform · Lightning · Menu

The symbols stay quieter than the cursor. Use real thickness, contact shadows and broad reflections. The recessed Z stays on the middle key for the whole shot. Keep the small project labels hidden during the opening interaction.

MOTION AT 30 FPS

Frames 1–20. Open mid-movement with the camera pitched at 28 degrees and turned 22 degrees to the side. Flip each tile 180 degrees from back to front, moving diagonally from top left to bottom right. Neighbouring tiles start roughly two frames apart. The first flip begins four frames before the cut. Each face lands in ten frames, overshoots by four degrees and then settles. Pull back a little and ease the camera toward a level view.

Frames 7–38. As the last tiles finish turning, sweep the hand in from the lower right. Spin it one full turn around its local vertical axis using continuous Euler rotation. Slow it into a clear pointing pose. Point the fingertip at Lightning on 21 and at Mail on 30. Raise each hovered tile and tilt it toward the finger. Turn its dark face orange and catch the raised icon in warm light. The tile sinks back as soon as the finger moves away. The pointer moves in one smooth arc.

Frames 36–50. The hand curves to the left. The Z tilts up on 43, the tiles beside it move apart slightly and the camera levels. Touch just inside the upper-right rim on 47 and push the fingertip and key down together until 50. Squash the key to 93.5 percent of its final scale. The orange channels dim at the lowest point. The contact stays precise and the Z stays readable.

Frames 51–70. Let the key spring toward the lens. At 60, it reaches 114.5 percent of final scale, tilted back 32 degrees, turned 31 degrees to the side and rolled 10 degrees clockwise. The hand recoils up and to the right, leaving a small gap past the turning key. Ease it back to the rim by frame 76. Send one amber pulse from behind the Z outward through the seams. The neighbouring tiles tilt away and spread out by nine percent. When the pulse reaches each icon, shrink it and pull it smoothly back into its tile. The grid itself stays visible.

Animate the whole centre keycap as a rigid child of the lifting widget. After the click, rotate only this child around its local horizontal X axis on a continuous Euler curve. Use these angles, in degrees, relative to the parent's tilt.

Frame 51 → 0°, 54 → −16°, 57 → −79°, 60 → −176°, 63 → −271°, 66 → −337°, 70 → −360°. Ease in and out of a single turn with no pause halfway. The copper rim and dark satin back catch the light. Stay at −360° until the end. Make sure the turning edges clear the fingertip. Keep the opening grid flips and the cursor spin separate from this rotation.

Frames 65–105. The Z rebounds through 97.8 percent scale at 71 and 100.7 percent at 82. It settles at 86, tilted back 26 degrees, turned 22 degrees to the side and rolled six degrees clockwise. Ease the surrounding panels back and let the typography come in. Hold the reference pose with a gentle float through to 105. Keep motion blur restrained, and keep the text, the contact and the final silhouette sharp.

SOUND AND REVIEW

Create an original 48 kHz stereo cue with a short travelling flutter over the flips, a whoosh of air on the spin and three light rising notes on the hovers. Add a fingertip tick at 47, a firmer mechanical click at 50, and a soft low pop beneath a rising glass tone on release. Add two soft swishes as the rim turns edge-on around frames 56 and 62, then a quiet landing tone as the Z comes back face up. Leave room for narration.

To start, render only a 1344 × 756 motion test with sound. Check that the fingertip moves before the hover reaction, both tiles go back to rest, the click is clear, and no icon just pops out of existence. Deliver a playable review movie, an editable Blender file with portable lettering and a separate WAV. Stop and get my explicit approval of the motion before any full-resolution export. Once approved, render all 105 frames at 3840 × 2160 from the scene. Confirm the frame count, duration and audio sync.`,
    },
    {
      n: 62,
      title: "Audience Growth",
      story: "The growth curve carries us through Record, Edit and Share and ends on the final data point.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p062.webp",
      video: "/animation-library/v062.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Recreate the interface with editable text, exact masks and real depth.

Model the monitor, its stand and the inset panel. Open close beside the left bezel. Move along the screen and pull back as the purple curve draws from its real starting point, carrying a small blue dot. Reveal the shaded area right beneath the moving dot. At each change of slope in the curve, the three starbursts turn a quarter turn, revealing Record, Edit and Share in overlapping beats at different depths.

Arrive at a straight-on view as the dot settles and the 24K tag unfolds from its anchor point. The chart stays clipped inside the screen. Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 63,
      title: "Open Channel",
      story: "A tap on the headphones sends a pulse through a room of floating portraits.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p063.webp",
      video: "/animation-library/v063.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Recreate the interface with editable text, exact masks and real depth.

Build a central headphone puck and separate circular portrait insets along a shallow arc. Open near the two front portraits, drifting between them toward the hub. Press the hub in and let its cyan rim brighten when it releases. Send that pressure wave out through the portraits, each delayed by its distance. Each portrait lifts slightly, tilts toward the hub, then settles with one soft rebound. Pull focus through the front row onto the outline of the headphones. Keep every face crop and the soft pairs in the distance. The light fades back into the original pool of blue.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 64,
      title: "Sound Pipeline",
      story: "A pulse turns into a waveform, gets cleaned up and exits through the export arrow.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p064.webp",
      video: "/animation-library/v064.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Recreate the interface with editable text, exact masks and real depth.

Model bevelled dark keycaps above a dotted work surface. Glide low along the keyboard diagonal, starting from the paperclip. A quick press of Record sends a cyan pulse down the first connector. When it reaches Clean up, reshape the noisy bars into a balanced waveform while the key sinks and bounces back. Carry the pulse on into Export, where the arrow travels out of its box and comes back along the same line. Rise into the reference angle during that final move. The wires stay plugged into their moving keys, and shadows stay tight on contact.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 65,
      title: "Triple Speed",
      story: "The Render button squashes in and releases a huge 3X behind the glass.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p065.webp",
      video: "/animation-library/v065.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Recreate the interface with editable text, exact masks and real depth.

Open right up close on the bevel of the coral Render button. Rebuild its frosted face over separate white 3 and X shapes. Press the button in over four frames. As it springs back, dolly out fast while the 3 rolls up through a tight mask and the X slides out from behind the opposite edge. They land just two frames apart. On the rebound, sweep one soft highlight through the glass from the upper right. Render stays optically centred and readable the whole time, even over the bright strokes.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 66,
      title: "Sound Library",
      story: "A ripple through a row of glass folders lifts three music tracks into the light.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p066.webp",
      video: "/animation-library/v066.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Recreate the interface with editable text, exact masks and real depth.

Instance thin, rounded, see-through folders with etched music symbols and a bit of air between them. Dolly alongside the row at tab height. Send a short crest along the stack by lifting neighbouring folders three frames apart, tipping them slightly as their top edges catch the light. Slow the camera beside the central group. Those folders stay raised at the three reference heights while the ripple fades out. The waveform in the Sound library pill echoes the final lift, then rests. No intersections, ghost edges or blown-out highlights through the stacked glass.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 67,
      title: "Find a Moment",
      story: "A search field opens out from the caret and a thread of colour races the typed query.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p067.webp",
      video: "/animation-library/v067.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Recreate the interface with editable text, exact masks and real depth.

Recreate the reference as sharp UI layers. Lock the exact Google wordmark above a short blinking caret. The white field widens out from the caret with a slight spring at the corners. Ease the camera out very subtly while the paperclip, film icon and Search footage slide out from behind one shared mask. Type “Find a clip” in two quick bursts with a natural pause at the space. Run a soft rainbow highlight once around the rim, ending at the blue send button. Its arrow lifts two pixels with a buoyant feel. Stop before it submits. Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 68,
      title: "Coastal Light",
      story: "One moving pool of light carries the coastline from Dawn through to Dusk.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p068.webp",
      video: "/animation-library/v068.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Recreate the interface with editable text, exact masks and real depth.

Build four white rounded mounts, each with its own inset coastal photo, label and tinted shadow. Open close on the pink Dawn horizon and glide to the right. As the lens passes, each following card hinges up from its bottom edge, with the next one already moving before the last has settled. Beneath them, carry a soft pool of reflected colour that shifts from pink through turquoise and gold into blue. Widen out to the alternating heights as you land on Dusk. The labels stay pinned, the horizons stay level and the moving photos are overscanned inside their masks.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 69,
      title: "Northern Escapes",
      story: "A carousel of Nordic destinations glides past Norway and clicks gently onto Sweden.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p069.webp",
      video: "/animation-library/v069.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Recreate the interface with editable text, exact masks and real depth.

Each destination gets its own rounded photo plane, gradient, Explore button and contact shadow. Open tight on the red cabin in Norway. Move the camera slightly against a fast swipe of the row to the left. Sweden overshoots the centre by a few pixels before the row pulls back into its detent. As it brakes, lift that card, deepen its soft green reflection and nudge the chevron forward once. Widen out to show the four original crops with measured falloff at the edges. Country names and controls stay razor-sharp, and only the landscapes move inside their masks.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 70,
      title: "Fresh Pears",
      story: "A tap on the quantity button brings two pears into the card, with a little bounce in the leaf.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p070.webp",
      video: "/animation-library/v070.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Recreate the interface with editable text, exact masks and real depth.

Open close on the black quantity control, set to zero. Press the plus end in, and on release roll the digit up to 1 through a fixed-height mask. In that same move, the white card extends to the left. The back pear rolls out of the opening first, the front one rocks gently against it, and the leaf follows through on its own pivot. Ease back to reveal the product name, Locally grown and $4.50 in a single clean baseline wipe. 1 means one two-pack. The price stays put and both pear shadows stay grounded. Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
  ],
  "luxury-business": [
    {
      n: 71,
      title: "Three Moves Ahead",
      story: "As light sweeps across five pairs of square glasses, seven quick turns solve the glowing cube.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p071.webp",
      video: "/animation-library/v071.mp4",
      text: `THREE MOVES AHEAD / 08 / V3 / ILLUSTRATED STORYTELLING

Make a playable four-second animation, 16:9 at 30 fps. Use my attached blue illustration of five anonymous figures with centre-parted hair, square glasses and a glowing puzzle cube. The people, poses, blue rim light and graphic style all stay the same. The text reads exactly “Think three” on the first line and “moves ahead.” on the second. Solve the puzzle with seven linked turns grouped into three rhythmic phrases.

Build it locally. If I've attached the Three Moves V3 source kit, work on a copy and use its artwork, portrait and hoodie layers, 3D puzzle code and motion curves. Otherwise, study my image and build a layered composition in native code with a real 3D puzzle. Export with local Blender or a connected Blender tool if one is available. Leave existing projects untouched. No generative video or paid services. If rendering tools aren't available, give me runnable source and tell me what still needs rendering.

ART DIRECTION

Work in sRGB. Keep the source's deepest blue shadows, cornflower midtones and nearly white cyan edge highlights. The faces stay featureless and graphic, with square, silver-rimmed lenses. Keep the lead figure's dark navy hoodie, folded collar and two dangling drawstrings. The cords lag a couple of frames behind the body, then settle. Trace the lead silhouette, both hands and the four figures behind on separate layers. Fill in hidden areas so the old puzzle and cut edges never show during movement. Soften the pair furthest away. Keep the original neon outline on each hand. Light the jaw and fingers briefly each time a layer locks. Sweep a thin reflection across the glasses in staggered pairs. Everything else in the frame stays calm.

PUZZLE

Use a 3 × 3 × 3 puzzle with rigid cubies and dark navy seams. The coloured panels get small rounded corners, a soft glow in the centre and a thin rim. Every sticker stays attached to its own piece. Project each piece in perspective with correct depth sorting. Show the top and two sides. Finish with ice white on top, cobalt on the viewer's left and coral on the right. Use a right-handed lattice with coordinates of −1, 0 and +1 on each axis. Solved colours: +X coral, −X orange, +Y blue, −Y green, +Z white and −Z yellow. Create the scramble by applying the list below backwards, with every angle negated. Each move turns every piece currently in the given slice around the matching positive axis.

PLAYBACK Frames −1 to 12 Y=0 +90°
Frames 12 to 21 Z=+1 −90°
Frames 21 to 32 X=+1 +90°
Frames 32 to 46 Y=+1 −90°
Frames 46 to 54 Z=0 +90°
Frames 54 to 65 X=0 −90°
Frames 65 to 80 Z=+1 +90°

Start the export at frame 1, already in motion. Speed up through the middle of each turn. Hit each boundary at exactly 90° and begin the next move straight away. The wrists and the overall roll of the puzzle carry momentum through the catches. Use a short shutter for controlled motion blur. After the last turn, let the grip settle.

CAMERA AND TYPE

Open tight on the moving cube and fingers. Pull back over the first 50 frames while the figures rise into a symmetrical group, the furthest pair first. Both wrists stay connected to the bottom edge. From frames 37 to 84, ease the group to the right and fade the far-left figure into dark blue to make room for the text.

Align both lines roughly 7% in from the left edge. Set “Think three” in white Helvetica Neue Medium and “moves ahead.” slightly larger in pale cyan Baskerville Italic. “Think” starts at frame 43, “three” at 50, “moves” at 56 and “ahead” at 64. Each word rises a short way out of soft focus, with its letters following about 0.7 frames apart. Ease through a tiny overshoot onto a crisp baseline. Bring in the full stop at frame 74 and land it with the final lock at 80. Sweep one fine highlight across the italic line. The title stays steady through frame 120 while the camera pushes in gently.

REVIEW AND DELIVERY

Send a silent 1440 × 810 preview. Check all 120 frames, the slice order, the hand silhouettes and the exact text. Wait for approval before making a silent 3840 × 2160 H.264 master and the editable project with every asset included.`,
    },
    {
      n: 72,
      title: "Attention Drain",
      story: "The phone drains the last bar of energy out of a motionless silhouette.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p072.webp",
      video: "/animation-library/v072.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Follow the art direction. Split artwork, lighting and type into separate layers.

Isolate the phone, wrist, profile, fine hair edges and battery icon. Open near the phone as her wrist tilts it toward her face. Sweep a soft violet cone of light up her jaw while the camera follows in a short arc, stopping on her temple. The battery drains in three uneven steps, speeding up on the second. Each drop briefly boosts the glow of the phone. End on the thin red sliver, with one faint pulse reflected in loose strands of hair. Her chin stays anchored to her hand, and the dark space on the right stays empty.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 73,
      title: "Creative Block",
      story: "Under the desk lamp the laptop opens, and then BLOCK clicks into place below the handwritten title.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p073.webp",
      video: "/animation-library/v073.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Follow the art direction. Split artwork, lighting and type into separate layers.

Build the laptop base, hinge, lid, recessed screen, lamp and can as separate geometry. Open low across the desk with the lid closed. Raise it briskly around the rear hinge, braking just past upright with a small return. Rise and ease back in time with it. The lamp reflection slides down the bezel and across the can. In the final third of the lift, reveal Creative along its script strokes. Underneath, lock the green BLOCK letters together in rows of pixels, with a two-frame squash as they land. Bring in RETRY and a single glint. The base stays planted and the screen perspective stays accurate.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 74,
      title: "The Opening Move",
      story: "The gold knight finds its square and the strategy board locks into place around it.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p074.webp",
      video: "/animation-library/v074.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Follow the art direction. Split artwork, lighting and type into separate layers.

Build three staggered rows of rounded cobalt timeline clips on a matte navy wall. Sink a fine waveform into the face of each one. Open close on the single gold segment as the blue rows slide in opposite directions. Follow its final move up to the gold knight. Lift the hand and piece together as a single grip, moving sideways then upward in a softened L.

As the knight lands just left of the gold clip, snap the rows into line. Raise the bold italic blue STRATEGY lettering from behind the top row. Ease into the front-on framing with a single specular streak across the mane. Keep the fingers intact and the text behind the piece.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 75,
      title: "Rare Elements",
      story: "A glass ring sweeps past the lens while three mineral specimens turn toward the light.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p075.webp",
      video: "/animation-library/v075.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Follow the art direction. Split artwork, lighting and type into separate layers.

Build three thick specimen cards with recessed black windows, separately masked mineral artwork and inset labels. Open looking through the nearer see-through ring. Pull back on a slight arc as the cards fan out from behind Emerald. Tilt Quartz and Amber inward at different speeds, letting their window edges hide the specimens naturally. The middle card drifts a little higher. Run one thin softbox reflection across the crystal facets, from silver through green to gold, then settle. The minerals stay rigid, the two corner rings stay soft, and the names and numbers stay exact.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 76,
      title: "Three Channels",
      story: "A pulse travels from video to audio and leaves the email tile ready to go.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p076.webp",
      video: "/animation-library/v076.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Follow the art direction. Split artwork, lighting and type into separate layers.

Recreate three mint glass tiles with graphic insets sitting above a thin signal rail. Open on the play triangle tipping forward as though it's being pressed. Follow its light down to the first node and track right with a pulse travelling along the rail. As it passes the second node, the microphone rises inside its glass and the cradle follows two frames later. The envelope flap tips open a little, then settles shut again in anticipation. Ease back into the gently angled row, with only the first two nodes lit. The italic captions stay locked to the centre of their tiles.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 77,
      title: "The Rough Cut",
      story: "Five streams of footage, audio and graphics come together into a mountain rough cut.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p077.webp",
      video: "/animation-library/v077.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Follow the art direction. Split artwork, lighting and type into separate layers.

Separate all five input cards and draw their exact curved paths into one shared socket. Open near the play control on Captions. Pressing it sets off five packets of light that leave at staggered times, with speeds matched to their different path lengths. Move alongside the middle packet. As all five arrive within three frames of each other, their combined light opens the Rough cut monitor from a thin vertical slit. Reveal the mountain clip with a short scrub along the timeline. Slow into the wide composition as the glow at the socket fades. Every cable stays attached and all six titles stay readable.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 78,
      title: "The Offer",
      story: "A dashed line moves the focus from finding the problem to building the offer.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p078.webp",
      video: "/animation-library/v078.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Follow the art direction. Split artwork, lighting and type into separate layers.

Model the two offset plum panels and the flowing violet ribbon far behind them. Open close on 01 Find the problem. Send a bright stitch down the dashed line in the centre. Track down with it while the ribbon rolls across the background the other way. When it arrives, draw 02 out of the seam, widening its panel from the middle and revealing Build the offer behind the leading edge. The lower panel glides toward the lens and settles once. Pull focus onto its text as the first panel softly recedes. The gap and connector stay intact.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 79,
      title: "Proof of Concept",
      story: "The camera climbs a glowing ladder and catches on the second rung.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p079.webp",
      video: "/animation-library/v079.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Follow the art direction. Split artwork, lighting and type into separate layers.

Build two parallel icy rails with solid, evenly spaced rungs along the reference diagonal. Open low, close enough that one rung passes across the lens. Speed up along the rails, using that wipe to bring the next section into view. Ease a little past it, then catch back onto 2 with the weight of a footstep. Send a small ripple of brightness up both rails. The ladder stays on the right. As the lens settles, reveal the white serif caption “Proof of concept” leftward from the nearer left rail through a clean mask. The numeral stays inside its section, the caption stays level and the bloom stays off the letter edges.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 80,
      title: "Audience Retention",
      story: "The retention curve runs through the figures and leaves 64% at the waterline.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p080.webp",
      video: "/animation-library/v080.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Follow the art direction. Split artwork, lighting and type into separate layers.

Trace the five points and the smooth cyan curve precisely. Open close to the first rise and keep the camera paced with a bright leading point. Feed a see-through gradient in beneath the line as it travels. Each fine guide extends downward when the line touches it. As the curve turns downward, roll the big digits through clipped vertical columns, slowing into 64% at the lowest point. Use the moving area as a true occlusion matte over the lower digits. The tail sweeps up to the right as the camera eases out wide. Viewers still watching stays steady and sharp. Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
  ],
  "kinetic-text": [
    {
      n: 81,
      title: "Keep the Rhythm",
      story: "Blue text and three app icons bounce into place over a soft, shifting background.",
      seconds: 5,
      needsReference: false,
      image: "/animation-library/p081.webp",
      video: "/animation-library/v081.mp4",
      text: `Make a playable five-second kinetic typography ad for a video editing app. Build it in native animation code on a 16:9 canvas at 30 fps, 150 frames. The only text on screen is “Cut the pauses” and then “Keep the rhythm.” The second line keeps its full stop. If the Keep-the-Rhythm-Blue source kit is attached, work on a copy. Keep its artwork, type, motion and stereo cue. If not, build it from these directions. No AI video generation and no paid services.

LOOK

Use the Mac system display font through NSFont.systemFont, or a similar modern sans serif if that's not available. Render real, tightly spaced glyphs with optical kerning. Use near-navy #071D40 on a glowing, almost white centre. Give “pauses” and “rhythm.” a vertical gradient from azure to cobalt. Along the top and bottom, animate wide, out-of-focus blue ribbons with a thin pearly highlight drifting along each fold. The text area stays calm. Draw dimensional rounded app icons with thin white edge reflections, see-through light-blue undersides and soft directional shadows. Create custom vector symbols for pause, scissors, waveform, sparkles and play. Use layers and continuous easing so every action flows into the next.

MOTION AT 30 FPS, COUNTING FROM ZERO

0–34. Open partway through the reveal of “Cut”. Re-centre as “the” and a frosted horizontal capsule spring into place. Place the word “pauses” inside the capsule, beside a glossy blue pause icon. Stagger the glyphs by roughly one frame each, rising through a brief soft blur into sharp focus. The letters overshoot slightly and settle. Steer a navy cursor with a white outline toward the control.

35–64. Click. Squash the capsule briefly and send out a fine blue ripple. Slide the pause tile left to right and flip it edge-on into a scissors symbol. Slide “pauses” to the left beneath it. Pull the line into the middle and let the scissors carry on into the next shot.

65–91. Show two rounded audio clips with waveform bars that animate individually, blue on glass and white on blue. Leave a dotted gap between them. The scissors rise on a thin playhead. Pull the two clips together with a soft, low impact at frame 78. As the clips collapse into it, flip the scissors tile into a pulsing audio icon.

92–149. Raise the audio icon above the centred title. Fan out two smaller pearl-white icons behind it, sparkles on the left and play on the right. Stagger “Keep the rhythm.” onto a single line. Pass one small bounce from the r through to the m, then let a soft specular highlight skim across the blue letters. Land the full stop with a musical accent. Give viewers about a second to read the final layout.

For smooth motion, use five temporal samples over a short shutter. Sync a light switch click, soft air, a bass tap and rising glass tones to the action. Mix down to stereo at 48 kHz. Send a 1280 × 720 review movie with sound. Check all 150 frames and the spelling. Wait for my approval before rendering the native 3840 × 2160 version.`,
    },
    {
      n: 82,
      title: "An Idea Takes Shape",
      story: "A pink caret splits the sentence and leaves a trail of colour through its second half.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p082.webp",
      video: "/animation-library/v082.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Reproduce the reference letterforms, spacing and colours in editable text.

Build two editable text runs on a single baseline, with a separate glowing pink caret. Open with “An idea” in the centre. The caret blinks, leans into its move, then pushes the first phrase left as it travels right. Reveal “takes shape” right behind the moving edge, with the caret's light leaving a lilac-to-pink gradient in the letters. On a shorter stroke back, park it exactly between idea and takes. Ease the camera out as the line gets wider. Keep the glow localised so the letters stay sharp.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 83,
      title: "Made to Move",
      story: "Inside a glass capsule, the word move slides along on its own momentum.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p083.webp",
      video: "/animation-library/v083.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Reproduce the reference letterforms, spacing and colours in editable text.

Set “Made to” as one bold line and “move” as a separate flowing italic underneath. Open close as the top line travels a few pixels past centre and eases back. Use its returning baseline to pull a narrow strip of glass down. The italic word glides left through the strip's mask, and its momentum stretches only the trailing edge of the glass.

Both ends of the capsule come to rest around the word with one soft recoil. Pull the lens back slightly and catch a cyan highlight along the top rim. Keep the italic strokes intact.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 84,
      title: "The Right Angle",
      story: "A rotating drafting line singles out the words right and angle.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p084.webp",
      video: "/animation-library/v084.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Reproduce the reference letterforms, spacing and colours in editable text.

Recreate the orange drawing board with hairline arcs, tick marks and a ray pivoting from the origin at lower-left. Open near that pivot. Follow the ray outward as it rotates briskly, revealing grid lines wherever it crosses them. Slow down at the headline. Reveal “Find the” on the horizontal guide, then let the intersections pull two tight ivory wipes around “right” and “angle.” on their own lines. Only those letters turn orange as each wipe passes over them. End perpendicular to the board. The fine rules stay stable with no shimmer. Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 85,
      title: "Every Cut Counts",
      story: "A cursor draws one precise selection around cut, and the sentence closes up around it.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p085.webp",
      video: "/animation-library/v085.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Reproduce the reference letterforms, spacing and colours in editable text.

Set “Every cut counts.” as editable deep-blue words with the kerning from the reference. Open on a loose gap between Every and counts. Ease outward as cut slides up through the baseline and the other two words close in around it. Curve the pointer in from below, stop at the upper left of cut and drag to its lower right. Grow a real dashed selection box out from that pinned corner, tinting only the letters inside it. The VPE name tag trails the pointer by two frames and settles beneath it. End on a clean selection that doesn't cover the full stop.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 86,
      title: "In Sync",
      story: "A solid cursor presses an amber dial and three sliders spring into sync.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p086.webp",
      video: "/animation-library/v086.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Reproduce the reference letterforms, spacing and colours in editable text.

Model a thick, bevelled orange puck, three recessed slots with sliding caps and a solid ivory pointer with a chamfered edge. Open in a skimming macro view. Swing the puck to face-on as the camera pulls out and Keep it and in sync slide apart to make space. Arc the pointer up from below, stopping its tip exactly on the lower-right rim. The puck tips back under the contact. The caps come together, then bounce back into the staggered positions shown as the pressure releases. Show a tight contact shadow that moves. End with the pointer touching the surface, never going through it.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 87,
      title: "A Fresh Take",
      story: "A folded ribbon turns into the faro logo and draws out the wordmark next to it.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p087.webp",
      video: "/animation-library/v087.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Reproduce the reference letterforms, spacing and colours in editable text.

Trace the white folded logo as connected ribbon faces with real hinge axes and shaded undersides. Open on the bottom fold. Unroll upward, with each next fold already opening as the one before it slows. Use the last crease to reveal faro continuously from left to right, keeping the original letterforms. Arc the camera from a slight side angle round to square-on. The empty space beneath the name widens into a frosted capsule, revealing Start a draft. A soft diagonal band of light finishes crossing the blue background after the logo has stopped.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 88,
      title: "Between Scenes",
      story: "Drifting landscape layers slide into alignment behind a single sharp line of text.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p088.webp",
      video: "/animation-library/v088.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Reproduce the reference letterforms, spacing and colours in editable text.

Split sky, distant ridge, water and foreground into soft landscape layers with clean edge extensions. Truck sideways so the grass moves past faster than the far slope. Bring two thin vertical guides in toward the centre, catching the two horizontal rules just above and below the horizon. When they meet, reveal the faint glass rectangle between them. Bring Somewhere between scenes into focus through its bottom mask, with scenes trailing by a subtle two frames. The camera eases to a stop as the lines line up. The landscape stays out of focus and the white text stays perfectly sharp.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 89,
      title: "First Draft",
      story: "A mint cursor types First draft and sweeps back to the first letter.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p089.webp",
      video: "/animation-library/v089.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Reproduce the reference letterforms, spacing and colours in editable text.

Build a thin rounded input outline, a real run of text and a slim mint insertion bar with directional light falloff. Open close on the left corner. Move along with the caret as it types First draft, with uneven gaps between keystrokes, a short pause at the space and a quicker last pair. The highlight follows it across the letters. When it jumps decisively back to the start, drift the lens left slightly slower than the caret. Stop just in front of the F and pulse once. The right end of the field stays offscreen, as framed.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 90,
      title: "One Thousand",
      story: "A fast-moving counter ticks past its mark and settles exactly on 1,000.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p090.webp",
      video: "/animation-library/v090.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Reproduce the reference letterforms, spacing and colours in editable text.

Build a single moving strip of hundred increments, with the major ticks mechanically aligned to the centres of the numbers. The thin copper index and MILESTONE stay fixed. Open tight, with the strip already moving left. The hundreds whip by at first, then slow down through 900. Carry 1,000 just past the index, then pull it back with a short magnetic snap. Link size, contrast and focus continuously to distance from the centre so the numbers on either side soften without popping. Ease the camera out as First thousand rises a few pixels into focus. Land exactly on the long tick with the comma showing.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
  ],
  "widgets-popups": [
    {
      n: 91,
      title: "VPEFLIX",
      story: "A streaming service intro opens into a scrolling carousel. The cursor stops on Apple Style and the preview fills the screen.",
      seconds: 7.5,
      needsReference: true,
      image: "/animation-library/p091.webp",
      video: "/animation-library/v091.mp4",
      text: `10 / WIDGETS & POP-UPS

VPEFLIX • From the loading screen to the movie

Render a 7.5-second UHD animation to use as a creator's intro. The streaming service is fictional and is called VPEFLIX. The name is the joke. Handle everything else like the launch film for a premium product. Do it as one flowing shot where every camera move has a reason. Design for 16:9 at 3840 × 2160, with 450 interface frames at 60 fps and a 48 kHz stereo mix. Work locally. No AI video, cloud rendering or paid generation.

If the VPEFLIX source kit is attached, unpack a working copy, read README.txt and use its renderer, footage, assets and timing as your starting point. On macOS, run its local build where supported. If you need a different implementation, use native drawing or a WebGL renderer with a deterministic frame clock. Keep the artwork, text, pointer and projected panels separate. Use the footage supplied. For a custom version, swap in three landscape clips and two supporting stills. Ask me for any missing clips rather than making up replacements.

OPENING / 0.00–1.53 seconds

On near-black navy, reveal the seven letters of VPEFLIX across the centre. Use extra-bold sans-serif capitals with tight tracking. Stagger the letters left to right, about three frames apart. They start almost edge-on, offset up and down alternately. Unfold them onto a shared baseline as the wide letter spacing tightens. The letters settle once, and the final X catches a thin moving reflection. End with VPE in pearl white and FLIX in glacial blue fading to cobalt. The word takes up just over half the width. A thin light races along a loading bar underneath. Hold the word long enough to read, then move the camera through a soft focus shift into the home screen.

HOME / 1.23–2.10 seconds

Put the same wordmark in the upper left. Centre a dark glass capsule containing Home, Movies, Series and My List. Add a thin search icon and a small V avatar on the right. For both the hero and the Animation card, use the same title-free shot of the centre-parted character with square glasses in a navy hoodie holding a glowing cube. Put the film on the right of the hero, with a dark falloff under the text. On the left, set VPEFLIX ORIGINAL, then PARADOX, a compact metadata line, and a white Play now button with a round plus beside it.

Under Explore Collections, raise five 16:9 tiles up from the bottom edge. Rotate each one in from an oblique starting angle, starting four frames apart. Play the hero footage inside Animation. Use the book and key for Fantasy, the purple phone for Apple Style, the boat for Travel and the bank for History. Bring the pointer in before the final tile has settled. CAMERA AND SCROLL / 1.90–4.70 seconds

At frame 114, start a smooth 70-frame camera push toward Animation. Follow the pointer along a shallow arc. The hero and navigation fall back into soft focus as the selected tile grows from a sixth of the screen width to more than half. Move the heading toward the top centre. Show a small animated equaliser, a round Play button and the secondary title Paradox.

Begin the first scroll-wheel move around frame 181. Slide the row left over about 42 frames and land on Fantasy / Oracle. Shift the lighting from cobalt to amber as the key rises. Give the eye time to take in the image before the next move starts. The second scroll gesture starts at frame 252 and lasts 26 frames. Keep its snappier feel. Land on Apple Style / Focus Mode. The ambient light turns violet. Both moves overshoot by 5% and recover once, gently. The cursor makes short, natural arcs while the tiles slide beneath it. GLASS DETAIL / 4.70–5.50 seconds

Track toward the right end of the Apple Style card. It grows to roughly three quarters of the frame width. Move the heading and indicators out of the way. The featured card stays in focus and its neighbours angle away. Project the artwork, text and controls together onto each separate surface. Keep a visible gap between the rounded shapes. Use a corner radius of about 6.5% of the tile width, a thin tinted bevel, an inset reflection and a fine bright lip. Sweep a single specular highlight around the lower-right corner. On hover, the translucent Play circle expands and turns white with a dark triangle. At frame 330, the cursor presses the button and the panel dips slightly in response.

PAYOFF / 5.50–7.50 seconds

Keep the exact same phone clip playing through the click. Ease the card into a full-screen rectangle by frame 374. Gradually remove the corner rounding, perspective, cursor, rim and card text. The image stays continuous. The purple phone rises as waves spread out behind it and the clock blossoms into a glass widget. “Time to Work” appears, followed by “On” and the confirmation check. Add a minimal player bar with a moving progress line, a pause icon, Focus Mode and time remaining. End on the finished widget.

FINISH

Use a short shutter, with more temporal samples during the scroll moves. Keep the 30 fps source footage as is inside the 60 fps interface. Lettering stays sharp in the holds. Score the wordmark with a rising glass chord, pan the entrance taps across the row, give the first swipe a longer breath, and sync a soft click and the phone's own confirmation chime. Leave headroom for narration.

Render the 4K movie, then check the frame count, duration, audio and cursor contact. Check the glass edges in motion, make sure the first zoom is slower than the second swipe, and confirm that the film that opens is the purple phone. Deliver the finished movie and the editable files.`,
    },
    {
      n: 92,
      title: "Travel Fund",
      story: "As the balance rolls into place, two contactless cards slide out of a wallet.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p092.webp",
      video: "/animation-library/v092.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Put the widget on its own editable layers over a clean background plate.

Build a matte wallet with two rounded cards in a real recessed pocket. Open tight on the contactless symbol of the mint card while a highlight runs across the arcs. Raise the wallet and ease the lens back. Slide the teal 1280 card up behind the mint 6432 card, pulling the front card along slightly before gravity settles it lower.

Roll only the balance digits that change, in clipped columns, landing on $8,420.50 as the cards stop. The Active dot lights up once. The decimal point stays anchored and the floating shadow spreads beneath the wallet.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 93,
      title: "Plays This Week",
      story: "Seven beats draw the weekly play count across a violet glass chart.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p093.webp",
      video: "/animation-library/v093.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Put the widget on its own editable layers over a clean background plate.

Build a see-through purple tile, a seven-point spline and a play counter using tabular figures. Open on the dot furthest left. Follow a glowing bead across the chart, slowing slightly over each peak and speeding up downhill. Pin each dot as it's reached and let its vertical rule trail toward the right day. The total rolls up in step with the bead's progress. At the final Sunday peak, land exactly on 84,216 and let the tiny waveform at the top echo the last two rises. Ease back to the whole tile with +12.4% easy to read. Keep the real peaks and dips. Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 94,
      title: "Astra Model Picker",
      story: "A cursor chooses GPT 6.3 ASTRA. A checkmark lands and a violet-to-blue pulse runs around the edges of the prompt box.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p094.webp",
      video: "/animation-library/v094.mp4",
      text: `Make “Astra Model Picker” locally in a new Blender scene. A single continuous shot: 4s, 16:9, 30 fps. The attached still is the moment of selection, at frame 78. Match its exact wording, icons, ink-black glass, fine border and violet-to-blue lighting. Keep any edits I've made to the reference.

Build the composer, pills, dropdown, row highlight, checkmark and cursor as separate bevelled layers. Keep the text editable. Keep the faint character grid behind the interface, with the camera nearly square to it.

Frames 1–32. Open on the closed composer with “VPE animation library” already typed in. Drift closer as the cursor sweeps up from below, eases onto Model and clicks. Squash the pill briefly, pivot the chevron and unfold the menu from its top edge with a small damped settle.

Frames 33–73. Move the pointer through Claude Opus 5.5 and Fable 5.2 down to GPT 6.3 ASTRA. One soft highlight follows the pointer from row to row, two frames behind. It picks up the violet-blue gradient as the pointer slows down.

Frames 74–93. Click once. Draw the white tick, brighten the rim and send two thin rounded echoes outward from the composer. Frame 78 matches the still. Fold the menu away as the chosen label slides into the widening Model pill. The controls next to it stay anchored. The cursor arcs out of frame.

Frames 94–120. Fade out the echoes, ease back and hold the selected state for the last 12 frames. Check the label spacing, the pointer contact and that the text is sharp. Before the 4K render, send a silent 720p preview and a packed .blend. If Blender isn't available, give me local source code I can run. No AI-generated video.`,
    },
    {
      n: 95,
      title: "Autumn",
      story: "An illuminated temperature dial turns and cold light rises up beneath 12°.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p095.webp",
      video: "/animation-library/v095.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Put the widget on its own editable layers over a clean background plate.

Model a rounded square of smoked glass, a recessed arc of fine ticks and a thin needle on a pivot. Open close on a row of ticks moving past. Pull back as the needle sweeps clockwise, slowing past its target and coming back a fraction. Roll the digits from 8 to 12 in separate masked columns, carrying over to the tens place at 10. Time a cool band of light rising through the silver numbers to the needle slowing down. Settle on Autumn and 12°, with the degree symbol pinned and the bottom rim bright but still detailed.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 96,
      title: "Field Kit",
      story: "Four kit tiles unfold around a shared seam, and each piece of gear settles in its own way.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p096.webp",
      video: "/animation-library/v096.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Put the widget on its own editable layers over a clean background plate.

Make four separate rounded panels with clipped ivory product layers, separate text and arrow buttons. Open close to the cross where the tiles meet. Unfold the left and right pairs from that seam with a short diagonal delay while the camera rises to overhead. Each item gets one restrained follow-through as it unfolds. The camera reels turn, the mic boom flexes, a reflection sweeps across the light grid and the tripod head settles. Slide the two-line names out from beneath their panel masks at the same time. Keep the gutters equal and the deliberate product crops as they are.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 97,
      title: "Weekend Routes",
      story: "A stack of route photos fans out to show three ways home.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p097.webp",
      video: "/animation-library/v097.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Put the widget on its own editable layers over a clean background plate.

Make three thick white photo mounts with rounded corners, each with its own printed landscape. Open overhead on a single neatly aligned stack. Push the desert print upward as the valley and coast prints swing apart around different bottom corners. The coast print passes nearer the lens and throws a moving shadow onto the desert print. Tilt the camera gently back to level as the side prints settle at opposite angles. Use the space they open up to reveal “The scenic way home.” and draw the outline of Explore routes once around its label. Match the overlap order shown exactly.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 98,
      title: "Edit Modes",
      story: "A glass selector slides along the toolbar and the scissors snip shut on Trim.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p098.webp",
      video: "/animation-library/v098.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Put the widget on its own editable layers over a clean background plate.

Model a black pill-shaped rail and a thick lavender lens with rounded bevels. Open from a low angle over the film icon. Flick the lens briskly toward audio, then let it spring back into the middle notch. Follow its first move and ease into a fixed overhead view before it comes back. As the lens passes over each still icon, it magnifies it slightly. When it lands in the centre, rotate the two halves of the scissors around their shared screw for one snip and reveal Trim underneath. The white glyphs stay readable through the glass and the grid doesn't move at all. Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 99,
      title: "Night Mode",
      story: "A glass switch glides through Auto and cools down the whole interface as it lands on Night.",
      seconds: 4,
      needsReference: true,
      image: "/animation-library/p099.webp",
      video: "/animation-library/v099.mp4",
      text: `Bring this attachment to life in a new Blender scene. 4s, 16:9, 30 fps. Put the widget on its own editable layers over a clean background plate.

Build a frosted three-position track on a soft grey surface. Open with the clear thumb resting on Day. Pull it back a few pixels before it slides over to Auto. The horizon icon catches a quick band of warm light, then the thumb speeds into Night without pausing. Move the camera slightly right with the thumb and ease out wide as the lavender core lights up from the crescent. Squash the rim slightly when it arrives and let the shadow settle. All labels stay locked in place. End with Day and Auto dimmed and the moon perfectly sharp.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
    {
      n: 100,
      title: "Next Turn",
      story: "The road curves beneath a fixed marker as the next left turn comes into view.",
      seconds: 5,
      needsReference: true,
      image: "/animation-library/p100.webp",
      video: "/animation-library/v100.mp4",
      text: `Bring this attachment to life in a new Blender scene. 5s, 16:9, 30 fps. Put the widget on its own editable layers over a clean background plate.

Build a shallow road in perspective inside a rounded matte. Open close behind the white navigation marker, keeping it fixed while the road slides along beneath. Follow the cyan spline through a gentle curve, banking only the road camera by a degree or two. Count down from 400 m in steps of ten metres.

When the distance hits 350 m, ease out to show the full black tile and draw the left arrow from stem to tip above Harbour Rd. The red 50 badge and the text stay level on a separate overlay. Stop before the turn.

Let the actions overlap, all with smooth easing. End on the reference composition and keep it still for 12 frames. Before the 4K render, send a 720p preview and a .blend with everything packed. If Blender isn't available, give me a bpy script I can run. No AI-generated video.`,
    },
  ],
};
