# 🎵 BoomBeat - 8×8 Step Sequencer

A sleek, interactive web-based drum sequencer with real-time audio synthesis. Create, randomize, and play drum patterns across 8 instruments with adjustable tempo and volume.

## ✨ Features

- **8×8 Step Sequencer Grid** - 8 drum tracks × 8 steps for pattern creation
- **Real-Time Audio Synthesis** - Powered by Tone.js for crisp, professional sound
- **8 Drum Instruments**:
  - 🔊 SFX - Noise percussion
  - ⚡ STAB - Thrust stab
  - 🥁 PERC - Percussion
  - 👢 CHH - Closed hi-hat
  - 🎯 OHH - Open hi-hat
  - 👏 CLAP - Clap
  - 🎸 BASS - Bass
  - 🔔 KICK - Kick drum

- **Interactive Controls**:
  - ▶️ **PLAY/STOP** - Control sequencer playback
  - 🔄 **CLEAR** - Reset pattern
  - 🎲 **RANDOM** - Generate random pattern
  - ⏱️ **BPM** - Adjust tempo (40-240 BPM)
  - 🔊 **VOL** - Control volume (0-30 scale)

## 🎮 How to Use

1. **Click on Grid Cells** - Toggle notes on/off to create your drum pattern
2. **Press PLAY** - Start the sequencer
3. **Adjust Controls**:
   - Drag **BPM slider** to change tempo
   - Drag **VOL slider** to adjust volume
4. **RANDOM** - Generate a new random pattern instantly
5. **CLEAR** - Wipe the pattern and start fresh

## 📸 Demo

![BoomBeat Demo - Full Sequencer in Action](boombeat_demo.gif)
*Full BoomBeat sequencer demo — play, randomize, and create drum patterns in real time*

## 🛠️ Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Responsive grid layout with media queries
- **JavaScript (ES6+)** - Interactive sequencer logic
- **Tone.js** - Web Audio API wrapper for synthesis

## 📦 Project Structure

```
Boom_BeatBOX/
├── index.html          # Main HTML structure
├── style_grid.css      # Complete styling (responsive)
├── audio_grid.js       # Sequencer logic & Tone.js integration
├── logo.png            # Brand logo
├── boombeat_demo.gif   # Demo animation
├── sounds/             # Audio samples
│   ├── RKTD1_Noise_04.mp3
│   ├── Dm_ThrustStab_73_SP.mp3
│   ├── RKTD2_Perc_04.mp3
│   ├── f9clht07.mp3
│   ├── oh01.mp3
│   ├── RK_TD1_Clap_48.mp3
│   ├── RKTD2_Bass_08_A.mp3
│   └── RKTD2_Kicks_99.mp3
└── README.md           # This file
```

## 🚀 Getting Started

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. Start creating beats!

> **Requirements:** Modern browser with Web Audio API support (Chrome, Firefox, Safari, Edge). No build tools needed — Tone.js loaded via CDN.

---

**Made with ❤️ for music makers**
