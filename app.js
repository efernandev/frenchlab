const levels = [
  { id: 'A1', label: 'A1', description: 'Débutant' },
  { id: 'A2-B1', label: 'A2–B1', description: 'Intermédiaire' },
  { id: 'B1-B2', label: 'B1–B2', description: 'Avancé' },
  { id: 'C1', label: 'C1', description: 'Autónomo' },
  { id: 'C2', label: 'C2', description: 'Maestría' },
];

const books = [
  { id: 'a1-communication', level: 'A1', skill: 'Comunicación', title: 'Communication progressive', cover: 'violet' },
  { id: 'a1-grammar', level: 'A1', skill: 'Gramática', title: 'Grammaire progressive · Débutant', cover: 'orange' },
  { id: 'a1-vocabulary', level: 'A1', skill: 'Vocabulario', title: 'Vocabulaire progressif · Débutant', cover: 'green' },
  { id: 'a2-communication', level: 'A2-B1', skill: 'Comunicación', title: 'Communication progressive · Intermédiaire', cover: 'blue' },
  { id: 'a2-grammar', level: 'A2-B1', skill: 'Gramática', title: 'Grammaire progressive · Intermédiaire', cover: 'coral' },
  { id: 'a2-vocabulary', level: 'A2-B1', skill: 'Vocabulario', title: 'Vocabulaire progressif · Intermédiaire', cover: 'yellow' },
  { id: 'b1-communication', level: 'B1-B2', skill: 'Comunicación', title: 'Communication progressive · B2–C1', cover: 'green' },
  { id: 'b1-grammar', level: 'B1-B2', skill: 'Gramática', title: 'Grammaire progressive · Avancé', cover: 'violet' },
  { id: 'b1-vocabulary', level: 'B1-B2', skill: 'Vocabulario', title: 'Vocabulaire progressif · B2–C1', cover: 'orange' },
  { id: 'c1-atelier', level: 'C1', skill: 'Francés profesional', title: 'Atelier de français · C1', cover: 'coral' },
  { id: 'c2-atelier', level: 'C2', skill: 'Francés profesional', title: 'Atelier de français · C2', cover: 'yellow' },
];

const courses = [...new Map(
  (window.eduardingoCourses || []).map((course) => [course.bookId, course]),
).values()];
const dailyLessons = courses.flatMap((course) => course.lessons
  .map((lesson, lessonIndex) => ({ course, lesson, lessonIndex }))
  .filter(({ lesson }) => lesson.isSupplementary));

const state = {
  level: 'A1',
  skill: 'Todo',
  search: '',
  book: null,
  course: null,
  lessonIndex: 0,
  testMode: false,
  testQuestions: [],
};

const progressKey = (bookId) => `eduardingo:completed:${bookId}`;
const legacyProgressKey = (bookId) => `bonjour:completed:${bookId}`;
const learningActivityKey = 'eduardingo:learning-activity';
const dailyChallengeCompletedKey = 'eduardingo:daily-challenge-completed';
const streakRewards = [
  { days: 3, id: 'streak-3', name: 'Tres días seguidos', icon: '🌱' },
  { days: 7, id: 'streak-7', name: 'Una semana', icon: '🌟' },
  { days: 14, id: 'streak-14', name: 'Dos semanas', icon: '🏅' },
  { days: 30, id: 'streak-30', name: 'Un mes aprendiendo', icon: '👑' },
];

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isValidDateKey(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function shiftDate(dateKey, days) {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10);
}

function readLearningActivity() {
  try {
    const raw = localStorage.getItem(learningActivityKey);
    if (raw === null) return { dates: [], rewards: [] };
    const saved = JSON.parse(raw);
    if (!saved || !Array.isArray(saved.dates) || !Array.isArray(saved.rewards)) {
      throw new TypeError('Formato de actividad de aprendizaje no válido.');
    }
    return {
      dates: [...new Set(saved.dates.filter((date) => typeof date === 'string' && isValidDateKey(date)))]
        .sort()
        .slice(-400),
      rewards: [...new Set(saved.rewards.filter((reward) => streakRewards.some((item) => item.id === reward)))],
    };
  } catch (error) {
    console.error('No se pudo leer la racha de aprendizaje.', error);
    return { dates: [], rewards: [] };
  }
}

function currentStreak(dates, today = localDateKey()) {
  const activeDates = new Set(dates);
  let date = activeDates.has(today) ? today : shiftDate(today, -1);
  let streak = 0;
  while (activeDates.has(date)) {
    streak += 1;
    date = shiftDate(date, -1);
  }
  return streak;
}

function saveLearningActivity(activity) {
  try {
    localStorage.setItem(learningActivityKey, JSON.stringify(activity));
  } catch (error) {
    console.error('No se pudo guardar la racha de aprendizaje.', error);
    window.alert('No se pudo guardar la racha en este dispositivo.');
  }
}

function recordLearningActivity(today) {
  const activity = readLearningActivity();
  if (activity.dates.includes(today)) return activity;
  activity.dates.push(today);
  activity.dates = activity.dates.sort().slice(-400);
  const streak = currentStreak(activity.dates, today);
  streakRewards.forEach((reward) => {
    if (streak >= reward.days && !activity.rewards.includes(reward.id)) activity.rewards.push(reward.id);
  });
  saveLearningActivity(activity);
  return activity;
}

function getDailyChallenge(today = localDateKey()) {
  if (!dailyLessons.length) return null;
  const [year, month, day] = today.split('-').map(Number);
  const dayNumber = Math.floor(Date.UTC(year, month - 1, day) / 86400000);
  return dailyLessons[dayNumber % dailyLessons.length];
}

