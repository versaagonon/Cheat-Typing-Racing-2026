# MALXGMN TypeRacer Elite V8.2

A custom Chrome/Edge extension to auto-type and bypass the new React-based TypeRacer.

Originally developed by FIND HACK QUIT (VERSAA).  
Updated and maintained by [kolothmane](https://github.com/kolothmane).

## What's new in V8.2?

- **React-ready**: Directly interfaces with React's state management so keystrokes are properly registered.
- **Dual Mode**:
  - `Ctrl + Shift + X` → Assisted mode (mash any keys, the script types the correct characters)
  - `Ctrl + Shift + Y` → Full auto-type mode at a configurable speed
- **Configurable Speed**: Set the auto-type WPM directly from the extension popup (default 400 WPM).
- **Human-like delays**: Random variation in inter-key timing to reduce detection.
- **OCR Support**: Automatically attempts to solve the High-Speed Verification captcha using OpenAI Vision (requires your own API key).
- **Accurate Sync**: Continuously reads the DOM to stay in sync. If you pause or make mistakes, it recovers automatically.

## Installation

1. Download or clone this repository.
2. Open Chrome or Edge and go to `chrome://extensions/` (or `edge://extensions/`).
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the extension folder.
5. (Optional) Open `config.js` and paste your OpenAI API key if you want OCR captcha solving.

## How to use

1. Go to [play.typeracer.com](https://play.typeracer.com/) and join a race.
2. Click inside the typing box.
3. Press **`Ctrl + Shift + X`** to enable assisted mode (green indicator).
4. Or press **`Ctrl + Shift + Y`** to start full auto-typing at the speed set in the popup (orange indicator).
5. Press the same shortcut again to stop.

You can change the auto-type speed anytime by clicking the extension icon and setting a new WPM value.

## Configuration

- **WPM**: Configurable via the extension popup (range 50–800).
- **OpenAI API Key**: Place it in `config.js` if you want the captcha solver to work.

## Warning

Using this extension violates TypeRacer's terms of service.  
High speeds (especially above 250-300 WPM consistently) will likely trigger anti-cheat measures, captchas, or account bans. Use at your own risk and try to keep the rhythm looking somewhat human.

---

*Originally developed by FIND HACK QUIT / VERSAA*  
*Updated by [kolothmane](https://github.com/kolothmane)*
