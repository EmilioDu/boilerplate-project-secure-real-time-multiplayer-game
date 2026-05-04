class Player {
  constructor({x, y, score, id}) {
    this.x = x;
    this.y = y;
    this.score = score;
    this.id = id;
    this.width = 32;
    this.height = 32;
  }

  movePlayer(dir, speed) {
    switch(dir) {
      case 'up':
        this.y = Math.max(0, this.y - speed);
        break;
      case 'down':
        this.y = Math.min(480 - this.height, this.y + speed);
        break;
      case 'left':
        this.x = Math.max(0, this.x - speed);
        break;
      case 'right':
        this.x = Math.min(640 - this.width, this.x + speed);
        break;
    }
  }

  collision(item) {
    // Check if player avatar intersects with the collectible item
    return (this.x < item.x + item.width &&
            this.x + this.width > item.x &&
            this.y < item.y + item.height &&
            this.y + this.height > item.y);
  }

  calculateRank(arr) {
    // Sort players by score in descending order
    const sortedPlayers = arr.sort((a, b) => b.score - a.score);
    
    // Find current player's rank
    const rank = sortedPlayers.findIndex(player => player.id === this.id) + 1;
    const totalPlayers = arr.length;
    
    return `Rank: ${rank}/${totalPlayers}`;
  }
}

export default Player;
