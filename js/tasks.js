// Генератор заданий по возрасту
const TaskGenerator = {
  // Данные для заданий
  data: {
    5: {
      letters: ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ё', 'Ж', 'З', 'И', 'Й', 'К', 'Л', 'М', 'Н', 'О', 'П', 'Р', 'С', 'Т', 'У', 'Ф', 'Х', 'Ц', 'Ч', 'Ш', 'Щ', 'Ъ', 'Ы', 'Ь', 'Э', 'Ю', 'Я'],
      syllables: ['ма', 'мо', 'му', 'мы', 'мы', 'па', 'по', 'пу', 'са', 'со', 'су', 'ла', 'ло', 'лу', 'на', 'но', 'ну']
    },
    6: {
      words: [
        { word: 'дом', emoji: '🏠' },
        { word: 'мама', emoji: '👩' },
        { word: 'папа', emoji: '👨' },
        { word: 'кот', emoji: '🐱' },
        { word: 'пёс', emoji: '🐶' },
        { word: 'стол', emoji: '🪑' },
        { word: 'книга', emoji: '📖' },
        { word: 'рука', emoji: '✋' },
        { word: 'нога', emoji: '🦶' },
        { word: 'глаз', emoji: '👁️' },
        { word: 'солнце', emoji: '☀️' },
        { word: 'луна', emoji: '🌙' },
        { word: 'звезда', emoji: '⭐' },
        { word: 'дерево', emoji: '🌳' },
        { word: 'цветок', emoji: '🌸' }
      ]
    },
    7: {
      sentences: [
        'Мама моет раму.',
        'Папа читает книгу.',
        'Кот спит на диване.',
        'Дом стоит на холме.',
        'Дети играют в парке.',
        'Солнце светит ярко.',
        'Птица летит высоко.',
        'Рыба плавает в реке.',
        'Цветок растёт в саду.',
        'Книга лежит на столе.'
      ]
    }
  },

  generate(age) {
    if (age === 5) return this.generateAge5();
    if (age === 6) return this.generateAge6();
    if (age === 7) return this.generateAge7();
    return this.generateAge6();
  },

  generateAge5() {
    const type = Math.random() < 0.5 ? 'letter' : 'syllable';
    if (type === 'letter') {
      const letters = this.data[5].letters;
      const correct = letters[Math.floor(Math.random() * letters.length)];
      const wrong = this.getRandomWrong(letters, correct, 3);
      const answers = this.shuffle([correct, ...wrong]);
      return {
        type: 'letter',
        question: 'Найди букву:',
        display: correct,
        answers: answers,
        correct: correct
      };
    } else {
      const syllables = this.data[5].syllables;
      const correct = syllables[Math.floor(Math.random() * syllables.length)];
      const wrong = this.getRandomWrong(syllables, correct, 3);
      const answers = this.shuffle([correct, ...wrong]);
      return {
        type: 'syllable',
        question: 'Прочитай слог:',
        display: correct,
        answers: answers,
        correct: correct
      };
    }
  },

  generateAge6() {
    const words = this.data[6].words;
    const item = words[Math.floor(Math.random() * words.length)];
    const wrongItems = this.getRandomWrongObjects(words, item, 3);
    const answers = this.shuffle([item.word, ...wrongItems.map(w => w.word)]);
    return {
      type: 'word',
      question: 'Как называется эта картинка?',
      display: item.emoji,
      emoji: item.emoji,
      answers: answers,
      correct: item.word
    };
  },

  generateAge7() {
    const sentences = this.data[7].sentences;
    const correct = sentences[Math.floor(Math.random() * sentences.length)];
    // Для 7 лет: показываем предложение и спрашиваем понимание
    const questions = this.getComprehensionQuestions(correct);
    return {
      type: 'sentence',
      question: 'Прочитай предложение и ответь:',
      display: correct,
      sentence: correct,
      answers: questions.answers,
      correct: questions.correct
    };
  },

  getComprehensionQuestions(sentence) {
    // Простые вопросы на понимание прочитанного
    const lower = sentence.toLowerCase();
    if (lower.includes('мама')) {
      return { question: 'Кто моет раму?', answers: ['Мама', 'Папа', 'Кот', 'Дети'], correct: 'Мама' };
    }
    if (lower.includes('папа')) {
      return { question: 'Кто читает книгу?', answers: ['Папа', 'Мама', 'Кот', 'Рыба'], correct: 'Папа' };
    }
    if (lower.includes('кот')) {
      return { question: 'Где спит кот?', answers: ['На диване', 'В реке', 'На холме', 'В саду'], correct: 'На диване' };
    }
    if (lower.includes('дети')) {
      return { question: 'Где играют дети?', answers: ['В парке', 'В реке', 'В саду', 'На диване'], correct: 'В парке' };
    }
    // По умолчанию
    return { question: 'О чём это предложение?', answers: ['Это интересно', 'Это скучно', 'Не знаю', 'Все варианты'], correct: 'Это интересно' };
  },

  getRandomWrong(arr, correct, count) {
    const wrong = [];
    const filtered = arr.filter(x => x !== correct);
    for (let i = 0; i < count && filtered.length > 0; i++) {
      const idx = Math.floor(Math.random() * filtered.length);
      wrong.push(filtered[idx]);
      filtered.splice(idx, 1);
    }
    return wrong;
  },

  getRandomWrongObjects(arr, correct, count) {
    const wrong = [];
    const filtered = arr.filter(x => x.word !== correct.word);
    for (let i = 0; i < count && filtered.length > 0; i++) {
      const idx = Math.floor(Math.random() * filtered.length);
      wrong.push(filtered[idx]);
      filtered.splice(idx, 1);
    }
    return wrong;
  },

  shuffle(arr) {
    const result = [...arr];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
};
