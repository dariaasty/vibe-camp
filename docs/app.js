const durationButtons = [...document.querySelectorAll('[data-duration]')];
durationButtons.forEach(button => button.addEventListener('click', () => {
  const long = button.dataset.duration === 'long';
  durationButtons.forEach(item => { const selected = item === button; item.classList.toggle('active', selected); item.setAttribute('aria-pressed', String(selected)); });
  document.querySelector('#price-value').textContent = long ? '$2000' : '$1000';
  document.querySelector('#price-description').innerHTML = long ? 'Оба заезда подряд.' : 'Один заезд на выбор.';
  document.querySelector('#budget-value').textContent = long ? 'Ориентир — $2000 на месяц' : 'Ориентир — $1000 на две недели';
}));
const gallery = [
  ['house-living','Гостиная'],
  ['house-kitchen','Кухня'],
  ['house-bedroom','Спальня с большой кроватью'],
  ['house-bunks','Общая комната с двухъярусными кроватями'],
  ['house-fire','Наш дом: вечера у огня'],
  ['house-garden','Сад и общие пространства'],
  ['house-hammock','Гамак в саду']
];
const dialog = document.querySelector('#gallery-dialog');
let galleryIndex = 0;
function showPhoto(index) {
  galleryIndex = (index + gallery.length) % gallery.length;
  const [file, caption] = gallery[galleryIndex];
  const img = document.querySelector('#gallery-image');
  img.src = 'assets/' + file + '.webp'; img.alt = caption;
  document.querySelector('#gallery-caption').textContent = caption;
  document.querySelector('#gallery-counter').textContent = (galleryIndex + 1) + ' / ' + gallery.length;
}
document.querySelectorAll('.gallery-open').forEach(button => button.addEventListener('click', () => { showPhoto(Number(button.dataset.photo)); dialog.showModal(); }));
document.querySelector('#gallery-close').addEventListener('click', () => dialog.close());
document.querySelector('#gallery-prev').addEventListener('click', () => showPhoto(galleryIndex - 1));
document.querySelector('#gallery-next').addEventListener('click', () => showPhoto(galleryIndex + 1));
dialog.addEventListener('click', event => { const r = dialog.getBoundingClientRect(); if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); });
dialog.addEventListener('keydown', event => { if(event.key === 'ArrowLeft'){ event.preventDefault(); showPhoto(galleryIndex - 1); } if(event.key === 'ArrowRight'){ event.preventDefault(); showPhoto(galleryIndex + 1); } });
