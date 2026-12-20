// Данные игры: уроки, комнаты, мебель
const GameData = {
  // Уроки в порядке возрастания сложности
  // tasks: количество заданий в уроке
  lessons: [
    {
      id: 1,
      title: 'Буквы',
      description: 'Научись узнавать буквы',
      type: 'letters',
      reward: 5,
      tasks: 5,
      requiredRoom: null
    },
    {
      id: 2,
      title: 'Слоги',
      description: 'Читаем слоги',
      type: 'syllables',
      reward: 8,
      tasks: 5,
      requiredRoom: null
    },
    {
      id: 3,
      title: 'Слоги в слова',
      description: 'Складываем слоги в слова',
      type: 'syllableWords',
      reward: 12,
      tasks: 5,
      requiredRoom: 'classroom1'
    },
    {
      id: 4,
      title: 'Слова с картинками',
      description: 'Назови предмет по картинке',
      type: 'wordPicture',
      reward: 15,
      tasks: 5,
      requiredRoom: 'classroom1'
    },
    {
      id: 5,
      title: 'Слова',
      description: 'Читаем слова без подсказок',
      type: 'words',
      reward: 20,
      tasks: 5,
      requiredRoom: 'classroom1'
    },
    {
      id: 6,
      title: 'Предложения',
      description: 'Читаем простые предложения',
      type: 'sentences',
      reward: 30,
      tasks: 5,
      requiredRoom: 'hall'
    },
    {
      id: 7,
      title: 'Короткий текст',
      description: 'Читаем текст из 2–3 предложений',
      type: 'shortText',
      reward: 50,
      tasks: 3,
      requiredRoom: 'hall'
    },
    {
      id: 8,
      title: 'Чтение с пониманием',
      description: 'Текст и вопросы к нему',
      type: 'comprehension',
      reward: 80,
      tasks: 3,
      requiredRoom: 'hall'
    }
  ],

  // Комнаты школы
  rooms: [
    {
      id: 'classroom1',
      name: 'Классная комната',
      icon: '🏫',
      cost: 20,
      description: 'Открывает уроки 3–5',
      color: '#4a90d9'
    },
    {
      id: 'hall',
      name: 'Актовый зал',
      icon: '🎭',
      cost: 50,
      description: 'Открывает уроки 6–8',
      color: '#9b59b6'
    },
    {
      id: 'cafeteria',
      name: 'Столовая',
      icon: '🍽️',
      cost: 100,
      description: 'Бонус +50% к звёздам',
      color: '#e67e22'
    },
    {
      id: 'library',
      name: 'Библиотека',
      icon: '📚',
      cost: 150,
      description: 'Бонус +1 к награды за урок',
      color: '#27ae60'
    },
    {
      id: 'gym',
      name: 'Спортзал',
      icon: '🏀',
      cost: 200,
      description: 'Школа становится полной!',
      color: '#e74c3c'
    },
    {
      id: 'pool',
      name: 'Бассейн',
      icon: '🏊',
      cost: 500,
      description: 'Мечта каждого ребёнка!',
      color: '#1abc9c'
    }
  ],

  // Мебель для комнат
  furniture: [
    { id: 'desk', name: 'Парта', icon: '🪑', cost: 3, room: 'classroom1' },
    { id: 'chair', name: 'Стул', icon: '💺', cost: 2, room: 'classroom1' },
    { id: 'board', name: 'Доска', icon: '📋', cost: 5, room: 'classroom1' },
    { id: 'teacherDesk', name: 'Стол учителя', icon: '🗄️', cost: 8, room: 'classroom1' },
    { id: 'bookshelf', name: 'Стеллаж', icon: '📚', cost: 10, room: 'library' },
    { id: 'table', name: 'Стол', icon: '🍽️', cost: 5, room: 'cafeteria' },
    { id: 'stage', name: 'Сцена', icon: '🎪', cost: 15, room: 'hall' },
    { id: 'hoop', name: 'Кольцо', icon: '🏀', cost: 10, room: 'gym' },
    { id: 'slide', name: 'Горка', icon: '🛝', cost: 20, room: 'pool' }
  ],

  // Контент для уроков
  content: {
    letters: ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ё', 'Ж', 'З', 'И', 'Й', 'К', 'Л', 'М', 'Н', 'О', 'П', 'Р', 'С', 'Т', 'У', 'Ф', 'Х', 'Ц', 'Ч', 'Ш', 'Щ', 'Ъ', 'Ы', 'Ь', 'Э', 'Ю', 'Я'],
    syllables: ['ма', 'мо', 'му', 'пы', 'пи', 'пе', 'по', 'пу', 'са', 'со', 'су', 'סי', 'ла', 'ло', 'лу', 'на', 'но', 'ну', 'ры', 'ри', 'ре', 'ро', 'ру'],
    words: [
      { word: 'дом', emoji: '🏠' },
      { word: 'кот', emoji: '🐱' },
      { word: 'пёс', emoji: '🐶' },
      { word: 'мама', emoji: '👩' },
      { word: 'папа', emoji: '👨' },
      { word: 'стол', emoji: '🪑' },
      { word: 'книга', emoji: '📖' },
      { word: 'рука', emoji: '✋' },
      { word: 'нога', emoji: '🦶' },
      { word: 'глаз', emoji: '👁️' },
      { word: 'солнце', emoji: '☀️' },
      { word: 'луна', emoji: '🌙' },
      { word: 'звезда', emoji: '⭐' },
      { word: 'дерево', emoji: '🌳' },
      { word: 'цветок', emoji: '🌸' },
      { word: 'рыба', emoji: '🐟' },
      { word: 'птица', emoji: '🐦' },
      { word: 'яблоко', emoji: '🍎' },
      { word: 'хлеб', emoji: '🍞' },
      { word: 'молоко', emoji: '🥛' }
    ],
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
      'Книга лежит на столе.',
      'Машина едет по дороге.',
      'Ребёнок рисует картинку.'
    ],
    shortTexts: [
      'Мама читает книгу. Папа смотрит телевизор. Кот спит на диване.',
      'Дети гуляют в парке. Солнце светит ярко. Птицы поют весело.',
      'Рыба плавает в реке. Вода чистая. Рыба радуется жизни.',
      'Цветок растёт в саду. Он большой и красивый. Пчела летит к нему.'
    ]
  }
};