function readDailyChallengeCompletedDate() {
  try {
    return localStorage.getItem(dailyChallengeCompletedKey) || '';
  } catch (error) {
    console.error('No se pudo leer el estado del reto diario.', error);
    return '';
  }
}

function saveDailyChallengeCompletedDate(today) {
  try {
    localStorage.setItem(dailyChallengeCompletedKey, today);
  } catch (error) {
    console.error('No se pudo guardar el estado del reto diario.', error);
    window.alert('No se pudo guardar el reto diario en este dispositivo.');
  }
}

function renderDailyFocus() {
  const challenge = getDailyChallenge();
  if (!challenge) {
    console.error('No hay lecciones complementarias disponibles para el reto diario.');
    document.querySelector('.daily-focus').classList.add('hidden');
    return;
  }
  const today = localDateKey();
  const completed = readDailyChallengeCompletedDate() === today;
  const activity = readLearningActivity();
  const streak = currentStreak(activity.dates, today);
  const dateLabel = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  document.getElementById('daily-date').textContent = dateLabel.charAt(0).toLocaleUpperCase('es') + dateLabel.slice(1);
  document.getElementById('daily-level').textContent = `${challenge.course.level} · ${challenge.course.category} · ${challenge.lesson.dialogue ? 'Comprensión oral' : 'Práctica complementaria'}`;
  document.getElementById('daily-title').textContent = challenge.lesson.title;
  document.getElementById('daily-goal').textContent = challenge.lesson.goal;
  document.getElementById('daily-status').textContent = completed
    ? '¡Reto completado! Mañana tendrás uno nuevo.'
    : 'Completa la lección y sus actividades para cumplir el reto.';
  const dailyButton = document.querySelector('[data-action="daily-challenge"]');
  dailyButton.disabled = completed;
  dailyButton.textContent = completed ? 'Reto completado ✓' : 'Empezar reto →';
  document.getElementById('streak-count').textContent = streak;
  document.getElementById('streak-label').textContent = streak === 1 ? 'día de racha' : 'días de racha';
  document.getElementById('daily-streak-count').textContent = streak;
  document.getElementById('daily-streak-label').textContent = streak === 1 ? 'día de racha' : 'días de racha';
  const nextReward = streakRewards.find((reward) => !activity.rewards.includes(reward.id));
  document.getElementById('streak-message').textContent = streak === 0
    ? 'Completa una lección hoy para encender tu racha.'
    : nextReward
      ? `¡Sigue así! Tu próximo premio llega con ${nextReward.days} días seguidos.`
      : '¡Has conseguido todos los premios de constancia!';
  document.getElementById('streak-rewards').innerHTML = streakRewards.map((reward) => {
    const earned = activity.rewards.includes(reward.id);
    return `<span class="streak-reward ${earned ? 'earned' : ''}" aria-label="${reward.name}: ${earned ? 'conseguido' : 'pendiente'}">
      <span>${earned ? reward.icon : '🔒'}</span><small>${reward.days} días</small>
    </span>`;
  }).join('');
}

function createBonusQuestions(lesson) {
  const candidates = [...lesson.questions]
    .sort((left, right) => Number(right.type === 'choice') - Number(left.type === 'choice'));
  if (!candidates.length) throw new Error(`La leçon « ${lesson.title} » ne contient aucune activité à réviser.`);
  const selected = [];
  const usedAnswers = new Set();
  candidates.forEach((question) => {
    const answerKey = normalizeAnswer(question.answer);
    if (!usedAnswers.has(answerKey) && selected.length < 2) {
      selected.push(question);
      usedAnswers.add(answerKey);
    }
  });
  while (selected.length < 2) selected.push(candidates[selected.length % candidates.length]);
  return selected.map((question) => ({
    type: 'text',
    prompt: `${question.type === 'choice' ? 'Sans les propositions' : 'Sans regarder la correction'}, réponds de mémoire : ${question.prompt}`,
    answer: question.answer,
    explanation: question.explanation,
    isBonus: true,
  }));
}

courses.forEach((course) => {
  course.lessons.forEach((lesson) => {
    lesson.questions = [...lesson.questions, ...createBonusQuestions(lesson)];
  });
});

function readProgress(bookId) {
  try {
    let raw = localStorage.getItem(progressKey(bookId));
    if (raw === null) {
      raw = localStorage.getItem(legacyProgressKey(bookId));
      if (raw !== null) localStorage.setItem(progressKey(bookId), raw);
    }
    const saved = JSON.parse(raw || '[]');
    if (!Array.isArray(saved)) return [];
    const course = courses.find((item) => item.bookId === bookId);
    const savedIds = new Set(saved);
    const completed = course
      ? course.lessons
        .filter((lesson) => savedIds.has(lesson.id) || lesson.legacyProgressIds?.some((id) => savedIds.has(id)))
        .map((lesson) => lesson.id)
      : [];
    if (JSON.stringify(saved) !== JSON.stringify(completed)) {
      localStorage.setItem(progressKey(bookId), JSON.stringify(completed));
    }
    return completed;
  } catch (error) {
    console.error('No se pudo leer el progreso del curso.', error);
    return [];
  }
}

function saveProgress(bookId, completed) {
  try {
    localStorage.setItem(progressKey(bookId), JSON.stringify(completed));
    return true;
  } catch (error) {
    console.error('No se pudo guardar el progreso del curso.', error);
    window.alert('No se pudo guardar el progreso en este dispositivo.');
    return false;
  }
}

