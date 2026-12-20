// Состояние игры
const GameState = {
  stars: 0,
  completedLessons: [],
  currentLesson: 1,
  builtRooms: [],
  furniture: {}, // { roomId: [furnitureId, ...] }
  lessonProgress: {}, // { lessonId: currentTaskIndex }

  load() {
    const saved = localStorage.getItem('wordSeekState_v2');
    if (saved) {
      const data = JSON.parse(saved);
      this.stars = data.stars || 0;
      this.completedLessons = data.completedLessons || [];
      this.currentLesson = data.currentLesson || 1;
      this.builtRooms = data.builtRooms || [];
      this.furniture = data.furniture || {};
      this.lessonProgress = data.lessonProgress || {};
    }
  },

  save() {
    localStorage.setItem('wordSeekState_v2', JSON.stringify({
      stars: this.stars,
      completedLessons: this.completedLessons,
      currentLesson: this.currentLesson,
      builtRooms: this.builtRooms,
      furniture: this.furniture,
      lessonProgress: this.lessonProgress
    }));
  },

  getLessonProgress(lessonId) {
    return this.lessonProgress[lessonId] || 0;
  },

  setLessonProgress(lessonId, progress) {
    this.lessonProgress[lessonId] = progress;
    this.save();
  },

  addStars(n) {
    // Бонус за столовую
    if (this.builtRooms.includes('cafeteria')) {
      n = Math.ceil(n * 1.5);
    }
    // Бонус за библиотеку
    if (this.builtRooms.includes('library')) {
      n += 1;
    }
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

  completeLesson(lessonId) {
    if (!this.completedLessons.includes(lessonId)) {
      this.completedLessons.push(lessonId);
      const lesson = GameData.lessons.find(l => l.id === lessonId);
      if (lesson) {
        this.addStars(lesson.reward);
      }
      // Открываем следующий урок
      if (lessonId === this.currentLesson) {
        this.currentLesson = Math.min(lessonId + 1, GameData.lessons.length);
      }
      // Сбрасываем прогресс урока
      delete this.lessonProgress[lessonId];
      this.save();
      return lesson ? lesson.reward : 0;
    }
    return 0;
  },

  isLessonUnlocked(lessonId) {
    const lesson = GameData.lessons.find(l => l.id === lessonId);
    if (!lesson) return false;
    // Урок доступен если он текущий или уже пройден
    if (lessonId <= this.currentLesson || this.completedLessons.includes(lessonId)) {
      // Проверяем наличие комнаты
      if (lesson.requiredRoom && !this.builtRooms.includes(lesson.requiredRoom)) {
        return false;
      }
      return true;
    }
    return false;
  },

  buildRoom(roomId) {
    const room = GameData.rooms.find(r => r.id === roomId);
    if (!room) return false;
    if (this.builtRooms.includes(roomId)) return false;
    if (this.spendStars(room.cost)) {
      this.builtRooms.push(roomId);
      this.furniture[roomId] = [];
      this.save();
      return true;
    }
    return false;
  },

  buyFurniture(roomId, furnitureId) {
    const item = GameData.furniture.find(f => f.id === furnitureId);
    if (!item || item.room !== roomId) return false;
    if (!this.builtRooms.includes(roomId)) return false;
    if (this.spendStars(item.cost)) {
      if (!this.furniture[roomId]) this.furniture[roomId] = [];
      this.furniture[roomId].push(furnitureId);
      this.save();
      return true;
    }
    return false;
  },

  getRoomFurniture(roomId) {
    return this.furniture[roomId] || [];
  },

  reset() {
    this.stars = 0;
    this.completedLessons = [];
    this.currentLesson = 1;
    this.builtRooms = [];
    this.furniture = {};
    this.save();
  }
};
