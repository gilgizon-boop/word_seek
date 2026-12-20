// Отрисовка интерфейса
const UI = {
  currentTask: null,
  currentLessonId: null,

  showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
  },

  updateStars() {
    const count = GameState.stars;
    document.getElementById('star-count').textContent = count;
    document.getElementById('lessons-star-count').textContent = count;
    document.getElementById('task-star-count').textContent = count;
    document.getElementById('build-star-count').textContent = count;
    document.getElementById('editor-star-count').textContent = count;
  },

  // ===== ЭКРАН ШКОЛЫ =====
  renderSchool() {
    const map = document.getElementById('school-map');
    if (GameState.builtRooms.length === 0) {
      map.innerHTML = '<div class="empty-school">🏗️ Твоя школа пока пуста.<br>Построй первую комнату!</div>';
      return;
    }

    map.innerHTML = GameState.builtRooms.map(roomId => {
      const room = GameData.rooms.find(r => r.id === roomId);
      const furniture = GameState.getRoomFurniture(roomId);
      const placedCount = furniture.filter(f => f.x !== -1).length;

      return `
        <div class="room-card clickable" style="border-color: ${room.color}" data-room="${roomId}">
          <div class="room-icon">${room.icon}</div>
          <div class="room-name">${room.name}</div>
          <div class="room-furniture">${placedCount > 0 ? `🪑 ${placedCount} предметов` : 'пусто — кликните, чтобы расставить'}</div>
        </div>
      `;
    }).join('');

    map.querySelectorAll('.room-card.clickable').forEach(card => {
      card.addEventListener('click', () => {
        RoomEditor.open(card.dataset.room);
      });
    });
  },

  // ===== ЭКРАН УРОКОВ =====
  renderLessons() {
    const list = document.getElementById('lessons-list');
    list.innerHTML = GameData.lessons.map(lesson => {
      const unlocked = GameState.isLessonUnlocked(lesson.id);
      const completed = GameState.completedLessons.includes(lesson.id);
      const isCurrent = lesson.id === GameState.currentLesson;

      let cardClass = 'lesson-card';
      if (completed) cardClass += ' completed';
      if (!unlocked) cardClass += ' locked';

      const lockIcon = !unlocked ? '<span class="lesson-lock">🔒</span>' :
        completed ? '<span>✅</span>' : '';

      const roomReq = lesson.requiredRoom && !GameState.builtRooms.includes(lesson.requiredRoom)
        ? `<div class="lesson-desc" style="color:#f44336;">Требуется: ${GameData.rooms.find(r => r.id === lesson.requiredRoom)?.name}</div>`
        : '';

      // Прогресс незавершённого урока
      const progress = GameState.getLessonProgress(lesson.id);
      const progressInfo = !completed && progress > 0
        ? `<div class="lesson-desc" style="color:#4a90d9;">Прогресс: ${progress}/${lesson.tasks}</div>`
        : '';

      return `
        <div class="${cardClass}" data-lesson="${lesson.id}">
          <div class="lesson-number">${lesson.id}</div>
          <div class="lesson-info">
            <div class="lesson-title">${lesson.title}</div>
            <div class="lesson-desc">${lesson.description}</div>
            ${roomReq}
            ${progressInfo}
          </div>
          <div class="lesson-reward">⭐ ${lesson.reward}</div>
          ${lockIcon}
        </div>
      `;
    }).join('');

    list.querySelectorAll('.lesson-card:not(.locked)').forEach(card => {
      card.addEventListener('click', () => {
        const lessonId = parseInt(card.dataset.lesson);
        this.startLesson(lessonId);
      });
    });
  },

  // ===== ЭКРАН ЗADАНИЯ =====
  startLesson(lessonId) {
    this.currentLessonId = lessonId;
    const lesson = GameData.lessons.find(l => l.id === lessonId);
    document.getElementById('task-title').textContent = `Урок ${lesson.id}: ${lesson.title}`;

    // Продолжаем с сохранённого прогресса или с начала
    const savedProgress = GameState.getLessonProgress(lessonId);
    this.currentTaskIndex = savedProgress;
    this.totalTasks = lesson.tasks;

    this.loadNextTask();
    this.showScreen('task-screen');
    this.updateStars();
  },

  loadNextTask() {
    const task = LessonGenerator.generate(this.currentLessonId);
    this.currentTask = task;
    this.renderTask(task);
    this.updateProgress();
  },

  updateProgress() {
    const progressBar = document.getElementById('task-progress');
    const progressText = document.getElementById('task-progress-text');
    if (progressBar && progressText) {
      const percent = (this.currentTaskIndex / this.totalTasks) * 100;
      progressBar.style.width = percent + '%';
      progressText.textContent = `Задание ${this.currentTaskIndex + 1} из ${this.totalTasks}`;
    }
  },

  renderTask(task) {
    const content = document.getElementById('task-content');
    const feedback = document.getElementById('task-feedback');
    feedback.textContent = '';
    feedback.className = 'task-feedback';

    let html = `<div class="task-question">${task.question}</div>`;
    html += '<div class="task-display ' + task.displayType + '">' + task.display + '</div>';

    if (task.hint) {
      html += `<div class="task-hint">${task.hint}</div>`;
    }
    if (task.subQuestion) {
      html += `<div class="task-subquestion">${task.subQuestion}</div>`;
    }

    html += '<div class="answers">';
    task.answers.forEach(answer => {
      html += `<button class="answer-btn" data-answer="${answer}">${answer}</button>`;
    });
    html += '</div>';

    content.innerHTML = html;

    content.querySelectorAll('.answer-btn').forEach(btn => {
      btn.addEventListener('click', () => this.checkAnswer(btn));
    });
  },

  checkAnswer(btn) {
    const answer = btn.dataset.answer;
    const feedback = document.getElementById('task-feedback');

    if (answer === this.currentTask.correct) {
      btn.classList.add('correct');
      feedback.textContent = '✅ Правильно!';
      feedback.className = 'task-feedback success';

      setTimeout(() => {
        // Следующее задание или завершение урока
        this.currentTaskIndex++;
        GameState.setLessonProgress(this.currentLessonId, this.currentTaskIndex);

        if (this.currentTaskIndex >= this.totalTasks) {
          // Урок завершён!
          const reward = GameState.completeLesson(this.currentLessonId);
          this.updateStars();
          feedback.textContent = `🎉 Урок пройден! +${reward} ⭐`;
          feedback.className = 'task-feedback success';

          setTimeout(() => {
            this.showScreen('lessons-screen');
            this.renderLessons();
            this.updateStars();
          }, 2000);
        } else {
          // Загружаем следующее задание
          this.loadNextTask();
        }
      }, 800);
    } else {
      btn.classList.add('wrong');
      feedback.textContent = '❌ Попробуй ещё!';
      feedback.className = 'task-feedback error';
      setTimeout(() => {
        btn.classList.remove('wrong');
        feedback.textContent = '';
        feedback.className = 'task-feedback';
      }, 1000);
    }
  },

  // ===== ЭКРАН СТРОИТЕЛЬСТВА =====
  renderBuild() {
    // Комнаты
    const roomsList = document.getElementById('rooms-list');
    roomsList.innerHTML = GameData.rooms.map(room => {
      const built = GameState.builtRooms.includes(room.id);
      const canAfford = GameState.stars >= room.cost;

      let cardClass = 'build-card';
      if (built) cardClass += ' built';
      if (!built && !canAfford) cardClass += ' cant-afford';

      return `
        <div class="${cardClass}">
          <div class="build-icon">${room.icon}</div>
          <div class="build-name">${room.name}</div>
          <div class="build-desc">${room.description}</div>
          <div class="build-price">⭐ ${room.cost}</div>
          ${built
            ? '<button class="build-btn built-label" disabled>✓ Построено</button>'
            : `<button class="build-btn" data-room="${room.id}" ${!canAfford ? 'disabled' : ''}>Построить</button>`
          }
        </div>
      `;
    }).join('');

    roomsList.querySelectorAll('.build-btn[data-room]').forEach(btn => {
      btn.addEventListener('click', () => {
        const roomId = btn.dataset.room;
        if (GameState.buildRoom(roomId)) {
          this.updateStars();
          this.renderBuild();
          this.renderSchool();
          alert('🏗️ Комната построена!');
        }
      });
    });

    // Мебель
    const furnitureList = document.getElementById('furniture-list');
    furnitureList.innerHTML = GameData.furniture.map(item => {
      const roomBuilt = GameState.builtRooms.includes(item.room);
      const canAfford = GameState.stars >= item.cost;
      const room = GameData.rooms.find(r => r.id === item.room);

      let cardClass = 'build-card';
      if (!roomBuilt) cardClass += ' cant-afford';
      if (roomBuilt && !canAfford) cardClass += ' cant-afford';

      return `
        <div class="${cardClass}">
          <div class="build-icon">${item.icon}</div>
          <div class="build-name">${item.name}</div>
          <div class="build-desc">${room ? room.name : ''}</div>
          <div class="build-price">⭐ ${item.cost}</div>
          <button class="build-btn" data-furniture="${item.id}" data-room-id="${item.room}"
            ${!roomBuilt || !canAfford ? 'disabled' : ''}>
            ${!roomBuilt ? 'Нужна комната' : 'Купить'}
          </button>
        </div>
      `;
    }).join('');

    furnitureList.querySelectorAll('.build-btn[data-furniture]').forEach(btn => {
      btn.addEventListener('click', () => {
        const furnitureId = btn.dataset.furniture;
        const roomId = btn.dataset.roomId;
        if (GameState.buyFurniture(roomId, furnitureId)) {
          this.updateStars();
          this.renderBuild();
          this.renderSchool();
          alert('✅ Куплено!');
        }
      });
    });
  }
};
