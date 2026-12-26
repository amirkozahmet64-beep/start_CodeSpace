// === 1. ЖИВЫЕ ЧАСЫ И ДАТА ===
const clockTime = document.getElementById('clock-time');
const clockDate = document.getElementById('clock-date');

if (clockTime && clockDate) {
  function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('ru-RU');
    const dateString = now.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      weekday: 'short'
    });

    clockTime.textContent = timeString;
    clockDate.textContent = dateString;
  }

  updateClock();
  setInterval(updateClock, 1000);
}

// === 2. ТЁМНАЯ ТЕМА ===
const themeBtn = document.getElementById('theme-btn');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
}

// === 3. ТАЙМЕР ОБРАТНОГО ОТСЧЁТА ===
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

if (timerDisplay && startBtn && stopBtn && resetBtn) {
  let secondsLeft = 10;
  let timerId = null;

  function updateTimerText() {
    const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');
    timerDisplay.textContent = `${mins}:${secs}`;
  }

  startBtn.addEventListener('click', () => {
    if (timerId !== null) return;

    timerId = setInterval(() => {
      if (secondsLeft > 0) {
        secondsLeft--;
        updateTimerText();
      } else {
        clearInterval(timerId);
        timerId = null;
        alert('Время вышло!');
      }
    }, 1000);
  });

  stopBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
  });

  resetBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    secondsLeft = 10;
    updateTimerText();
  });
}

// === 4. КАЛЬКУЛЯТОР ===
const calcDisplay = document.getElementById('calc-display');
const calcButtons = document.getElementById('calc-buttons');

if (calcDisplay && calcButtons) {
  calcButtons.addEventListener('click', (event) => {
    if (event.target.tagName !== 'BUTTON') return;

    const value = event.target.textContent;

    if (value === 'C') {
      calcDisplay.value = '';
    } else if (value === '=') {
      try {
        if (/^[0-9+\-*/.]+$/.test(calcDisplay.value)) {
          calcDisplay.value = Function(`return ${calcDisplay.value}`)();
        }
      } catch {
        calcDisplay.value = 'Ошибка';
      }
    } else {
      calcDisplay.value += value;
    }
  });
}

// === 5. ОТПРАВКА ФОРМЫ В TELEGRAM ===
const tgForm = document.getElementById('tg-form');

if (tgForm) {
  const TOKEN = '9004278082:AAEV6VyGkwmu-_cdoa8aB8rXvxYo3LIid4w';
  const CHAT_ID = '8027418751';
  const URI_API = 'https://' + 'api.telegram.org/bot' + TOKEN + '/sendMessage';

  tgForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('tg-name').value;
    const email = document.getElementById('tg-email').value;
    const text = document.getElementById('tg-message').value;

    const message = `<b>📩 Новое сообщение с сайта CodeSpace!</b>\n\n` +
                    `<b>Имя:</b> ${name}\n` +
                    `<b>Email:</b> ${email}\n` +
                    `<b>Сообщение:</b> ${text}`;

    fetch(URI_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        parse_mode: 'html',
        text: message
      })
    })
    .then((res) => {
      if (res.ok) {
        alert('Сообщение отправлено!');
        tgForm.reset();
      } else {
        alert('Ошибка при отправке. Проверь, нажал ли ты Старт в боте.');
      }
    })
    .catch(() => {
      alert('Ошибка сети.');
    });
  });
}
