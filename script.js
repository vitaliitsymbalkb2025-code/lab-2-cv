// Номер варіанта (порядковий номер у журналі групи)
const VARIANT = 23;
// Затримка перед показом форми зворотного зв'язку (1 хвилина)
const MODAL_DELAY_MS = 60000;

// ===== 1. Зберігання даних у браузері =====
function saveSystemInfo() {
  const info = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    languages: navigator.languages ? navigator.languages.join(', ') : '',
    cookieEnabled: navigator.cookieEnabled,
    onLine: navigator.onLine,
    hardwareConcurrency: navigator.hardwareConcurrency,
    screen: `${screen.width}x${screen.height}`,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };

  for (const key in info) {
    localStorage.setItem(key, String(info[key]));
  }
}

function renderLocalStorage() {
  const list = document.getElementById('storage-info');
  list.innerHTML = '';

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const li = document.createElement('li');
    const b = document.createElement('b');
    b.textContent = key + ': ';
    li.appendChild(b);
    li.appendChild(document.createTextNode(localStorage.getItem(key)));
    list.appendChild(li);
  }
}

// ===== 2. Відгуки роботодавців (Fetch API) =====
async function loadReviews() {
  const status = document.getElementById('reviews-status');
  const list = document.getElementById('reviews-list');

  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const comments = await response.json();

    status.remove();
    // відображаємо у порядку отримання
    comments.forEach((comment) => {
      const article = document.createElement('article');
      article.className = 'review';

      const title = document.createElement('h3');
      title.textContent = comment.name;

      const email = document.createElement('a');
      email.href = `mailto:${comment.email}`;
      email.className = 'review-email';
      email.textContent = comment.email;

      const body = document.createElement('p');
      body.textContent = comment.body;

      article.append(title, email, body);
      list.appendChild(article);
    });
  } catch (error) {
    console.error('Error:', error);
    status.textContent = 'Не вдалося завантажити відгуки.';
  }
}

// ===== 3. Модальне вікно зворотного зв'язку =====
function initContactModal() {
  const modal = document.getElementById('contact-modal');
  const closeBtn = document.getElementById('modal-close');

  const close = () => {
    modal.hidden = true;
  };

  setTimeout(() => {
    modal.hidden = false;
  }, MODAL_DELAY_MS);

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
}

// ===== 4. Денна / нічна тема =====
function getThemeByTime() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function applyTheme(theme) {
  const button = document.getElementById('theme-toggle');
  document.body.classList.toggle('dark-mode', theme === 'dark');
  button.textContent = theme === 'dark' ? '☀️ Денна тема' : '🌙 Нічна тема';
}

function initTheme() {
  let theme = getThemeByTime();
  applyTheme(theme);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
  });
}

// ===== Запуск =====
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  saveSystemInfo();
  renderLocalStorage();
  loadReviews();
  initContactModal();
});
