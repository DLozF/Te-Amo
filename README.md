# 🌸 A Hug For Andrea 💗

A beautiful, heartfelt website to send a virtual hug to someone you love.

## 🎀 How to Use

### 1. Add Your Photo
Replace the emoji face with your own photo:

1. Add your photo to `assets/images/` folder
2. Name it `face.jpg` (or any name you prefer)
3. Open `index.html` and find this section:
   ```html
   <div class="face" id="face">
       <div class="face-placeholder">😊</div>
   </div>
   ```
4. Replace it with:
   ```html
   <div class="face" id="face">
       <img src="assets/images/face.jpg" alt="Your face">
   </div>
   ```

### 2. Add Background Music
1. Add your MP3 file to `assets/audio/` folder
2. Name it `music.mp3`
3. The music toggle button (🎵) in the bottom-right corner will play/pause the music

### 3. Customize the Personal Message
Open `index.html` and find the `message-content` section to edit your personal message to Andrea.

### 4. Open the Website
Simply open `index.html` in a web browser, or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

Then visit `http://localhost:8000`

## 📁 Project Structure
```
Te-Amo-1/
├── index.html          # Main page
├── styles.css          # All styling and animations
├── script.js           # Interaction logic
├── README.md           # This file
└── assets/
    ├── images/         # Add your face photo here
    │   └── (add face.jpg)
    └── audio/          # Add your music here
        └── (add music.mp3)
```

## ✨ Features

- 🌅 Beautiful landing screen with soft pink/lavender gradient
- 🤗 Animated hug character with opening/closing arms
- 💗 Floating hearts and peonies throughout
- 💬 Sequential messages during the hug animation
- 💌 Personal message card after the hug
- 🌸 "A flower for you" section
- 🎵 Optional background music with toggle
- 🔄 Replay button for another hug
- 📱 Fully responsive design

## 💕 Made with Love

This website was created to bring comfort and show love to Andrea on a heavy day.

---

*Remember: Even a simple gesture can mean the world to someone you love.* 💗