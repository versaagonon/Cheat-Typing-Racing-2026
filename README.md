# MALXGMN TypeRacer Elite V6.0

A custom Chrome/Edge extension to auto-type and bypass the new React-based TypeRacer.

Developed by FIND HACK QUIT (VERSAA).

## What's new in V6.0?
TypeRacer recently updated their site to use React, which broke most of the old scripts out there (including `document.execCommand`). I rewrote this from scratch to work with their new architecture.

- **React-ready**: Directly interfaces with React's state management so it actually registers your keystrokes.
- **Accurate Sync**: It reads the DOM to figure out exactly what character you're on. If you mess up or pause, just keep mashing keys and it'll auto-correct and pick up right where it needs to.
- **Stealth Mode**: Toggle it on/off with a quick shortcut.

## Installation

You won't find this on the Chrome Web Store, so you'll need to load it manually:

1. Clone or download this repo to your machine.
2. Open Chrome or Edge and go to `chrome://extensions/` (or `edge://extensions/`).
3. Turn on **Developer mode** in the top right.
4. Click **Load unpacked** and select the folder you just downloaded.
5. You're good to go.

## How to use it

1. Jump into a race on [play.typeracer.com](https://play.typeracer.com/).
2. Click into the typing box.
3. Hit **`Ctrl + Shift + X`** to toggle the script on. You'll see a quick "MALXGMN: ON" popup.
4. **Just mash your keyboard.** Literally press whatever keys you want, as fast as you want. The script will automatically type the correct text for you.
5. Hit **`Ctrl + Shift + X`** again if you want to turn it off.

## Quick Warning
Don't go crazy with it. If you're consistently hitting 300+ WPM, you're going to get flagged by their anti-cheat and slapped with a Captcha or a ban. Try to keep your typing rhythm looking somewhat human.

---
*Developed with ❤️ by FIND HACK QUIT / VERSAA.*
