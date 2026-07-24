// ========== БАНК ВОПРОСОВ ==========
const questionBank = [

  // ── ЧИСЛОВЫЕ ПОСЛЕДОВАТЕЛЬНОСТИ ──
  {
    category: "Числа",
    text: "Продолжите ряд: 2, 4, 8, 16, ?",
    options: ["24", "32", "30", "20"],
    answer: 1
  },
  {
    category: "Числа",
    text: "Какое число пропущено: 3, 6, 11, 18, ?",
    options: ["25", "27", "26", "24"],
    answer: 1
  },
  {
    category: "Числа",
    text: "Продолжите ряд: 1, 1, 2, 3, 5, 8, ?",
    options: ["12", "13", "11", "15"],
    answer: 1
  },
  {
    category: "Числа",
    text: "Найдите закономерность: 100, 50, 25, ?",
    options: ["10", "15", "12.5", "5"],
    answer: 2
  },
  {
    category: "Числа",
    text: "Продолжите ряд: 1, 4, 9, 16, 25, ?",
    options: ["30", "36", "49", "32"],
    answer: 1
  },
  {
    category: "Числа",
    text: "Следующее число: 5, 10, 20, 40, ?",
    options: ["60", "70", "80", "100"],
    answer: 2
  },
  {
    category: "Числа",
    text: "Продолжите: 0, 3, 8, 15, 24, ?",
    options: ["30", "33", "35", "36"],
    answer: 2
  },
  {
    category: "Числа",
    text: "Ряд: 2, 5, 10, 17, 26, ?",
    options: ["35", "36", "37", "38"],
    answer: 2
  },
  {
    category: "Числа",
    text: "Продолжите: 3, 9, 27, 81, ?",
    options: ["162", "243", "256", "219"],
    answer: 1
  },
  {
    category: "Числа",
    text: "Какое число пропущено: 7, 14, 28, ?, 112",
    options: ["42", "56", "48", "60"],
    answer: 1
  },

  // ── ЛОГИКА ──
  {
    category: "Логика",
    text: "Все кошки — животные. Мурка — кошка. Что верно?",
    options: ["Мурка — не животное", "Мурка — животное", "Все животные — кошки", "Мурка — собака"],
    answer: 1
  },
  {
    category: "Логика",
    text: "Если A > B и B > C, то какое утверждение верно?",
    options: ["C > A", "A > C", "A = C", "C > B"],
    answer: 1
  },
  {
    category: "Логика",
    text: "В понедельник через 3 дня — какой день?",
    options: ["Среда", "Четверг", "Пятница", "Суббота"],
    answer: 1
  },
  {
    category: "Логика",
    text: "Петя старше Васи, Вася старше Коли. Кто самый младший?",
    options: ["Петя", "Вася", "Коля", "Нельзя определить"],
    answer: 2
  },
  {
    category: "Логика",
    text: "Если все А есть Б, и все Б есть В, то верно ли, что все А есть В?",
    options: ["Да", "Нет", "Иногда", "Недостаточно данных"],
    answer: 0
  },
  {
    category: "Логика",
    text: "На столе лежат 3 красных и 5 синих шаров. Сколько шаров нужно взять вслепую, чтобы гарантированно получить 2 одного цвета?",
    options: ["2", "3", "4", "5"],
    answer: 1
  },
  {
    category: "Логика",
    text: "Что идёт после секунды, минуты, часа?",
    options: ["Сутки", "Неделя", "День", "Месяц"],
    answer: 0
  },
  {
    category: "Логика",
    text: "Если переставить буквы в слове «КИНО», можно получить:",
    options: ["НОКИ", "ИНОК", "КОИН", "Все варианты верны"],
    answer: 3
  },
  {
    category: "Логика",
    text: "Улитка поднимается по шесту: днём 3 м вверх, ночью 1 м вниз. Шест 10 м. За сколько дней доберётся до вершины?",
    options: ["4", "5", "6", "7"],
    answer: 1
  },
  {
    category: "Логика",
    text: "Какое утверждение всегда верно?",
    options: ["Все птицы летают", "Квадрат имеет 4 равные стороны", "Все рыбы живут в море", "Все деревья зелёные"],
    answer: 1
  },

  // ── ЛИШНЕЕ СЛОВО / КЛАССИФИКАЦИЯ ──
  {
    category: "Классификация",
    text: "Какое слово лишнее: яблоко, груша, огурец, слива?",
    options: ["яблоко", "груша", "огурец", "слива"],
    answer: 2
  },
  {
    category: "Классификация",
    text: "Лишнее слово: кошка, собака, орёл, хомяк?",
    options: ["кошка", "собака", "орёл", "хомяк"],
    answer: 2
  },
  {
    category: "Классификация",
    text: "Что лишнее: скрипка, гитара, барабан, пианино?",
    options: ["скрипка", "гитара", "барабан", "пианино"],
    answer: 2
  },
  {
    category: "Классификация",
    text: "Лишнее: Москва, Париж, Лондон, Сена?",
    options: ["Москва", "Париж", "Лондон", "Сена"],
    answer: 3
  },
  {
    category: "Классификация",
    text: "Что лишнее: роза, тюльпан, ромашка, берёза?",
    options: ["роза", "тюльпан", "ромашка", "берёза"],
    answer: 3
  },
  {
    category: "Классификация",
    text: "Лишнее слово: читать, бежать, красивый, прыгать?",
    options: ["читать", "бежать", "красивый", "прыгать"],
    answer: 2
  },
  {
    category: "Классификация",
    text: "Что лишнее: треугольник, квадрат, пятиугольник, шар?",
    options: ["треугольник", "квадрат", "пятиугольник", "шар"],
    answer: 3
  },

  // ── МАТЕМАТИКА ──
  {
    category: "Математика",
    text: "Если у Ани в 3 раза больше яблок, чем у Вани, а у Вани 7 яблок — сколько у Ани?",
    options: ["10", "21", "14", "24"],
    answer: 1
  },
  {
    category: "Математика",
    text: "Поезд едет 120 км/ч. Сколько км он проедет за 2.5 часа?",
    options: ["250", "300", "280", "240"],
    answer: 1
  },
  {
    category: "Математика",
    text: "Площадь квадрата со стороной 7 см равна:",
    options: ["14 см²", "28 см²", "49 см²", "21 см²"],
    answer: 2
  },
  {
    category: "Математика",
    text: "Чему равно 15% от 200?",
    options: ["20", "25", "30", "35"],
    answer: 2
  },
  {
    category: "Математика",
    text: "Сумма углов треугольника равна:",
    options: ["90°", "180°", "270°", "360°"],
    answer: 1
  },
  {
    category: "Математика",
    text: "Если x + 5 = 12, чему равен x?",
    options: ["5", "6", "7", "8"],
    answer: 2
  },
  {
    category: "Математика",
    text: "Сколько секунд в одном часе?",
    options: ["360", "600", "3600", "1440"],
    answer: 2
  },
  {
    category: "Математика",
    text: "Два числа в сумме дают 50, одно из них 18. Чему равно второе?",
    options: ["28", "30", "32", "38"],
    answer: 2
  },
  {
    category: "Математика",
    text: "Как называется число, на которое делят?",
    options: ["Делимое", "Делитель", "Частное", "Остаток"],
    answer: 1
  },

  // ── АНАЛОГИИ ──
  {
    category: "Аналогии",
    text: "Книга : страница = дерево : ?",
    options: ["лес", "ветка", "корень", "лист"],
    answer: 3
  },
  {
    category: "Аналогии",
    text: "Врач : больница = учитель : ?",
    options: ["урок", "школа", "знания", "ученик"],
    answer: 1
  },
  {
    category: "Аналогии",
    text: "Рыба : вода = птица : ?",
    options: ["гнездо", "небо", "дерево", "перья"],
    answer: 1
  },
  {
    category: "Аналогии",
    text: "Нож : резать = кисть : ?",
    options: ["рисовать", "мыть", "красить", "чинить"],
    answer: 0
  },
  {
    category: "Аналогии",
    text: "Холодный : горячий = тёмный : ?",
    options: ["ночь", "светлый", "яркий", "белый"],
    answer: 1
  },
  {
    category: "Аналогии",
    text: "Глаз : видеть = ухо : ?",
    options: ["слышать", "нюхать", "думать", "ощущать"],
    answer: 0
  },
  {
    category: "Аналогии",
    text: "Автомобиль : бензин = человек : ?",
    options: ["работа", "воздух", "еда", "сон"],
    answer: 2
  },
  {
    category: "Аналогии",
    text: "Слова : словарь = ноты : ?",
    options: ["музыка", "партитура", "инструмент", "концерт"],
    answer: 1
  },

  // ── ПРОСТРАНСТВЕННОЕ МЫШЛЕНИЕ ──
  {
    category: "Пространство",
    text: "Куб разрезан на 27 равных кубиков. Сколько кубиков внутри (не касаются граней)?",
    options: ["0", "1", "6", "8"],
    answer: 1
  },
  {
    category: "Пространство",
    text: "Сколько граней у куба?",
    options: ["4", "6", "8", "12"],
    answer: 1
  },
  {
    category: "Пространство",
    text: "Если повернуть букву «Р» на 180°, что получится?",
    options: ["d", "q", "p", "b"],
    answer: 1
  },
  {
    category: "Пространство",
    text: "Сколько рёбер у тетраэдра (правильного)?",
    options: ["4", "6", "8", "12"],
    answer: 1
  },
  {
    category: "Пространство",
    text: "Вы смотрите на север и поворачиваетесь направо на 90°, затем ещё раз на 90°. Куда вы смотрите?",
    options: ["Север", "Восток", "Юг", "Запад"],
    answer: 2
  },

  // ── ПАМЯТЬ И ВНИМАНИЕ ──
  {
    category: "Внимание",
    text: "Сколько букв «А» в слове «АБРАКАДАБРА»?",
    options: ["3", "4", "5", "6"],
    answer: 2
  },
  {
    category: "Внимание",
    text: "В слове «ПРОГРАММИРОВАНИЕ» сколько букв?",
    options: ["14", "15", "16", "17"],
    answer: 2
  },
  {
    category: "Внимание",
    text: "Если зачеркнуть каждую вторую букву в «АББВГД», что останется?",
    options: ["АВД", "ААГ", "АБГ", "АВГ"],
    answer: 0
  },

  // ── ОБЩИЕ ЗНАНИЯ / ЭРУДИЦИЯ ──
  {
    category: "Эрудиция",
    text: "Какая планета ближайшая к Солнцу?",
    options: ["Венера", "Земля", "Меркурий", "Марс"],
    answer: 2
  },
  {
    category: "Эрудиция",
    text: "Сколько цветов в радуге?",
    options: ["5", "6", "7", "8"],
    answer: 2
  },
  {
    category: "Эрудиция",
    text: "Из чего состоит воздух преимущественно?",
    options: ["Кислород", "Углекислый газ", "Азот", "Водород"],
    answer: 2
  },
  {
    category: "Эрудиция",
    text: "Сколько букв в русском алфавите?",
    options: ["30", "32", "33", "36"],
    answer: 2
  },
  {
    category: "Эрудиция",
    text: "Какой орган отвечает за перекачку крови?",
    options: ["Лёгкие", "Печень", "Сердце", "Почки"],
    answer: 2
  },
  {
    category: "Эрудиция",
    text: "Что изучает астрономия?",
    options: ["Живые организмы", "Небесные тела", "Химические реакции", "Горные породы"],
    answer: 1
  },
  {
    category: "Эрудиция",
    text: "Сколько континентов на Земле?",
    options: ["5", "6", "7", "8"],
    answer: 2
  },
  {
    category: "Эрудиция",
    text: "Какой металл является жидким при комнатной температуре?",
    options: ["Алюминий", "Ртуть", "Свинец", "Олово"],
    answer: 1
  },
  {
    category: "Эрудиция",
    text: "Какой учёный открыл закон всемирного тяготения?",
    options: ["Эйнштейн", "Ньютон", "Галилей", "Кеплер"],
    answer: 1
  },
  {
    category: "Эрудиция",
    text: "Как называется наука о растениях?",
    options: ["Зоология", "Ботаника", "Экология", "Анатомия"],
    answer: 1
  },

  // ── ЯЗЫК И СЛОВА ──
  {
    category: "Язык",
    text: "Антоним слова «щедрый» — это:",
    options: ["добрый", "богатый", "жадный", "бедный"],
    answer: 2
  },
  {
    category: "Язык",
    text: "Синоним слова «смелый» — это:",
    options: ["трусливый", "храбрый", "осторожный", "слабый"],
    answer: 1
  },
  {
    category: "Язык",
    text: "Какое слово образовано неправильно?",
    options: ["бегун", "плавец", "прыгун", "певец"],
    answer: 1
  },
  {
    category: "Язык",
    text: "Что такое омонимы?",
    options: [
      "Слова с одинаковым значением",
      "Слова с противоположным значением",
      "Слова одинаковые по звучанию, но разные по смыслу",
      "Слова одного корня"
    ],
    answer: 2
  }
];

