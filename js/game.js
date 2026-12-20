// Точка входа в игру
document.addEventListener('DOMContentLoaded', () => {
  // Загружаем сохранённое состояние
  GameState.load();

  // Если возраст уже выбран, сразу в игру
  if (GameState.age) {
    UI.showScreen('game-screen');
    UI.updateAge();
    UI.updateStars();
    const task = TaskGenerator.generate(GameState.age);
    UI.renderTask(task);
  }

  // Обработчики выбора возраста
  document.querySelectorAll('.age-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const age = parseInt(btn.dataset.age);
      GameState.setAge(age);
      UI.showScreen('game-screen');
      UI.updateAge();
      UI.updateStars();
      const task = TaskGenerator.generate(age);
      UI.renderTask(task);
    });
  });

  // Кнопка магазина
  document.getElementById('shop-btn').addEventListener('click', () => {
    UI.renderShop();
    UI.updateStars();
    UI.showScreen('shop-screen');
  });

  // Назад из магазина
  document.getElementById('back-to-game').addEventListener('click', () => {
    UI.showScreen('game-screen');
    UI.updateStars();
  });

  // Сброс игры
  document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm('Начать заново? Весь прогресс будет потерян.')) {
      GameState.reset();
      location.reload();
    }
  });
});
