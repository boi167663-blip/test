# Momiji Spine 3.8 test viewer

This is a first-pass browser test package for the supplied Momiji Spine assets.

## Included files
- `index.html` — browser viewer
- `momiji_home.skel` — binary Spine skeleton (identified as Spine 3.8.99)
- `momiji_home.atlas` — texture atlas
- `momiji_home.png` and `momiji_home2.png` — original 2048x2048 RGBA texture pages

## How to run
This page imports PixiJS 7.4.3 and pixi-spine 4.0.6 from esm.sh, so an internet connection is required. It also expects to be served from a web origin (for example, GitHub Pages); opening the HTML directly as a `file://` URL may be blocked by browser security.

Upload all five files into the same folder in a GitHub repository, enable GitHub Pages for that repository, then open the published `index.html` page.

The page attempts to load `momiji_home.skel`; the Spine loader automatically looks for the same-basename `.atlas`, then loads the texture pages named inside that atlas. It displays the animation names found in the skeleton and lets you play, pause, restart, and fit the model.

## Notes
- This is a test viewer, not yet a Distra plugin.
- It has not been executed in the user's iPad browser, so the first run may reveal loader/API adjustments.
- The Spine runtime is provided by pixi-spine. Check the runtime and asset licences and permissions that apply to your use.
