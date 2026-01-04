
# 🎬 Video Speed Slider – Chrome Extension

A simple Chrome extension that lets you **control the playback speed of any HTML5 video** on the current tab using an easy-to-use slider.
Perfect for speeding up lectures, tutorials, and long videos beyond the default limits.

---

## ✨ Features

* 🎚️ Slider-based speed control
* ⚡ Supports playback speed from **1.5× to 5×**
* 🎯 Works on any website with an HTML5 `<video>` element
* 🧠 Lightweight, no background scripts
* 🔒 No data collection, fully local

---

## 📂 Project Structure

```
video-speed-slider/
│
├── manifest.json
├── popup.html
├── popup.js
└── README.md
```

---

## 🧩 How It Works

* The extension adds a **popup UI** with a range slider.
* When the slider is moved:

  * It injects a small script into the **active tab**
  * Finds the `<video>` element
  * Updates its `playbackRate` dynamically

---

## 🛠️ Files Explained

### `manifest.json`

Defines the extension metadata, permissions, and popup UI.
Uses **Manifest V3** and Chrome’s scripting API. 

---

### `popup.html`

Creates a simple UI with:

* A playback speed label
* A slider (range input)
* A real-time speed display (`1.5x`, `2.0x`, etc.) 

---

### `popup.js`

Handles:

* Slider input events
* Injecting JavaScript into the active tab
* Updating the video playback speed using `chrome.scripting.executeScript` 

---

## 🚀 Installation (Developer Mode)

1. Clone or download this repository
2. Open **Google Chrome**
3. Go to:

   ```
   chrome://extensions
   ```
4. Enable **Developer mode** (top-right)
5. Click **Load unpacked**
6. Select the project folder
7. Click the extension icon and use the slider 🎚️

---

## ⚠️ Limitations

* Works only on pages with a `<video>` element
* If multiple videos exist, it controls the **first video found**
* Some websites may restrict script injection

---

## 🧠 Future Improvements

* Support multiple videos on a page
* Remember last-used speed
* Keyboard shortcuts
* Preset speed buttons (2×, 3×, 4×)

