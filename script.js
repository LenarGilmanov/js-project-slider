const projects = [
  {
    id: 'admiral',
    title: 'Rostov-on-Don, Admiral',
    city: 'Rostov-on-Don',
    district: 'LCD Admiral',
    area: 81,
    months: 3.5,
    cost: 'Upon request',
    image: 'images/admiral.png',
    alt: 'Two wicker chairs by the window in a bright living room'
  },
  {
    id: 'sochi',
    title: 'Sochi Thieves',
    city: 'Sochi',
    district: 'Thieves',
    area: 105,
    months: 4,
    cost: 'Upon request',
    image: 'images/sochi.png',
    alt: 'Dining table and blue chairs beside a textured wall in Sochi'
  },
  {
    id: 'patriotic',
    title: 'Rostov-on-Don Patriotic',
    city: 'Rostov-on-Don',
    district: 'Patriotic',
    area: 93,
    months: 3,
    cost: 'Upon request',
    image: 'images/patriotic.png',
    alt: 'Living room with a television, white cabinets and a coffee table'
  }
];

const slider = document.querySelector('.projects');
const gallery = slider.querySelector('.projects__gallery');
const links = slider.querySelector('.projects__links');
const dots = slider.querySelector('.projects__dots');
const city = slider.querySelector('#project-city');
const area = slider.querySelector('#project-area');
const time = slider.querySelector('#project-time');
const cost = slider.querySelector('#project-cost');

let currentIndex = 0;

// Создаём фото, ссылку и кнопку для каждого проекта только один раз.
projects.forEach((project, index) => {
  const photo = document.createElement('img');
  photo.id = project.id;
  photo.className = 'projects__photo';
  photo.src = project.image;
  photo.alt = project.alt;
  gallery.append(photo);

  const link = document.createElement('a');
  link.className = 'projects__link';
  link.href = '#' + project.id;
  link.textContent = project.title;
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showSlide(index);
  });
  links.append(link);

  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'projects__dot';
  dot.setAttribute('aria-label', 'Show ' + project.title);
  dot.addEventListener('click', () => showSlide(index));
  dots.append(dot);
});

// Все способы переключения проходят через эту функцию.
function showSlide(index) {
  // Для трёх проектов индекс -1 переходит в 2, а индекс 3 переходит в 0.
  currentIndex = (index + projects.length) % projects.length;
  const project = projects[currentIndex];

  city.textContent = project.city + '\n' + project.district;
  area.textContent = project.area + ' m²';
  time.textContent = project.months + ' months';
  cost.textContent = project.cost;

  projects.forEach((item, i) => {
    const active = i === currentIndex;
    gallery.children[i].classList.toggle('is-active', active);
    gallery.children[i].setAttribute('aria-hidden', !active);
    links.children[i].classList.toggle('is-active', active);
    links.children[i].setAttribute('aria-current', active);
    dots.children[i].classList.toggle('is-active', active);
    dots.children[i].setAttribute('aria-pressed', active);
  });
}

slider.querySelector('#previous').addEventListener('click', () => showSlide(currentIndex - 1));
slider.querySelector('#next').addEventListener('click', () => showSlide(currentIndex + 1));

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target !== document.body && !slider.contains(event.target)) return;

  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showSlide(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

// По прямой ссылке с #sochi откроется второй проект.
const startIndex = projects.findIndex((project) => '#' + project.id === location.hash);
showSlide(startIndex === -1 ? 0 : startIndex);
