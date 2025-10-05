// Data model
const courses = [
  {
    id: 'html-basics',
    title: 'HTML Basics',
    description: 'Learn the structure of the web: elements, tags, and semantic HTML.',
    lessons: [
      { id: 'h1', title: 'What is HTML?', duration: 5 },
      { id: 'h2', title: 'Elements and Tags', duration: 8 },
      { id: 'h3', title: 'Headings, Lists, Links', duration: 10 },
      { id: 'h4', title: 'Semantic HTML', duration: 12 }
    ]
  },
  {
    id: 'css-essentials',
    title: 'CSS Essentials',
    description: 'Style pages with selectors, the cascade, layout and responsive design.',
    lessons: [
      { id: 'c1', title: 'Selectors and Specificity', duration: 9 },
      { id: 'c2', title: 'The Box Model', duration: 7 },
      { id: 'c3', title: 'Flexbox & Grid', duration: 12 },
      { id: 'c4', title: 'Responsive Design', duration: 14 }
    ]
  },
  {
    id: 'js-fundamentals',
    title: 'JavaScript Fundamentals',
    description: 'Variables, functions, DOM, and events to bring pages to life.',
    lessons: [
      { id: 'j1', title: 'Syntax and Variables', duration: 10 },
      { id: 'j2', title: 'Functions and Scope', duration: 12 },
      { id: 'j3', title: 'The DOM', duration: 9 },
      { id: 'j4', title: 'Events and Handlers', duration: 11 }
    ]
  }
];

// Storage helpers
const STORAGE_KEY = 'mini_elearn_progress_v1';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function getCourseProgress(courseId) {
  const progress = loadProgress();
  const entry = progress[courseId] || { completedLessons: [], isCompleted: false };
  entry.completedLessons = Array.from(new Set(entry.completedLessons));
  return entry;
}

function setCourseProgress(courseId, entry) {
  const progress = loadProgress();
  progress[courseId] = entry;
  saveProgress(progress);
}

function clearAllProgress() {
  localStorage.removeItem(STORAGE_KEY);
}

// Utilities
function $(selector, root = document) { return root.querySelector(selector); }
function h(tag, props = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === 'class') el.className = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'href') el.setAttribute('href', v);
    else if (k === 'html') el.innerHTML = v;
    else if (v !== undefined && v !== null) el.setAttribute(k, v);
  });
  for (const child of [].concat(children)) {
    if (child == null) continue;
    el.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return el;
}

function formatMinutes(min) { return `${min} min`; }

function computeProgress(course) {
  const entry = getCourseProgress(course.id);
  const total = course.lessons.length;
  const done = entry.isCompleted ? total : Math.min(entry.completedLessons.length, total);
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return { percent, done, total, entry };
}

// Routing
function getRoute() {
  const hash = location.hash.replace(/^#/, '');
  const parts = hash.split('/').filter(Boolean);
  if (parts.length === 0) return { name: 'home' };
  if (parts[0] === 'course' && parts[1]) return { name: 'course', id: parts[1] };
  return { name: 'home' };
}

function navigateToHome() { location.hash = '#/'; }
function navigateToCourse(id) { location.hash = `#/course/${id}`; }

// Rendering
const app = document.getElementById('app');

function render() {
  const route = getRoute();
  if (route.name === 'home') renderHome();
  else if (route.name === 'course') renderCourse(route.id);
}

function renderHome() {
  app.innerHTML = '';
  const header = h('div', { class: 'page-header' }, [
    h('div', { class: 'breadcrumbs' }, [
      h('span', {}, 'Home')
    ]),
    h('div', {}, [
      h('span', { class: 'badge' }, ['Courses ', h('span', { class: 'count' }, `(${courses.length})`)])
    ])
  ]);

  const grid = h('div', { class: 'grid' });

  for (const course of courses) {
    const { percent } = computeProgress(course);
    const card = h('a', { class: 'card-link col-4', href: `#/course/${course.id}` }, [
      h('div', { class: 'card' }, [
        h('div', { class: 'card-body' }, [
          h('h3', { class: 'card-title' }, course.title),
          h('p', { class: 'card-desc' }, course.description),
          h('div', { class: 'card-meta' }, [
            h('span', {}, `${course.lessons.length} lessons`),
            h('span', {}, `${percent}% complete`)
          ]),
          h('div', { class: 'progress' }, [ h('span', { style: `width:${percent}%` }) ]),
          h('div', { class: 'progress-label' }, `${percent}%`)
        ])
      ])
    ]);
    grid.appendChild(card);
  }

  app.appendChild(header);
  app.appendChild(grid);
}

function renderCourse(courseId) {
  const course = courses.find(c => c.id === courseId);
  if (!course) { app.innerHTML = '<div class="empty">Course not found.</div>'; return; }

  const { percent, done, total, entry } = computeProgress(course);

  app.innerHTML = '';

  const header = h('div', { class: 'page-header' }, [
    h('div', { class: 'breadcrumbs' }, [
      h('a', { href: '#/' }, 'Home'),
      h('span', {}, '›'),
      h('span', {}, course.title)
    ]),
    h('div', {}, [
      h('button', { class: 'btn btn-plain', onClick: navigateToHome }, 'Back')
    ])
  ]);

  const hero = h('section', { class: 'course-hero' }, [
    h('h1', {}, course.title),
    h('p', {}, course.description),
    h('div', { class: 'course-actions' }, [
      h('div', { style: 'min-width:200px; flex:1;' }, [
        h('div', { class: 'progress' }, [ h('span', { style: `width:${percent}%` }) ]),
        h('div', { class: 'progress-label' }, `${done}/${total} lessons · ${percent}%`)
      ]),
      h('button', { class: 'btn btn-success', onClick: () => completeCourse(course) }, entry.isCompleted ? 'Completed' : 'Mark course as completed')
    ])
  ]);

  const list = h('div', { class: 'lesson-list' });
  for (const lesson of course.lessons) {
    const checked = entry.isCompleted || entry.completedLessons.includes(lesson.id);
    const item = h('div', { class: 'lesson-item' }, [
      h('div', { class: 'lesson-left' }, [
        h('input', { type: 'checkbox', checked: checked ? '' : null, 'aria-label': `Mark ${lesson.title} completed`, onChange: (e) => toggleLesson(course, lesson, e.target.checked) }),
        h('div', {}, [
          h('div', { class: 'lesson-title' }, lesson.title),
          h('div', { class: 'lesson-time' }, formatMinutes(lesson.duration))
        ])
      ]),
      h('div', {}, [
        h('span', { class: 'badge' }, [ `${checked ? 'Done' : 'Todo'}` ])
      ])
    ]);
    list.appendChild(item);
  }

  app.appendChild(header);
  app.appendChild(hero);
  app.appendChild(list);
}

// Actions
function toggleLesson(course, lesson, isChecked) {
  const entry = getCourseProgress(course.id);
  let completed = new Set(entry.completedLessons);
  if (isChecked) completed.add(lesson.id); else completed.delete(lesson.id);
  const allDone = completed.size >= course.lessons.length;
  setCourseProgress(course.id, { completedLessons: Array.from(completed), isCompleted: entry.isCompleted || allDone });
  render();
}

function completeCourse(course) {
  const allLessonIds = course.lessons.map(l => l.id);
  setCourseProgress(course.id, { completedLessons: allLessonIds, isCompleted: true });
  render();
}

// Reset progress button and initial render
document.addEventListener('DOMContentLoaded', () => {
  const resetBtn = document.getElementById('resetProgressBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      clearAllProgress();
      render();
    });
  }
  render();
});

window.addEventListener('hashchange', render);