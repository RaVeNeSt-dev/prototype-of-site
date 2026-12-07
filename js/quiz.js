/* Профориентационный тест IT-компас */
(() => {
  "use strict";

  const questions = [
    {
      title: "Какой проект тебе было бы интереснее создать?",
      answers: [
        { text: "Сайт или приложение, которое решает повседневную задачу", scores: { dev: 2, design: 1 } },
        { text: "Красивый и понятный интерфейс для пользователей", scores: { design: 2, management: 1 } },
        { text: "Исследование с графиками и интересными выводами", scores: { analytics: 2, dev: 1 } },
        { text: "Сервис, в котором всё работает надёжно и без ошибок", scores: { qa: 2, infrastructure: 1 } }
      ]
    },
    {
      title: "Что тебе больше нравится делать в свободное время?",
      answers: [
        { text: "Разбираться, как устроены приложения и техника", scores: { dev: 2, infrastructure: 1 } },
        { text: "Рисовать, оформлять, подбирать цвета и сочетания", scores: { design: 2 } },
        { text: "Сравнивать факты, искать закономерности и объяснения", scores: { analytics: 2 } },
        { text: "Обсуждать идеи, объединять людей и планировать", scores: { management: 2, design: 1 } }
      ]
    },
    {
      title: "Представь, что в приложении нашли проблему. Что сделаешь сначала?",
      answers: [
        { text: "Попробую понять причину и исправить код", scores: { dev: 2, infrastructure: 1 } },
        { text: "Проверю разные сценарии и точно опишу ошибку", scores: { qa: 2, analytics: 1 } },
        { text: "Выясню, как проблема влияет на пользователей", scores: { design: 1, management: 2 } },
        { text: "Соберу данные о проблеме и найду закономерности", scores: { analytics: 2, qa: 1 } }
      ]
    },
    {
      title: "Какая задача кажется тебе самой увлекательной?",
      answers: [
        { text: "Придумать алгоритм и заставить его работать", scores: { dev: 2 } },
        { text: "Сделать сложную информацию простой и наглядной", scores: { design: 1, analytics: 2 } },
        { text: "Организовать работу команды и распределить задачи", scores: { management: 2 } },
        { text: "Найти слабые места и проверить все детали", scores: { qa: 2, infrastructure: 1 } }
      ]
    },
    {
      title: "Что для тебя важнее всего в цифровом продукте?",
      answers: [
        { text: "Чтобы он был функциональным и быстрым", scores: { dev: 2, infrastructure: 1 } },
        { text: "Чтобы им было приятно и удобно пользоваться", scores: { design: 2 } },
        { text: "Чтобы решения опирались на факты и цифры", scores: { analytics: 2 } },
        { text: "Чтобы команда понимала общую цель и двигалась к ней", scores: { management: 2 } }
      ]
    },
    {
      title: "Как ты обычно подходишь к новой сложной задаче?",
      answers: [
        { text: "Разбиваю её на шаги и ищу техническое решение", scores: { dev: 2, infrastructure: 1 } },
        { text: "Сначала изучаю, кому и для чего это нужно", scores: { design: 1, management: 2 } },
        { text: "Собираю информацию, сравниваю варианты", scores: { analytics: 2 } },
        { text: "Проверяю возможные ошибки и исключения", scores: { qa: 2 } }
      ]
    },
    {
      title: "С какими инструментами тебе хотелось бы поэкспериментировать?",
      answers: [
        { text: "Редактор кода и языки программирования", scores: { dev: 2 } },
        { text: "Графические редакторы и инструменты прототипирования", scores: { design: 2 } },
        { text: "Таблицы, базы данных и инструменты визуализации", scores: { analytics: 2 } },
        { text: "Системы управления задачами и командные доски", scores: { management: 2 } }
      ]
    },
    {
      title: "Какую роль ты чаще выбираешь в командной работе?",
      answers: [
        { text: "Создаю техническую часть и помогаю решить сложные задачи", scores: { dev: 2, infrastructure: 1 } },
        { text: "Предлагаю идеи и думаю о том, как всё будет выглядеть", scores: { design: 2 } },
        { text: "Слежу за планом, сроками и договорённостями", scores: { management: 2 } },
        { text: "Проверяю результат и замечаю то, что упустили другие", scores: { qa: 2, analytics: 1 } }
      ]
    },
    {
      title: "Что тебе интереснее узнать глубже?",
      answers: [
        { text: "Как устроены программы, сайты и серверы", scores: { dev: 1, infrastructure: 2 } },
        { text: "Как люди воспринимают интерфейсы и информацию", scores: { design: 2, management: 1 } },
        { text: "Как данные помогают предсказывать события", scores: { analytics: 2 } },
        { text: "Как выстроить процессы и улучшить совместную работу", scores: { management: 2 } }
      ]
    },
    {
      title: "Какой результат работы принёс бы тебе больше удовлетворения?",
      answers: [
        { text: "Рабочий продукт, который я написал(а) сам(а)", scores: { dev: 2 } },
        { text: "Интерфейс, который стал понятнее и удобнее", scores: { design: 2 } },
        { text: "Открытие, подтверждённое анализом данных", scores: { analytics: 2 } },
        { text: "Надёжная система или слаженная работа команды", scores: { infrastructure: 1, qa: 1, management: 1 } }
      ]
    }
  ];

  const directions = {
    dev: {
      profession: "frontend",
      title: "Frontend-разработчик",
      description: "Ты можешь получить удовольствие от создания сайтов и веб-приложений: превращать идеи в работающие интерфейсы, продумывать логику и видеть результат прямо в браузере.",
      reason: "В ответах часто встречались интерес к устройству программ, техническим задачам и желанию создавать работающие продукты. Попробуй HTML, CSS и JavaScript — они помогут проверить этот интерес на практике."
    },
    design: {
      profession: "designer",
      title: "UI/UX-дизайнер",
      description: "Это направление объединяет визуальное мышление и заботу об удобстве. Дизайнер помогает сделать цифровой продукт понятным, приятным и доступным для людей.",
      reason: "Тебе близки визуальные решения, пользовательский опыт и желание делать сложное понятным. Попробуй создать макет приложения в Figma и проверить его на знакомых."
    },
    analytics: {
      profession: "analyst",
      title: "Аналитик данных",
      description: "Аналитики исследуют информацию, находят закономерности и объясняют, какие выводы можно сделать на основе данных. Здесь важны любознательность, логика и аккуратность.",
      reason: "Твои ответы показывают интерес к фактам, сравнению вариантов и поиску закономерностей. Начни с таблиц, простых диаграмм и основ SQL."
    },
    management: {
      profession: "system-analyst",
      title: "Системный аналитик",
      description: "Системный аналитик помогает понять потребности людей и перевести их в понятные требования для разработчиков. В этой работе сочетаются общение, логика и умение видеть систему целиком.",
      reason: "Тебе могут подойти задачи, в которых нужно выяснять потребности, связывать людей и технологии и структурировать информацию. Попробуй описать требования к знакомому приложению."
    },
    qa: {
      profession: "qa",
      title: "QA-инженер (тестировщик)",
      description: "QA-инженер проверяет качество цифрового продукта, продумывает сценарии использования, находит ошибки и помогает команде сделать приложение надёжнее.",
      reason: "В ответах заметны внимательность к деталям и интерес к проверке разных сценариев. Попробуй составить чек-лист для сайта или приложения, которым пользуешься."
    },
    infrastructure: {
      profession: "devops",
      title: "DevOps-инженер",
      description: "DevOps-инженер помогает приложениям стабильно работать: автоматизирует процессы, настраивает инфраструктуру и следит за надёжностью систем.",
      reason: "Тебе может быть интересно разбираться в техническом устройстве сервисов и делать их работу устойчивой. Для знакомства начни с Linux, командной строки и основ компьютерных сетей."
    }
  };

  const scoreKeys = Object.keys(directions);
  const state = { current: 0, answers: Array(questions.length).fill(null), scores: null };

  const elements = {
    question: document.querySelector("[data-quiz-question]"),
    title: document.querySelector("[data-question-title]"),
    number: document.querySelector("[data-question-number]"),
    answers: document.querySelector("[data-quiz-answers]"),
    count: document.querySelector("[data-quiz-count]"),
    progress: document.querySelector("[data-quiz-progress]"),
    progressBar: document.querySelector("[data-quiz-progress-bar]"),
    back: document.querySelector("[data-quiz-back]"),
    result: document.querySelector("[data-quiz-result]"),
    resultTitle: document.querySelector("[data-result-title]"),
    resultPercent: document.querySelector("[data-result-percent]"),
    resultDescription: document.querySelector("[data-result-description]"),
    resultReason: document.querySelector("[data-result-reason]"),
    restart: document.querySelector("[data-quiz-restart]")
  };

  if (!elements.question || !elements.answers) return;

  const renderQuestion = () => {
    const question = questions[state.current];
    const progress = Math.round((state.current / questions.length) * 100);
    elements.count.textContent = `Вопрос ${state.current + 1} из ${questions.length}`;
    elements.number.textContent = `ВОПРОС ${String(state.current + 1).padStart(2, "0")}`;
    elements.title.textContent = question.title;
    elements.progress.setAttribute("aria-valuenow", String(progress));
    elements.progressBar.style.width = `${progress}%`;
    elements.back.disabled = state.current === 0;
    elements.answers.innerHTML = "";

    question.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-answer";
      button.setAttribute("aria-pressed", String(state.answers[state.current] === index));
      button.innerHTML = `<span class="quiz-answer__letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span><span class="quiz-answer__text"></span><span class="quiz-answer__check" aria-hidden="true">✓</span>`;
      button.querySelector(".quiz-answer__text").textContent = answer.text;
      button.addEventListener("click", () => {
        state.answers[state.current] = index;
        if (state.current < questions.length - 1) {
          state.current += 1;
          renderQuestion();
        } else {
          showResult();
        }
      });
      elements.answers.append(button);
    });
  };

  const calculateScores = () => {
    const scores = Object.fromEntries(scoreKeys.map((key) => [key, 0]));
    state.answers.forEach((answerIndex, questionIndex) => {
      if (answerIndex === null) return;
      const answerScores = questions[questionIndex].answers[answerIndex].scores;
      Object.entries(answerScores).forEach(([key, value]) => { scores[key] += value; });
    });
    return scores;
  };

  const showResult = () => {
    const scores = calculateScores();
    state.scores = scores;
    const winner = scoreKeys.reduce((best, key) => scores[key] > scores[best] ? key : best, scoreKeys[0]);
    const maxPossible = questions.reduce((sum, question) => {
      return sum + Math.max(...question.answers.map((answer) => answer.scores[winner] || 0));
    }, 0);
    const percent = maxPossible ? Math.round((scores[winner] / maxPossible) * 100) : 0;
    const result = directions[winner];

    elements.question.classList.add("is-leaving");
    window.setTimeout(() => {
      elements.question.hidden = true;
      elements.result.hidden = false;
      elements.result.classList.remove("is-visible");
      elements.resultTitle.textContent = result.title;
      elements.resultPercent.textContent = `${percent}%`;
      elements.resultDescription.textContent = result.description;
      elements.resultReason.textContent = result.reason;
      elements.progressBar.style.width = "100%";
      elements.progress.setAttribute("aria-valuenow", "100");
      elements.count.textContent = "Тест завершён";
      elements.result.classList.add("is-visible");
      elements.result.querySelector(".quiz-result__actions a").href = "professions.html";
      elements.resultTitle.focus?.({ preventScroll: true });
    }, 220);
  };

  const restart = () => {
    state.current = 0;
    state.answers = Array(questions.length).fill(null);
    state.scores = null;
    elements.result.classList.remove("is-visible");
    elements.result.hidden = true;
    elements.question.hidden = false;
    elements.question.classList.remove("is-leaving");
    renderQuestion();
    document.querySelector(".quiz-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  };

  elements.back.addEventListener("click", () => {
    if (state.current > 0) {
      state.current -= 1;
      renderQuestion();
    }
  });
  elements.restart.addEventListener("click", restart);
  renderQuestion();
})();
