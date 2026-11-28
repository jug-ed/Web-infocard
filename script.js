const feedContainer = document.getElementById('projects-feed');
const filterButtons = document.querySelectorAll('.filter-btn');

// Настройка задержек появления и подсветки под курсором для всех карточек
function initCardsEffects() {
  const visibleCards = [...document.querySelectorAll('.project-card:not(.hidden)')];

  visibleCards.forEach((card, index) => {
    card.style.setProperty('--delay', `${index * 80}ms`);
    card.style.animation = 'none';
    card.offsetHeight; // принудительный reflow
    card.style.animation = '';
  });
}

// Эффект мягкого свечения за курсором на карточках
feedContainer.addEventListener('mousemove', (e) => {
  const card = e.target.closest('.project-card');
  if (!card) return;

  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  card.style.setProperty('--mouse-x', `${x}px`);
  card.style.setProperty('--mouse-y', `${y}px`);
});

// Загрузка файлов projects/project-1.html, project-2.html и т.д.
async function loadProjects() {
  const fragments = [];
  let index = 1;

  while (true) {
    const file = `projects/project-${index}.html`;
    try {
      const response = await fetch(file);
      if (!response.ok) break;
      fragments.push(await response.text());
      index++;
    } catch (error) {
      console.error(`Ошибка при загрузке ${file}:`, error);
      break;
    }
  }

  if (fragments.length === 0) {
    feedContainer.innerHTML = `
      <div class="project-card">
        <h3>Проектов пока нет</h3>
        <p>Добавьте файлы вида <code>projects/project-1.html</code> в папку <code>projects/</code>.</p>
      </div>
    `;
    initCardsEffects();
    return;
  }

  // Инвертируем порядок проектов в ленте
  fragments.reverse();

  feedContainer.innerHTML = fragments.join('\n');
  initCardsEffects();
}

// Фильтрация ленты по категориям
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });

    initCardsEffects();
  });
});

loadProjects();