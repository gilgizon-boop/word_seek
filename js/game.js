// Точка входа в игру
document.addEventListener('DOMContentLoaded', () => {
  GameState.load();

  // Первоначальный рендер
  UI.renderSchool();
  UI.updateStars();

  // Навигация
  document.getElementById('lessons-btn').addEventListener('click', () => {
    UI.renderLessons();
    UI.updateStars();
    UI.showScreen('lessons-screen');
  });

  document.getElementById('build-btn').addEventListener('click', () => {
    UI.renderBuild();
    UI.updateStars();
    UI.showScreen('build-screen');
  });

  // Кнопки назад
  document.querySelectorAll('.btn-back[data-back]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.back;
      if (target === 'school-screen') {
        UI.renderSchool();
      }
      UI.updateStars();
      UI.showScreen(target);
    });
  });

  // Выйти из задания
  document.getElementById('exit-task-btn').addEventListener('click', () => {
    UI.renderLessons();
    UI.updateStars();
    UI.showScreen('lessons-screen');
  });

  // Назад из редактора комнаты
  document.getElementById('editor-back-btn').addEventListener('click', () => {
    UI.renderSchool();
    UI.updateStars();
    UI.showScreen('school-screen');
  });

  // Сброс
  document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm('Начать заново? Весь прогресс будет потерян.')) {
      GameState.reset();
      location.reload();
    }
  });
});
