const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.static(path.join(__dirname, '..', 'frontend')));

const inventory = require('./data/inventory.json');

app.get('/search', (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;

  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
    return res.status(400).json({ message: 'Invalid price range: minPrice cannot be greater than maxPrice.' });
  }

  let results = [...inventory];

  if (q && q.trim() !== '') {
    const searchTerm = q.toLowerCase();
    results = results.filter(item =>
      item.productName.toLowerCase().includes(searchTerm)
    );
  }

  if (category && category.trim() !== '') {
    const cat = category.toLowerCase();
    results = results.filter(item =>
      item.category.toLowerCase() === cat
    );
  }

  if (minPrice && !isNaN(Number(minPrice))) {
    results = results.filter(item => item.price >= Number(minPrice));
  }

  if (maxPrice && !isNaN(Number(maxPrice))) {
    results = results.filter(item => item.price <= Number(maxPrice));
  }

  return res.json(results);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ Inventory Search API running at http://localhost:${PORT}`);
  console.log(`   Frontend: http://localhost:${PORT}`);
  console.log(`   API:      http://localhost:${PORT}/search`);
});
