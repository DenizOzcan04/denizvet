const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');

// GET /api/blogs → Tüm blogları getir
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    console.error('Blogları getirirken hata:', error);
    res.status(500).json({ message: 'Blogları getirirken hata oluştu.' });
  }
});

// POST /api/blogs → Yeni blog oluştur (şimdilik public API yapıyoruz)
router.post('/', async (req, res) => {
  const { title, content, imageUrl } = req.body;

  try {
    const newBlog = new Blog({ title, content, imageUrl });
    await newBlog.save();
    res.status(201).json({ message: 'Blog başarıyla oluşturuldu.' });
  } catch (error) {
    console.error('Blog oluşturma hatası:', error);
    res.status(500).json({ message: 'Blog oluşturulurken hata oluştu.' });
  }
});
// GET /api/blogs/:id → Tek blog getir
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog bulunamadı.' });
    }
    res.json(blog);
  } catch (error) {
    console.error('Blog detayını getirirken hata:', error);
    res.status(500).json({ message: 'Blog detayını getirirken hata oluştu.' });
  }
});


module.exports = router;