// ========== ВЫБОРКА ВОПРОСОВ НА ТЕСТ ==========
const QUESTIONS_PER_TEST = 15;

function getRandomQuestions() {
  // Перемешиваем массив (Fisher-Yates)
  const pool = [...questionBank];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, QUESTIONS_PER_TEST);
}

let questions = [];

// ========== СОСТОЯНИЕ ==========
let currentQuestion = 0;
let score = 0;
let answers = [];
let timerInterval = null;
let startTime = null;
let elapsedSeconds = 0;
let answered = false;

// ========== СТАРТ ==========
function startTest() {
  currentQuestion = 0;
  score = 0;
  answers = [];
  elapsedSeconds = 0;
  answered = false;

  questions = getRandomQuestions(); // новый случайный набор каждый раз

  showScreen('test-screen');
  startTime = Date.now();
  timerInterval = setInterval(updateTimer, 1000);
  renderQuestion();
}

// ========== ТАЙМЕР ==========
function updateTimer() {
  elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
  const m = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
  const s = String(elapsedSeconds % 60).padStart(2, '0');
  document.getElementById('timer').textContent = `⏱ ${m}:${s}`;
}

// ========== РЕНДЕР ВОПРОСА ==========
function renderQuestion() {
  answered = false;
  const q = questions[currentQuestion];
  const total = questions.length;
  const letters = ['A', 'B', 'C', 'D'];

  document.getElementById('question-counter').textContent =
    `Вопрос ${currentQuestion + 1} из ${total}`;

  const pct = (currentQuestion / total) * 100;
  document.getElementById('progress-fill').style.width = pct + '%';

  document.getElementById('question-text').textContent = q.text;

  // Категория
  let catEl = document.getElementById('question-category');
  if (!catEl) {
    catEl = document.createElement('span');
    catEl.id = 'question-category';
    catEl.className = 'question-category';
    document.getElementById('question-text').before(catEl);
  }
  catEl.textContent = q.category;

  const optionsEl = document.getElementById('options');
  optionsEl.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.setAttribute('aria-label', `Вариант ${letters[i]}: ${opt}`);
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;
    btn.onclick = () => selectAnswer(i, btn);
    optionsEl.appendChild(btn);
  });

  const nextBtn = document.getElementById('next-btn');
  nextBtn.disabled = true;
  nextBtn.textContent = currentQuestion < total - 1 ? 'Следующий →' : 'Завершить тест';

  // Анимация карточки
  const card = document.getElementById('question-card');
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = 'fadeIn 0.35s ease';
}

