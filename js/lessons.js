// Генератор заданий для уроков
const LessonGenerator = {
  generate(lessonId) {
    const lesson = GameData.lessons.find(l => l.id === lessonId);
    if (!lesson) return null;

    switch (lesson.type) {
      case 'letters': return this.generateLetters();
      case 'syllables': return this.generateSyllables();
      case 'syllableWords': return this.generateSyllableWords();
      case 'wordPicture': return this.generateWordPicture();
      case 'words': return this.generateWords();
      case 'sentences': return this.generateSentences();
      case 'shortText': return this.generateShortText();
      case 'comprehension': return this.generateComprehension();
      default: return this.generateLetters();
    }
  },

  generateLetters() {
    const letters = GameData.content.letters;
    const correct = letters[Math.floor(Math.random() * letters.length)];
    const wrong = this.getRandomWrong(letters, correct, 3);
    return {
      type: 'choice',
      question: 'Найди букву:',
      display: correct,
      displayType: 'letter',
      answers: this.shuffle([correct, ...wrong]),
      correct: correct
    };
  },

  generateSyllables() {
    const syllables = GameData.content.syllables;
    const correct = syllables[Math.floor(Math.random() * syllables.length)];
    const wrong = this.getRandomWrong(syllables, correct, 3);
    return {
      type: 'choice',
      question: 'Прочитай слог:',
      display: correct,
      displayType: 'syllable',
      answers: this.shuffle([correct, ...wrong]),
      correct: correct
    };
  },

  generateSyllableWords() {
    // Соединяем два слога в слово
    const pairs = [
      { parts: ['ма', 'ша'], word: 'Маша' },
      { parts: ['ма', 'ма'], word: 'мама' },
      { parts: ['па', 'па'], word: 'папа' },
      { parts: ['ко', 'т'], word: 'кот' },
      { parts: ['ло', 'ва'], word: 'лова' },
      { parts: ['со', 'ба'], word: 'соба' },
      { parts: ['ку', 'ро'], word: 'куро' }
    ];
    const item = pairs[Math.floor(Math.random() * pairs.length)];
    const wrongWords = pairs.filter(p => p.word !== item.word)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(p => p.word);
    return {
      type: 'choice',
      question: 'Собери слово из слогов:',
      display: item.parts.join(' + '),
      displayType: 'syllableCombo',
      answers: this.shuffle([item.word, ...wrongWords]),
      correct: item.word
    };
  },

  generateWordPicture() {
    const words = GameData.content.words;
    const item = words[Math.floor(Math.random() * words.length)];
    const wrong = this.getRandomWrongObjects(words, item, 3);
    return {
      type: 'choice',
      question: 'Как называется картинка?',
      display: item.emoji,
      displayType: 'emoji',
      answers: this.shuffle([item.word, ...wrong.map(w => w.word)]),
      correct: item.word
    };
  },

  generateWords() {
    const words = GameData.content.words;
    const item = words[Math.floor(Math.random() * words.length)];
    const wrong = this.getRandomWrongObjects(words, item, 3);
    return {
      type: 'choice',
      question: 'Прочитай слово:',
      display: item.word,
      displayType: 'word',
      hint: item.emoji,
      answers: this.shuffle([item.word, ...wrong.map(w => w.word)]),
      correct: item.word
    };
  },

  generateSentences() {
    const sentences = GameData.content.sentences;
    const correct = sentences[Math.floor(Math.random() * sentences.length)];
    // Вопрос на понимание
    const qa = this.getSentenceQuestion(correct);
    return {
      type: 'choice',
      question: 'Прочитай и ответь:',
      display: correct,
      displayType: 'sentence',
      subQuestion: qa.question,
      answers: qa.answers,
      correct: qa.correct
    };
  },

  generateShortText() {
    const texts = GameData.content.shortTexts;
    const text = texts[Math.floor(Math.random() * texts.length)];
    return {
      type: 'choice',
      question: 'Прочитай текст:',
      display: text,
      displayType: 'text',
      subQuestion: 'О ком или о чём этот текст?',
      answers: ['О семье', 'О природе', 'О спорте', 'О еде'],
      correct: this.guessTextTopic(text)
    };
  },

  generateComprehension() {
    const texts = GameData.content.shortTexts;
    const text = texts[Math.floor(Math.random() * texts.length)];
    const qa = this.getTextComprehension(text);
    return {
      type: 'choice',
      question: 'Прочитай текст и ответь на вопрос:',
      display: text,
      displayType: 'text',
      subQuestion: qa.question,
      answers: qa.answers,
      correct: qa.correct
    };
  },

  getSentenceQuestion(sentence) {
    const lower = sentence.toLowerCase();
    if (lower.includes('мама')) return { question: 'Кто моет раму?', answers: ['Мама', 'Папа', 'Кот', 'Дети'], correct: 'Мама' };
    if (lower.includes('папа')) return { question: 'Кто читает?', answers: ['Папа', 'Мама', 'Кот', 'Рыба'], correct: 'Папа' };
    if (lower.includes('кот')) return { question: 'Где спит кот?', answers: ['На диване', 'В реке', 'На холме', 'В саду'], correct: 'На диване' };
    if (lower.includes('дети')) return { question: 'Где играют?', answers: ['В парке', 'В реке', 'В саду', 'На диване'], correct: 'В парке' };
    return { question: 'О чём предложение?', answers: ['Это интересно', 'Это скучно', 'Не знаю', 'Все варианты'], correct: 'Это интересно' };
  },

  getTextComprehension(text) {
    const lower = text.toLowerCase();
    if (lower.includes('мама') && lower.includes('папа')) {
      return { question: 'Кто читает книгу?', answers: ['Мама', 'Папа', 'Кот', 'Дети'], correct: 'Мама' };
    }
    if (lower.includes('дети') && lower.includes('парк')) {
      return { question: 'Где гуляют дети?', answers: ['В парке', 'В реке', 'В саду', 'Дома'], correct: 'В парке' };
    }
    if (lower.includes('рыба')) {
      return { question: 'Где плавает рыба?', answers: ['В реке', 'В море', 'В бассейне', 'В ванне'], correct: 'В реке' };
    }
    if (lower.includes('цветок')) {
      return { question: 'Кто летит к цветку?', answers: ['Пчела', 'Птица', 'Бабочка', 'Жук'], correct: 'Пчела' };
    }
    return { question: 'О чём текст?', answers: ['О природе', 'О спорте', 'О еде', 'О космосе'], correct: 'О природе' };
  },

  guessTextTopic(text) {
    const lower = text.toLowerCase();
    if (lower.includes('мама') || lower.includes('папа') || lower.includes('дети')) return 'О семье';
    if (lower.includes('рыба') || lower.includes('цветок') || lower.includes('птиц')) return 'О природе';
    return 'О природе';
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
