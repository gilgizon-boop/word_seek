// Отрисовка интерфейса
const UI = {
  currentTask: null,

  showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
  },

  updateStars() {
    document.getElementById('star-count').textContent = GameState.stars;
    document.getElementById('shop-star-count').textContent = GameState.stars;
  },

  updateAge() {
    document.getElementById('age-display').textContent = GameState.age ? GameState.age + ' лет' : '—';
  },

  renderTask(task) {
    this.currentTask = task;
    const content = document.getElementById('task-content');
    const feedback = document.getElementById('task-feedback');
    feedback.textContent = '';
    feedback.className = '';

    let html = `<div class="task-question">${task.question}</div>`;

    if (task.type === 'letter' || task.type === 'syllable') {
      html += `<div class="task-word">${task.display}</div>`;
    } else if (task.type === 'word') {
      html += `<div class="task-image">${task.emoji}</div>`;
    } else if (task.type === 'sentence') {
      html += `<div class="task-word" style="font-size:28px;letter-spacing:1px;">${task.sentence}</div>`;
      if (task.question.includes('ответь')) {
        html += `<div class="task-question" style="font-size:20px;">${task.answers ? '' : ''}</div>`;
      }
    }

    html += '<div class="answers">';
    task.answers.forEach(answer => {
      html += `<button class="answer-btn" data-answer="${answer}">${answer}</button>`;
    });
    html += '</div>';

    content.innerHTML = html;

    // Добавляем обработчики
    content.querySelectorAll('.answer-btn').forEach(btn => {
      btn.addEventListener('click', () => this.checkAnswer(btn));
    });
  },

  checkAnswer(btn) {
    const answer = btn.dataset.answer;
    const feedback = document.getElementById('task-feedback');

    if (answer === this.currentTask.correct) {
      btn.classList.add('correct');
      feedback.textContent = '✅ Правильно! +1 звезда';
      feedback.className = 'success';
      GameState.addStars(1);
      this.updateStars();

      // Следующее задание через 1.5 секунды
      setTimeout(() => {
        const newTask = TaskGenerator.generate(GameState.age);
        this.renderTask(newTask);
      }, 1500);
    } else {
      btn.classList.add('wrong');
      feedback.textContent = '❌ Попробуй ещё раз!';
      feedback.className = 'error';
      setTimeout(() => {
        btn.classList.remove('wrong');
        feedback.textContent = '';
        feedback.className = '';
      }, 1000);
    }
  },

  renderShop() {
    const items = [
      { id: 'desk', icon: '🪑', name: 'Парта', price: 5, desc: 'Новая парта для класса' },
      { id: 'chair', icon: '💺', name: 'Стул', price: 3, desc: 'Удобный стул' },
      { id: 'board', icon: '📋', name: 'Доска', price: 10, desc: 'Большая доска для классов' }
    ];

    const container = document.getElementById('shop-items');
    container.innerHTML = items.map(item => `
      <div class="shop-item">
        <div class="icon">${item.icon}</div>
        <div class="name">${item.name}</div>
        <div class="price">⭐ ${item.price}</div>
        <div style="font-size:12px;color:#666;margin-bottom:10px;">${item.desc}</div>
        <button data-item="${item.id}" ${GameState.stars < item.price ? 'disabled' : ''}>
          купить
        </button>
      </div>
    `).join('');

    container.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.dataset.item;
        if (GameState.buyUpgrade(item)) {
          this.updateStars();
          this.renderShop();
          alert('✅ Куплено!');
        }
      });
    });
  }
};