function getProgressBackup() {
  return {
    format: 'eduardingo-progress-backup',
    version: 1,
    exportedAt: new Date().toISOString(),
    progress: Object.fromEntries(courses.map((course) => [course.bookId, readProgress(course.bookId)])),
    learningActivity: readLearningActivity(),
    dailyChallengeCompletedDate: readDailyChallengeCompletedDate(),
  };
}

function setBackupStatus(message, isError = false) {
  const status = document.getElementById('backup-status');
  status.textContent = message;
  status.classList.toggle('is-error', isError);
}

function exportProgressBackup() {
  const backup = getProgressBackup();
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `eduardingo-progreso-${localDateKey()}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
  setBackupStatus('Copia descargada. Guárdala fuera del navegador para poder recuperarla si cambias de dispositivo.');
}

function validateProgressBackup(backup) {
  if (!backup || typeof backup !== 'object'
    || backup.format !== 'eduardingo-progress-backup'
    || backup.version !== 1
    || typeof backup.exportedAt !== 'string'
    || !Number.isFinite(Date.parse(backup.exportedAt))
    || !backup.progress || typeof backup.progress !== 'object' || Array.isArray(backup.progress)
    || !backup.learningActivity || typeof backup.learningActivity !== 'object'
    || !Array.isArray(backup.learningActivity.dates)
    || !Array.isArray(backup.learningActivity.rewards)
    || typeof backup.dailyChallengeCompletedDate !== 'string') {
    throw new TypeError('El archivo no tiene un formato de copia de seguridad reconocido.');
  }

  const progress = {};
  Object.entries(backup.progress).forEach(([bookId, savedIds]) => {
    const course = courses.find((item) => item.bookId === bookId);
    if (!course || !Array.isArray(savedIds)) {
      throw new TypeError('La copia contiene un curso o un progreso que esta versión no reconoce.');
    }
    const lessonIds = savedIds.map((savedId) => {
      if (typeof savedId !== 'string') throw new TypeError('La copia contiene identificadores de lección no válidos.');
      const lesson = course.lessons.find((item) => item.id === savedId || item.legacyProgressIds?.includes(savedId));
      if (!lesson) throw new TypeError(`La copia contiene una lección desconocida en ${course.name}.`);
      return lesson.id;
    });
    progress[bookId] = [...new Set(lessonIds)];
  });

  const activity = backup.learningActivity;
  if (!activity.dates.every((date) => typeof date === 'string' && isValidDateKey(date))
    || !activity.rewards.every((reward) => streakRewards.some((item) => item.id === reward))) {
    throw new TypeError('La copia contiene datos de racha no válidos.');
  }
  if (backup.dailyChallengeCompletedDate !== '' && !isValidDateKey(backup.dailyChallengeCompletedDate)) {
    throw new TypeError('La fecha del reto diario de la copia no es válida.');
  }
  return {
    progress,
    learningActivity: {
      dates: [...new Set(activity.dates)].sort().slice(-400),
      rewards: [...new Set(activity.rewards)],
    },
    dailyChallengeCompletedDate: backup.dailyChallengeCompletedDate,
    exportedAt: backup.exportedAt,
  };
}

function writeStorageChanges(changes) {
  const previous = new Map();
  try {
    changes.forEach((value, key) => {
      previous.set(key, localStorage.getItem(key));
      localStorage.setItem(key, value);
    });
  } catch (error) {
    [...previous.entries()].reverse().forEach(([key, value]) => {
      try {
        if (value === null) localStorage.removeItem(key);
        else localStorage.setItem(key, value);
      } catch (restoreError) {
        console.error(`No se pudo restaurar el valor anterior de ${key}.`, restoreError);
      }
    });
    throw error;
  }
}

function mergeProgressBackup(backup) {
  const changes = new Map();
  let completedBefore = 0;
  let completedAfter = 0;
  courses.forEach((course) => {
    const current = readProgress(course.bookId);
    const merged = [...new Set([...current, ...(backup.progress[course.bookId] || [])])];
    completedBefore += current.length;
    completedAfter += merged.length;
    changes.set(progressKey(course.bookId), JSON.stringify(merged));
  });

  const currentActivity = readLearningActivity();
  const mergedActivity = {
    dates: [...new Set([...currentActivity.dates, ...backup.learningActivity.dates])].sort().slice(-400),
    rewards: [...new Set([...currentActivity.rewards, ...backup.learningActivity.rewards])],
  };
  changes.set(learningActivityKey, JSON.stringify(mergedActivity));

  const currentChallengeDate = readDailyChallengeCompletedDate();
  const challengeDate = [currentChallengeDate, backup.dailyChallengeCompletedDate]
    .filter(Boolean)
    .sort()
    .pop() || '';
  changes.set(dailyChallengeCompletedKey, challengeDate);
  writeStorageChanges(changes);
  return completedAfter - completedBefore;
}

async function restoreProgressBackup(file) {
  if (file.size > 2 * 1024 * 1024) throw new RangeError('El archivo supera el tamaño permitido para una copia de progreso.');
  const backup = validateProgressBackup(JSON.parse(await file.text()));
  const exportedAt = new Intl.DateTimeFormat('es', { dateStyle: 'medium', timeStyle: 'short' })
    .format(new Date(backup.exportedAt));
  if (!window.confirm(`Copia del ${exportedAt}. Se fusionará con el progreso de este navegador; no se borrará ningún avance. ¿Continuar?`)) {
    setBackupStatus('Restauración cancelada; no se modificó el progreso.');
    return;
  }
  const newLessons = mergeProgressBackup(backup);
  render();
  setBackupStatus(`Copia fusionada. Se recuperaron ${newLessons} ${newLessons === 1 ? 'lección nueva' : 'lecciones nuevas'}; el resto del progreso se conservó.`);
}

function renderLevelNavigation() {
  const nav = document.getElementById('level-nav');
  const tabs = document.getElementById('level-tabs');
  nav.innerHTML = levels.map((level) => `
    <a class="level-link ${state.level === level.id ? 'active' : ''}" href="#${level.id}" data-level="${level.id}">
      <span class="level-dot"></span>${level.label} <span>${level.description}</span>
    </a>`).join('');
  tabs.innerHTML = levels.map((level) => `
    <button class="level-tab ${state.level === level.id ? 'active' : ''}" role="tab"
      aria-selected="${state.level === level.id}" data-level="${level.id}">${level.label}</button>`).join('');
}

function renderFilters() {
  const skills = ['Todo', 'Gramática', 'Vocabulario', 'Comunicación', 'Francés profesional'];
  document.getElementById('skill-filters').innerHTML = skills.map((skill) => `
    <button class="filter-chip ${state.skill === skill ? 'active' : ''}" data-skill="${skill}">${skill}</button>`).join('');
}

function getCourse(bookId) {
  return courses.find((course) => course.bookId === bookId) || null;
}

function renderBooks() {
  const filtered = books.filter((book) => book.level === state.level
    && (state.skill === 'Todo' || book.skill === state.skill)
    && `${book.title} ${book.skill}`.toLocaleLowerCase('es').includes(state.search.toLocaleLowerCase('es')));
  const grid = document.getElementById('book-grid');
  grid.innerHTML = filtered.length ? filtered.map((book) => {
    const course = getCourse(book.id);
    const completed = course ? readProgress(book.id).length : 0;
    return `
      <article class="book-card ${course ? '' : 'book-card-pending'}">
        <div class="book-cover cover-${book.cover}">
          <span class="cover-tag">${book.level} · ${book.skill}</span>
          <h3>${book.skill}</h3>
          <span class="cover-ornament" aria-hidden="true">${book.level.slice(0, 1)}</span>
        </div>
        <div class="book-info">
          <div class="book-meta"><span>${book.level} · ${book.skill}</span><span>${course ? `${course.lessons.length} lecciones` : 'En conversión'}</span></div>
          <h4>${book.title}</h4>
          <div class="book-footer">
            <span class="correction-state ${course ? '' : 'unavailable'}">${course ? `${completed}/${course.lessons.length} completadas` : 'Contenido interactivo pendiente'}</span>
            ${course
              ? `<button class="open-book" data-book="${book.id}">Empezar <span>→</span></button>`
              : '<span class="pending-label">Próximamente</span>'}
          </div>
        </div>
      </article>`;
  }).join('') : '<div class="empty-state">No encontramos temas con ese nombre. Prueba otra búsqueda.</div>';

  const levelCourses = books.filter((book) => book.level === state.level).length;
  document.getElementById('library-title').textContent = `Tu recorrido ${state.level}`;
  document.getElementById('book-count').textContent = levelCourses;
  document.getElementById('lesson-count').textContent = courses.reduce((total, course) => total + course.lessons.length, 0);
  const totalLessons = courses.reduce((total, course) => total + course.lessons.length, 0);
  const completedLessons = courses.reduce((total, course) => total + readProgress(course.bookId).length, 0);
  document.getElementById('completed-count').textContent = completedLessons;
  document.getElementById('completed-label').textContent = completedLessons === 1 ? 'lección completada' : 'lecciones completadas';
  document.getElementById('course-progress').textContent = `${totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0}%`;
  renderDailyFocus();
}

function showView(name) {
  document.getElementById('home-view').classList.toggle('hidden', name !== 'home');
  document.getElementById('course-view').classList.toggle('hidden', name !== 'course');
  document.getElementById('test-view').classList.toggle('hidden', name !== 'test');
  document.getElementById('breadcrumb-current').textContent = name === 'test' || (name === 'course' && state.testMode)
    ? 'Test final' : name === 'course' ? 'Lección' : 'Hoy';
  document.querySelectorAll('.nav-link').forEach((link) => link.classList.toggle('active', name === 'home' && link.dataset.action !== 'library'));
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function openBook(bookId) {
  state.book = books.find((book) => book.id === bookId) || null;
  state.course = getCourse(bookId);
  state.lessonIndex = 0;
  state.testMode = false;
  state.testQuestions = [];
  if (!state.book) return;
  renderCourse();
  showView('course');
}

function renderCourse() {
  const heading = document.querySelector('.course-heading');
  document.getElementById('breadcrumb-current').textContent = state.testMode ? 'Test final' : 'Lección';
  if (!state.course) {
    document.getElementById('course-level').textContent = `${state.book.level} · ${state.book.skill}`;
    document.getElementById('course-title').textContent = state.book.title;
    document.getElementById('course-description').textContent = 'Este material todavía no se ha convertido en lecciones interactivas.';
    document.getElementById('course-progress-bar').style.width = '0%';
    document.getElementById('course-progress-label').textContent = 'En preparación';
    document.getElementById('course-pending-message').classList.remove('hidden');
    document.getElementById('lesson-navigation').classList.add('hidden');
    document.getElementById('lesson-content').classList.add('hidden');
    heading.classList.add('pending-course');
    return;
  }
  document.getElementById('course-pending-message').classList.add('hidden');
  document.getElementById('lesson-navigation').classList.remove('hidden');
  document.getElementById('lesson-content').classList.remove('hidden');
  heading.classList.remove('pending-course');
  const completed = readProgress(state.course.bookId);
  const percent = Math.round((completed.length / state.course.lessons.length) * 100);
  document.getElementById('course-level').textContent = `${state.course.level} · ${state.course.category}`;
  document.getElementById('course-title').textContent = state.course.name;
  document.getElementById('course-description').textContent = state.course.description;
  document.getElementById('course-progress-bar').style.width = `${percent}%`;
  document.getElementById('course-progress-label').textContent = `${completed.length} de ${state.course.lessons.length} lecciones completadas`;

  const firstIncomplete = state.course.lessons.findIndex((lesson) => !completed.includes(lesson.id));
  const maxUnlocked = firstIncomplete === -1 ? state.course.lessons.length - 1 : firstIncomplete;
  const lessonNavigation = document.getElementById('lesson-navigation');
  lessonNavigation.innerHTML = `
    <div class="lesson-nav-header"><span class="section-kicker">TU RECORRIDO</span><strong>${state.course.lessons.length} lecciones</strong></div>
    <label class="lesson-nav-search"><span aria-hidden="true">⌕</span><input type="search" placeholder="Buscar lección o página…" aria-label="Buscar una lección o página" /></label>
    ${state.course.lessons.map((lesson, index) => {
      const done = completed.includes(lesson.id);
      const locked = index > maxUnlocked && !lesson.isSupplementary;
      return `<button class="lesson-nav-item ${index === state.lessonIndex ? 'active' : ''} ${done ? 'done' : ''}"
        data-lesson="${index}" data-search="${escapeAttribute(`${lesson.title} ${lesson.goal} ${lesson.sourcePages || ''}`)}" ${locked ? 'disabled' : ''}>
        <span class="lesson-nav-number">${done ? '✓' : String(index + 1).padStart(2, '0')}</span>
        <span class="lesson-nav-text"><strong>${lesson.title}</strong><small>${lesson.goal}</small></span>
        ${locked ? '<span class="lock-icon" aria-label="Bloqueada">⌑</span>' : ''}
      </button>`;
    }).join('')}
    <button class="final-test-link ${completed.length === state.course.lessons.length ? 'ready' : ''}"
      data-action="final-test" ${completed.length < state.course.lessons.length ? 'disabled' : ''}>
      <span class="lesson-nav-number">★</span><span><strong>Test final</strong><small>${completed.length === state.course.lessons.length ? 'Comprueba lo que has aprendido' : 'Completa todas las lecciones'}</small></span>
    </button>`;
  const lessonSearch = lessonNavigation.querySelector('.lesson-nav-search input');
  lessonSearch.addEventListener('input', () => {
    const query = lessonSearch.value.trim().toLocaleLowerCase('fr');
    lessonNavigation.querySelectorAll('.lesson-nav-item').forEach((button) => {
      button.hidden = !button.dataset.search.toLocaleLowerCase('fr').includes(query);
    });
  });
  const activeLesson = lessonNavigation.querySelector('.lesson-nav-item.active');
  if (activeLesson) activeLesson.scrollIntoView({ block: 'nearest' });

  if (state.testMode) {
    renderFinalTest();
    return;
  }
  renderLesson(state.course.lessons[state.lessonIndex]);
}

function renderLesson(lesson) {
  const content = document.getElementById('lesson-content');
  const bonusQuestions = lesson.questions.filter((question) => question.isBonus);
  const regularQuestions = lesson.questions.filter((question) => !question.isBonus);
  const lessonLabel = lesson.dialogue
    ? 'LISTENING · COMPRÉHENSION ORALE'
    : lesson.isSupplementary ? 'PRÁCTICA COMPLEMENTARIA' : 'LECCIÓN';
  content.innerHTML = `
    <div class="lesson-topline"><span class="section-kicker">${lessonLabel} ${String(state.lessonIndex + 1).padStart(2, '0')}${lesson.sourcePages ? ` · PÁGINAS ${lesson.sourcePages}` : ''}</span><span class="lesson-duration">✦ Aprende · practica · valida</span></div>
    <h2>${lesson.title}</h2>
    <p class="lesson-goal">${lesson.goal}</p>
    <section class="lesson-explanation">
      <div class="explanation-heading"><span class="explanation-icon">✳</span><div><span class="section-kicker">LO ESENCIAL</span><h3>Comprende el tema</h3></div></div>
      ${lesson.explanation.map((paragraph) => `<p>${paragraph}</p>`).join('')}
    </section>
    ${lesson.dialogue ? renderDialogue(lesson.dialogue) : ''}
    ${lesson.cards?.length ? `<div class="learning-cards">${lesson.cards.map((card) => `
      <div class="learning-card tone-${card.tone}"><strong>${card.title}</strong><span>${card.text}</span>
        <button class="speak-button" type="button" data-speak="${escapeAttribute(`${card.title}. ${card.text}`)}" aria-label="Escuchar ${escapeAttribute(card.title)}" title="Escuchar pronunciación">🔊</button>
      </div>`).join('')}</div>` : ''}
    <div class="exercise-heading"><div><span class="section-kicker">A TI TE TOCA</span><h3>Practica lo aprendido</h3></div><span>${regularQuestions.length} actividades</span></div>
    <div class="question-list">${regularQuestions.map((question, index) => renderQuestion(question, index, 'lesson')).join('')}</div>
    <section class="bonus-practice" aria-label="Desafíos extra de memoria">
      <div class="bonus-practice-heading">
        <div><span class="section-kicker">DESAFÍO EXTRA</span><h3>Recuerda sin pistas</h3></div>
        <span>${bonusQuestions.length} actividades</span>
      </div>
      <p class="bonus-practice-copy">Vuelve a responder sin opciones para recuperar el francés de memoria. Las respuestas se corrigen al instante.</p>
      <div class="question-list">${bonusQuestions.map((question, index) => renderQuestion(question, regularQuestions.length + index, 'lesson', index + 1)).join('')}</div>
    </section>
    <div class="lesson-footer">
      <span id="lesson-feedback" class="lesson-feedback">Valida las actividades y los desafíos extra para continuar.</span>
      <button id="complete-lesson" class="primary-button" disabled>${state.lessonIndex === state.course.lessons.length - 1 ? 'Completar y hacer el test final' : 'Completar lección →'}</button>
    </div>`;
  content.querySelectorAll('.check-answer').forEach((button) => button.addEventListener('click', () => validateQuestion(button, false)));
  content.querySelectorAll('.answer-option').forEach((button) => button.addEventListener('click', () => selectOption(button)));
  content.querySelectorAll('.answer-input').forEach((input) => input.addEventListener('input', () => resetQuestion(input.closest('.question-card'))));
  content.querySelectorAll('.speak-button').forEach((button) => button.addEventListener('click', () => speakFrench(button.dataset.speak)));
  content.querySelectorAll('[data-play-dialogue]').forEach((button) => {
    button.addEventListener('click', () => speakDialogue(lesson.dialogue, Number(button.dataset.rate)));
  });
  content.querySelector('[data-transcript-toggle]')?.addEventListener('click', (event) => {
    const button = event.currentTarget;
    const transcript = content.querySelector('.dialogue-transcript');
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.textContent = expanded ? 'Mostrar transcripción' : 'Ocultar transcripción';
    transcript.classList.toggle('hidden', expanded);
  });
  content.querySelectorAll('[data-speak-line]').forEach((button) => {
    button.addEventListener('click', () => speakFrench(button.dataset.speakLine));
  });
  content.querySelector('#complete-lesson').addEventListener('click', completeLesson);
}

function renderDialogue(lines) {
  return `
    <section class="listening-panel" aria-label="Ejercicio de comprensión oral">
      <div class="listening-heading"><div><span class="section-kicker">ÉCOUTE ACTIVE</span><h3>Escucha antes de leer</h3></div><span class="listening-badge">Audio en francés</span></div>
      <div class="listening-controls">
        <button class="listen-button" type="button" data-play-dialogue data-rate="0.9">▶ Escuchar diálogo</button>
        <button class="listen-button listen-button-secondary" type="button" data-play-dialogue data-rate="0.72">▶ Escuchar despacio</button>
        <button class="transcript-toggle" type="button" data-transcript-toggle aria-expanded="false">Mostrar transcripción</button>
      </div>
      <ol class="dialogue-transcript hidden">${lines.map((line) => `
        <li><div><strong>${line.speaker}</strong><p>${line.text}</p></div>
          <button type="button" class="speak-button" data-speak-line="${escapeAttribute(line.text)}" aria-label="Escuchar frase de ${escapeAttribute(line.speaker)}">🔊</button>
        </li>`).join('')}
      </ol>
      <p class="listening-note">El audio usa la voz francesa disponible en tu navegador; puedes repetirlo y ajustar la velocidad.</p>
    </section>`;
}

function speakFrench(text) {
  if (!('speechSynthesis' in window)) {
    window.alert('La pronunciación de audio no está disponible en este navegador.');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'fr-FR';
  utterance.rate = 0.88;
  window.speechSynthesis.speak(utterance);
}

function speakDialogue(lines, rate) {
  if (!('speechSynthesis' in window)) {
    window.alert('La pronunciación de audio no está disponible en este navegador.');
    return;
  }
  window.speechSynthesis.cancel();
  const speakerPitch = new Map();
  lines.forEach((line) => {
    const utterance = new SpeechSynthesisUtterance(line.text);
    utterance.lang = 'fr-FR';
    utterance.rate = rate;
    if (!speakerPitch.has(line.speaker)) speakerPitch.set(line.speaker, speakerPitch.size === 0 ? 1.04 : 0.94);
    utterance.pitch = speakerPitch.get(line.speaker);
    window.speechSynthesis.speak(utterance);
  });
}

function renderQuestion(question, index, mode, displayIndex = index + 1) {
  const options = question.type === 'choice'
    ? `<div class="answer-options">${question.choices.map((choice, optionIndex) => `
      <button class="answer-option" type="button" data-option-index="${optionIndex}">${choice}</button>`).join('')}</div>`
    : `<input class="answer-input" type="text" autocomplete="off" placeholder="Escribe tu respuesta en francés" aria-label="Respuesta a la actividad ${index + 1}" />`;
  return `<section class="question-card ${question.isBonus ? 'bonus-question' : ''}" data-mode="${mode}" data-question="${index}" data-answer="${escapeAttribute(question.answer)}">
    <div class="question-label"><span>${question.isBonus ? 'DESAFÍO EXTRA' : 'ACTIVIDAD'} ${String(displayIndex).padStart(2, '0')}</span><span class="question-state">Pendiente</span></div>
    <p class="question-prompt">${question.prompt}</p>
    ${options}
    <div class="question-actions"><button class="check-answer" type="button">Comprobar respuesta</button></div>
    <div class="question-feedback hidden" role="status"></div>
  </section>`;
}

function escapeAttribute(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function selectOption(button) {
  const card = button.closest('.question-card');
  card.querySelectorAll('.answer-option').forEach((option) => option.classList.remove('selected'));
  button.classList.add('selected');
  card.dataset.selected = button.textContent;
  card.dataset.correct = 'pending';
  card.querySelector('.question-feedback').classList.add('hidden');
  card.querySelector('.question-state').textContent = 'Pendiente';
  card.querySelector('.question-state').classList.remove('is-correct');
  if (card.dataset.mode === 'lesson') updateLessonButton();
  else document.getElementById('test-result').classList.add('hidden');
}

function resetQuestion(card) {
  card.dataset.correct = 'pending';
  card.querySelector('.question-feedback').classList.add('hidden');
  card.querySelector('.question-state').textContent = 'Pendiente';
  card.querySelector('.question-state').classList.remove('is-correct');
  if (card.dataset.mode === 'lesson') updateLessonButton();
  else document.getElementById('test-result').classList.add('hidden');
}

function normalizeAnswer(value) {
  return value.trim().toLocaleLowerCase('fr')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘']/g, '')
    .replace(/[-\s.,!?;:]/g, '');
}

function validateQuestion(button, testMode) {
  const card = button.closest('.question-card');
  const index = Number(card.dataset.question);
  const question = testMode ? state.testQuestions[index] : state.course.lessons[state.lessonIndex].questions[index];
  const input = card.querySelector('.answer-input');
  const submitted = input ? input.value : card.dataset.selected || '';
  const correct = normalizeAnswer(submitted) === normalizeAnswer(question.answer);
  card.dataset.correct = String(correct);
  const feedback = card.querySelector('.question-feedback');
  feedback.className = `question-feedback ${correct ? 'correct' : 'incorrect'}`;
  feedback.innerHTML = `<strong>${correct ? 'Bravo !' : 'Pas encore.'}</strong> ${question.explanation}`;
  card.querySelector('.question-state').textContent = correct ? '✓ Correcta' : 'Revisa e inténtalo otra vez';
  card.querySelector('.question-state').classList.toggle('is-correct', correct);
  if (testMode) updateTestResult();
  else updateLessonButton();
}

function updateLessonButton() {
  const cards = [...document.querySelectorAll('#lesson-content .question-card')];
  const allCorrect = cards.length > 0 && cards.every((card) => card.dataset.correct === 'true');
  const continueButton = document.getElementById('complete-lesson');
  if (!continueButton) return;
  continueButton.disabled = !allCorrect;
  document.getElementById('lesson-feedback').textContent = allCorrect
    ? '¡Todo correcto! Ya puedes continuar.'
    : 'Valida correctamente todas las actividades para continuar.';
}

function completeLesson() {
  const completed = readProgress(state.course.bookId);
  const currentLesson = state.course.lessons[state.lessonIndex];
  const today = localDateKey();
  const challenge = getDailyChallenge(today);
  if (challenge?.course.bookId === state.course.bookId && challenge.lesson.id === currentLesson.id) {
    saveDailyChallengeCompletedDate(today);
  }
  recordLearningActivity(today);
  if (!completed.includes(currentLesson.id)) {
    completed.push(currentLesson.id);
    if (!saveProgress(state.course.bookId, completed)) return;
  }
  if (state.lessonIndex < state.course.lessons.length - 1) state.lessonIndex += 1;
  else state.testMode = true;
  renderCourse();
  renderBooks();
}

function renderFinalTest() {
  const content = document.getElementById('lesson-content');
  state.testQuestions = getFinalTestQuestions(state.course);
  content.innerHTML = `
    <div class="lesson-topline"><span class="section-kicker">ÉVALUATION · ${state.course.level}</span><span class="lesson-duration">${state.testQuestions.length} preguntas</span></div>
    <h2>Test final</h2>
    <p class="lesson-goal">Incluye preguntas del curso, del material complementario y de los desafíos de recuerdo activo. Revisa la explicación después de responder.</p>
    <div class="question-list">${state.testQuestions.map((question, index) => renderQuestion(question, index, 'test')).join('')}</div>
    <div id="test-result" class="test-result hidden" role="status"></div>
    <div class="lesson-footer"><button class="secondary-button" data-action="back-to-lessons">← Volver a las lecciones</button></div>`;
  content.querySelectorAll('.check-answer').forEach((button) => button.addEventListener('click', () => validateQuestion(button, true)));
  content.querySelectorAll('.answer-option').forEach((button) => button.addEventListener('click', () => selectOption(button)));
  content.querySelectorAll('.answer-input').forEach((input) => input.addEventListener('input', () => resetQuestion(input.closest('.question-card'))));
  content.querySelector('[data-action="back-to-lessons"]').addEventListener('click', () => {
    state.testMode = false;
    state.lessonIndex = state.course.lessons.length - 1;
    renderCourse();
  });
}

function sampleQuestionsEvenly(questions, limit) {
  const uniqueQuestions = [...new Map(questions.map((question) => [
    `${normalizeAnswer(question.prompt)}|${normalizeAnswer(question.answer)}`,
    question,
  ])).values()];
  const sampleSize = Math.min(limit, uniqueQuestions.length);
  if (!sampleSize) return [];
  return Array.from({ length: sampleSize }, (_, index) => (
    uniqueQuestions[Math.floor((index + 0.5) * uniqueQuestions.length / sampleSize)]
  ));
}

function getFinalTestQuestions(course) {
  const supplementaryQuestions = course.lessons
    .filter((lesson) => lesson.isSupplementary)
    .flatMap((lesson) => lesson.questions.filter((question) => !question.isBonus));
  const memoryQuestions = course.lessons
    .flatMap((lesson) => lesson.questions.filter((question) => question.isBonus));
  return [
    ...course.finalTest,
    ...sampleQuestionsEvenly(supplementaryQuestions, 3),
    ...sampleQuestionsEvenly(memoryQuestions, 3),
  ];
}

function updateTestResult() {
  const cards = [...document.querySelectorAll('#lesson-content .question-card')];
  const validated = cards.filter((card) => card.dataset.correct === 'true' || card.dataset.correct === 'false');
  const result = document.getElementById('test-result');
  if (!result || validated.length !== cards.length) return;
  const score = cards.filter((card) => card.dataset.correct === 'true').length;
  const passed = score / cards.length >= 0.8;
  result.className = `test-result ${passed ? 'passed' : 'retry'}`;
  result.innerHTML = `<strong>${passed ? 'Bravo !' : 'Sigue practicando'}</strong><span>Resultado: ${score} de ${cards.length}. ${passed ? 'Has superado el test final.' : 'Repasa las lecciones y vuelve a intentarlo.'}</span>`;
}

function render() {
  renderLevelNavigation();
  renderFilters();
  renderBooks();
}

document.addEventListener('click', (event) => {
  const levelButton = event.target.closest('[data-level]');
  if (levelButton) {
    event.preventDefault();
    state.level = levelButton.dataset.level;
    state.skill = 'Todo';
    render();
    return;
  }
  const skillButton = event.target.closest('[data-skill]');
  if (skillButton) {
    state.skill = skillButton.dataset.skill;
    renderFilters();
    renderBooks();
    return;
  }
  const lessonButton = event.target.closest('[data-lesson]');
  if (lessonButton && state.course) {
    const lessonIndex = Number(lessonButton.dataset.lesson);
    const completed = readProgress(state.course.bookId);
    const firstIncomplete = state.course.lessons.findIndex((lesson) => !completed.includes(lesson.id));
    const maxUnlocked = firstIncomplete === -1 ? state.course.lessons.length - 1 : firstIncomplete;
    if (lessonIndex <= maxUnlocked || state.course.lessons[lessonIndex].isSupplementary) {
      state.lessonIndex = lessonIndex;
      state.testMode = false;
      renderCourse();
    }
    return;
  }
  const bookButton = event.target.closest('[data-book]');
  if (bookButton) {
    openBook(bookButton.dataset.book);
    return;
  }
  const action = event.target.closest('[data-action]');
  if (action) {
    event.preventDefault();
    if (action.dataset.action === 'export-progress') {
      try {
        exportProgressBackup();
      } catch (error) {
        console.error('No se pudo crear la copia de seguridad.', error);
        setBackupStatus('No se pudo crear la copia. Comprueba el espacio disponible e inténtalo de nuevo.', true);
      }
    } else if (action.dataset.action === 'restore-progress') {
      document.getElementById('progress-backup-file').click();
    } else if (action.dataset.action === 'final-test' && state.course
      && readProgress(state.course.bookId).length === state.course.lessons.length) {
      state.testMode = true;
      renderCourse();
    } else if (action.dataset.action === 'daily-challenge') {
      const challenge = getDailyChallenge();
      if (!challenge) return;
      state.level = challenge.course.level;
      state.skill = 'Todo';
      state.search = '';
      document.getElementById('book-search').value = '';
      render();
      openBook(challenge.course.bookId);
      state.lessonIndex = challenge.lessonIndex;
      renderCourse();
    } else if (action.dataset.action === 'continue') {
      const currentLevelCourses = courses.filter((course) => course.level === state.level);
      const orderedCourses = [...currentLevelCourses, ...courses.filter((course) => course.level !== state.level)];
      const nextCourse = orderedCourses.find((course) => readProgress(course.bookId).length < course.lessons.length)
        || orderedCourses[0];
      if (!nextCourse) return;
      const completed = readProgress(nextCourse.bookId);
      const next = nextCourse.lessons.findIndex((lesson) => !completed.includes(lesson.id));
      state.level = nextCourse.level;
      render();
      openBook(nextCourse.bookId);
      if (next >= 0) state.lessonIndex = next;
      else state.testMode = true;
      renderCourse();
    } else {
      showView('home');
      if (action.dataset.action === 'library') document.getElementById('biblioteca').scrollIntoView({ behavior: 'smooth' });
    }
  }
});

document.getElementById('book-search').addEventListener('input', (event) => {
  state.search = event.target.value;
  renderBooks();
});

document.getElementById('progress-backup-file').addEventListener('change', async (event) => {
  const input = event.target;
  const [file] = input.files;
  if (!file) return;
  try {
    await restoreProgressBackup(file);
  } catch (error) {
    console.error('No se pudo restaurar la copia de seguridad.', error);
    setBackupStatus(`No se pudo restaurar la copia: ${error.message}`, true);
  } finally {
    input.value = '';
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.getElementById('book-search').focus();
  }
  if (event.key === 'Enter' && event.target.matches('.answer-input')) {
    event.preventDefault();
    event.target.closest('.question-card').querySelector('.check-answer').click();
  }
});

render();