// ========== ВЫБОР ОТВЕТА ==========
function selectAnswer(index, btn) {
  if (answered) return;
  answered = true;

  const q = questions[currentQuestion];
  const allOptions = document.querySelectorAll('.option');

  allOptions.forEach(o => o.classList.add('disabled'));
  allOptions.forEach(o => o.onclick = null);

  if (index === q.answer) {
    btn.classList.add('correct');
    score++;
  } else {
    btn.classList.add('wrong');
    allOptions[q.answer].classList.add('correct');
  }

  answers.push(index === q.answer);
  document.getElementById('next-btn').disabled = false;
}

// ========== СЛЕДУЮЩИЙ ВОПРОС ==========
function nextQuestion() {
  if (!answered) return;
  currentQuestion++;

  if (currentQuestion >= questions.length) {
    finishTest();
  } else {
    renderQuestion();
  }
}

// ========== ФИНИШ ==========
function finishTest() {
  clearInterval(timerInterval);

  const total = questions.length;
  const correct = score;
  const wrong = total - correct;

  // Формула IQ (условная, нормализованная)
  const ratio = correct / total;
  const iq = Math.round(70 + ratio * 75);

  // Уровень
  let title, desc;
  if (iq >= 140) {
    title = "🌟 Гений";
    desc = "Исключительные интеллектуальные способности. Вы входите в топ 0.1% населения по результатам теста.";
  } else if (iq >= 125) {
    title = "🏆 Высокий интеллект";
    desc = "Отличные аналитические способности. Вы легко справляетесь со сложными задачами и нестандартным мышлением.";
  } else if (iq >= 110) {
    title = "✨ Выше среднего";
    desc = "Хорошие интеллектуальные способности. Вы быстро обучаетесь и хорошо справляетесь с логическими задачами.";
  } else if (iq >= 90) {
    title = "👍 Средний уровень";
    desc = "Нормальный уровень интеллекта. Большинство людей попадает именно в эту категорию.";
  } else if (iq >= 80) {
    title = "📚 Ниже среднего";
    desc = "Есть пространство для роста. Регулярная практика логических задач поможет улучшить результаты.";
  } else {
    title = "💪 Начальный уровень";
    desc = "Не расстраивайтесь! IQ — не приговор. Тренируйте логику, читайте и пробуйте снова.";
  }

  // Форматирование времени
  const m = Math.floor(elapsedSeconds / 60);
  const s = elapsedSeconds % 60;
  const timeStr = m > 0 ? `${m}м ${s}с` : `${s}с`;

  // Заполняем экран результата
  document.getElementById('iq-number').textContent = iq;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-description').textContent = desc;
  document.getElementById('correct-count').textContent = correct;
  document.getElementById('wrong-count').textContent = wrong;
  document.getElementById('time-spent').textContent = timeStr;

  // Шкала: от 70 до 145+, маркер
  const minIQ = 70, maxIQ = 145;
  const clampedIQ = Math.min(Math.max(iq, minIQ), maxIQ);
  const pct = ((clampedIQ - minIQ) / (maxIQ - minIQ)) * 100;
  document.getElementById('scale-fill').style.width = pct + '%';

  // Цвет круга по уровню
  const circle = document.getElementById('iq-circle');
  if (iq >= 125) {
    circle.style.background = 'linear-gradient(135deg, #f59e0b, #ef4444)';
  } else if (iq >= 110) {
    circle.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
  } else if (iq >= 90) {
    circle.style.background = 'linear-gradient(135deg, #7c3aed, #a855f7)';
  } else {
    circle.style.background = 'linear-gradient(135deg, #3b82f6, #6366f1)';
  }

  showScreen('result-screen');

  // Анимация маркера с задержкой
  setTimeout(() => {
    document.getElementById('scale-marker').style.left = pct + '%';
  }, 100);
}

// ========== РЕСТАРТ ==========
function restartTest() {
  showScreen('start-screen');
}

// ========== ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ ==========
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
