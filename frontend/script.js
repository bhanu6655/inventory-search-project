
const API_BASE = '';

const form = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const categorySelect = document.getElementById('category-select');
const minPriceInput = document.getElementById('min-price');
const maxPriceInput = document.getElementById('max-price');
const clearBtn = document.getElementById('clear-btn');
const resultsContainer = document.getElementById('results-container');
const resultsMeta = document.getElementById('results-meta');
const resultCount = document.getElementById('result-count');
const emptyState = document.getElementById('empty-state');
const initialState = document.getElementById('initial-state');
const errorBanner = document.getElementById('error-banner');
const errorText = document.getElementById('error-text');

async function fetchResults() {
  errorBanner.style.display = 'none';
  emptyState.style.display = 'none';
  initialState.style.display = 'none';
  resultsMeta.style.display = 'none';
  resultsContainer.innerHTML = '';

  const params = new URLSearchParams();
  const q = searchInput.value.trim();
  const category = categorySelect.value;
  const minPrice = minPriceInput.value.trim();
  const maxPrice = maxPriceInput.value.trim();

  if (q) params.append('q', q);
  if (category) params.append('category', category);
  if (minPrice) params.append('minPrice', minPrice);
  if (maxPrice) params.append('maxPrice', maxPrice);

  const url = `${API_BASE}/search?${params.toString()}`;

  try {
    const res = await fetch(url);

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      const msg = body?.message || `Server error (${res.status})`;
      showError(msg);
      return;
    }

    const data = await res.json();
    renderResults(data);
  } catch (err) {
    showError('Could not reach the server. Make sure the backend is running.');
    console.error(err);
  }
}

function renderResults(items) {
  if (!items.length) {
    emptyState.style.display = 'block';
    resultsMeta.style.display = 'none';
    return;
  }

  resultsMeta.style.display = 'flex';
  resultCount.innerHTML = `Showing <strong>${items.length}</strong> product${items.length > 1 ? 's' : ''}`;

  items.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'result-card';
    card.style.animationDelay = `${index * 0.05}s`;

    const badgeClass = categoryBadgeClass(item.category);

    card.innerHTML = `
      <div class="card-info">
        <div class="product-name">${escapeHTML(item.productName)}</div>
        <div class="card-meta">
          <span class="badge ${badgeClass}">${escapeHTML(item.category)}</span>
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            ${escapeHTML(item.supplier)}
          </span>
        </div>
      </div>
      <div class="price-tag">$${item.price.toFixed(2)}</div>
    `;

    resultsContainer.appendChild(card);
  });
}

function categoryBadgeClass(cat) {
  const map = {
    'furniture': 'badge-furniture',
    'electronics': 'badge-electronics',
    'stationery': 'badge-stationery',
    'office supplies': 'badge-office-supplies',
  };
  return map[cat.toLowerCase()] || '';
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function showError(msg) {
  errorBanner.style.display = 'flex';
  errorText.textContent = msg;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  fetchResults();
});

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  categorySelect.value = '';
  minPriceInput.value = '';
  maxPriceInput.value = '';

  resultsContainer.innerHTML = '';
  resultsMeta.style.display = 'none';
  emptyState.style.display = 'none';
  errorBanner.style.display = 'none';
  initialState.style.display = 'block';
});
