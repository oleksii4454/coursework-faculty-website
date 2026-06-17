const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/news', async (req, res) => {
  try {
    const { search } = req.query;
    let queryText = 'SELECT * FROM news';
    let queryParams = [];

    if (search && search.trim() !== '') {
      queryText += ' WHERE title ILIKE $1';
      queryParams.push(`%${search.trim()}%`);
    }

    queryText += ' ORDER BY created_at DESC LIMIT 10';

    const result = await pool.query(queryText, queryParams);
    res.json(result.rows);
  } catch (err) {
    console.error('Помилка при отриманні новин:', err.message);
    res.status(500).send('Помилка сервера при отриманні новин');
  }
});

router.get('/gallery', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM gallery ORDER BY created_at DESC');
    const imagesWithUrls = result.rows.map(row => ({
      id: row.id,
      url: `http://localhost:5000/uploads/${row.image_name}`
    }));
    
    res.json(imagesWithUrls);
  } catch (err) {
    console.error('Помилка при отриманні галереї:', err.message);
    res.status(500).send('Помилка сервера при отриманні галереї');
  }
});

module.exports = router;