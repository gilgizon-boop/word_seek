// Состояние игры и сохранение
const GameState = {
  stars: 0,
  age: null,
  upgrades: {
    desk: 0,
    chair: 0,
    board: 0
  },

  load() {
    const saved = localStorage.getItem('wordSeekState');
    if (saved) {
      const data = JSON.parse(saved);
      this.stars = data.stars || 0;
      this.age = data.age || null;
      this.upgrades = data.upgrades || { desk: 0, chair: 0, board: 0 };
    }
  },

  save() {
    localStorage.setItem('wordSeekState', JSON.stringify({
      stars: this.stars,
      age: this.age,
      upgrades: this.upgrades
    }));
  },

  addStars(n) {
    this.stars += n;
    this.save();
  },

  spendStars(n) {
    if (this.stars >= n) {
      this.stars -= n;
      this.save();
      return true;
    }
    return false;
  },

  setAge(age) {
    this.age = age;
    this.save();
  },

  buyUpgrade(item) {
    const prices = { desk: 5, chair: 3, board: 10 };
    const price = prices[item];
    if (price && this.spendStars(price)) {
      this.upgrades[item]++;
      this.save();
      return true;
    }
    return false;
  },

  reset() {
    this.stars = 0;
    this.age = null;
    this.upgrades = { desk: 0, chair: 0, board: 0 };
    this.save();
  }
};
