import Player from './Player.mjs';
import Collectible from './Collectible.mjs';

const socket = io();
const canvas = document.getElementById('game-window');
const context = canvas.getContext('2d');

// Game state
let player = null;
let players = {};
let collectible = null;
const keys = {};

// Game settings
const CANVAS_WIDTH = 640;
const CANVAS_HEIGHT = 480;
const PLAYER_SPEED = 5;

// Initialize player when connected
socket.on('init', (data) => {
  player = new Player(data.player);
  players = data.players;
  collectible = new Collectible(data.collectible);
});

// Update players
socket.on('updatePlayers', (data) => {
  players = data;
});

// Update collectible
socket.on('updateCollectible', (data) => {
  collectible = new Collectible(data);
});

// Handle player disconnect
socket.on('playerDisconnect', (playerId) => {
  delete players[playerId];
});

// Key event handlers
document.addEventListener('keydown', (e) => {
  keys[e.key.toLowerCase()] = true;
  handleMovement();
});

document.addEventListener('keyup', (e) => {
  keys[e.key.toLowerCase()] = false;
});

function handleMovement() {
  if (!player) return;
  
  let moved = false;
  const oldX = player.x;
  const oldY = player.y;
  
  // WASD and arrow keys
  if (keys['w'] || keys['arrowup']) {
    player.movePlayer('up', PLAYER_SPEED);
    moved = true;
  }
  if (keys['s'] || keys['arrowdown']) {
    player.movePlayer('down', PLAYER_SPEED);
    moved = true;
  }
  if (keys['a'] || keys['arrowleft']) {
    player.movePlayer('left', PLAYER_SPEED);
    moved = true;
  }
  if (keys['d'] || keys['arrowright']) {
    player.movePlayer('right', PLAYER_SPEED);
    moved = true;
  }
  
  // Only emit movement if player actually moved
  if (moved && (player.x !== oldX || player.y !== oldY)) {
    socket.emit('playerMovement', {
      x: player.x,
      y: player.y
    });
    
    // Check collision with collectible
    if (collectible && player.collision(collectible)) {
      socket.emit('collectItem', collectible.id);
    }
  }
}

// Render game
function render() {
  // Clear canvas
  context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  
  // Draw collectible
  if (collectible) {
    context.fillStyle = 'gold';
    context.fillRect(collectible.x, collectible.y, collectible.width, collectible.height);
  }
  
  // Draw all players
  Object.values(players).forEach(p => {
    if (p.id === player?.id) {
      context.fillStyle = 'blue'; // Current player
    } else {
      context.fillStyle = 'red'; // Other players
    }
    context.fillRect(p.x, p.y, p.width || 32, p.height || 32);
    
    // Draw player ID and score
    context.fillStyle = 'black';
    context.font = '12px Arial';
    context.fillText(`ID: ${p.id}`, p.x, p.y - 15);
    context.fillText(`Score: ${p.score}`, p.x, p.y - 5);
  });
  
  // Draw rank if player exists
  if (player && Object.keys(players).length > 0) {
    const rank = player.calculateRank(Object.values(players));
    context.fillStyle = 'black';
    context.font = '16px Arial';
    context.fillText(rank, 10, 30);
  }
}

// Game loop
function gameLoop() {
  render();
  requestAnimationFrame(gameLoop);
}

// Start game when page loads
gameLoop();
