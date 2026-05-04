# Secure Real-Time Multiplayer Game

## Overview
This is a real-time multiplayer game built with Node.js, Express, and Socket.IO. It's designed as part of the FreeCodeCamp Information Security curriculum. The game features a canvas-based interface where multiple players can interact in real-time.

## Architecture
- **Backend**: Express.js server with Socket.IO for real-time communication
- **Frontend**: HTML5 Canvas game with ES6 modules (Player.mjs, Collectible.mjs, game.mjs)
- **Real-time Communication**: Socket.IO for multiplayer functionality
- **Port**: Configured to run on port 5000 for Replit environment

## Key Components
- `server.js` - Main Express server with Socket.IO setup
- `views/index.html` - Game interface with canvas
- `public/game.mjs` - Main game logic
- `public/Player.mjs` - Player class definition
- `public/Collectible.mjs` - Collectible items class
- `routes/fcctesting.js` - FreeCodeCamp testing routes

## Replit Configuration
- Server configured to bind to `0.0.0.0:5000`
- CORS enabled for all origins to work with Replit's proxy
- Socket.IO configured with proper CORS settings
- Deployment configured as VM type to maintain real-time connections

## Recent Changes (Sept 21, 2025)
- Configured server to bind to 0.0.0.0:5000 for Replit environment
- Added Socket.IO server initialization with proper CORS settings
- Set up workflow to run on port 5000
- Configured VM deployment for maintaining real-time state
- All dependencies installed and application is fully functional

## Testing
- Unit tests available in `tests/1_unit-tests.js`
- Functional tests in `tests/2_functional-tests.js`
- Run tests with: `npm test`