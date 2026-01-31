# 🔥 Lolcow Fire Games

Cards Against The LCU & UNO multiplayer game

## Features

- **Working Lobby System**
  - Shows all players and their ready status
  - Shows exactly who you're waiting for by name
  - 30-second countdown when everyone is ready
  - 60-second reconnect window if someone disconnects

- **Two Games**
  - Cards Against The LCU (3+ players)
  - UNO (2-10 players)

- **Real-time multiplayer** via Socket.IO
- **Chat system**
- **Admin panel** (password: set ADMIN_PASS env var)

## Files

```
lolcow-fire-games/
├── server.js
├── package.json
├── .gitignore
└── public/
    ├── index.html
    ├── main.js
    ├── game-cah.js
    └── game-uno.js
```

## Deploy to Render (Free Tier)

1. **Create GitHub repo:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/lolcow-fire-games.git
   git push -u origin main
   ```

2. **On Render.com:**
   - New → Web Service
   - Connect your GitHub repo
   - Settings:
     - Build Command: `npm install`
     - Start Command: `npm start`
   - Environment Variables:
     - `ADMIN_PASS` = `Firesluts21`

3. **Done!** Your game will be live at your Render URL.

## How to Play

1. Enter your name
2. Create a game or join with a code
3. Wait for players
4. Everyone clicks Ready
5. 30-second countdown starts
6. Game begins!

## Admin

Click 🛠️ button, enter password to:
- Reset game
- Clear chat
