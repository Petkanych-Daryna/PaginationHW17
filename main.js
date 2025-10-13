const API_KEY = '52746634-048ebfd846d8921f5de123532';
const API_URL = `https://pixabay.com/api/`;
let currentPage = 1;
const perPage = 12;
const container = document.getElementById('image-container');
const loadMoreBtn = document.getElementById('load-more');


async function fetchImages(page = 1) {
  try {
    const response = await fetch(`${API_URL}?key=${API_KEY}&editors_choice=true&image_type=photo&page=${page}&per_page=${perPage}`);
    const data = await response.json();
    return data.hits;
  } catch (error) {
    console.error('Помилка завантаження зображень:', error);
    return [];
  }
}


function renderImages(images) {
  images.forEach(img => {
    const div = document.createElement('div');
    div.classList.add('image-card');
    div.innerHTML = `<img src="${img.webformatURL}" alt="${img.tags}">`;
    container.appendChild(div);
  });
}


async function loadInitialImages() {
  const images = await fetchImages(currentPage);
  renderImages(images);
}


loadMoreBtn.addEventListener('click', async () => {
  currentPage++;
  const images = await fetchImages(currentPage);
  if (images.length === 0) {
    loadMoreBtn.disabled = true;
    loadMoreBtn.textContent = 'Більше зображень немає';
  } else {
    renderImages(images);
  }
});


loadInitialImages();
