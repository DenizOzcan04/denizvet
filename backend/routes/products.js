const express = require('express');
const Product = require('../models/Product'); // Product modelini içeri aktar
const router = express.Router();

// Ürünleri listeleme (GET /api/products) - Filtreleme işlevi eklendi
router.get('/', async (req, res) => {
    try {
        // Query parametrelerini al
        const { petType, productType, priceRange } = req.query;

        // Filtreleme için sorgu objesi oluştur
        let query = {};

        if (petType && petType !== 'All') {
            query.petType = petType; // Evcil hayvan türüne göre filtrele
        }

        if (productType && productType !== 'All') {
            query.productType = productType; // Ürün türüne göre filtrele
        }

        // Fiyat aralığına göre filtreleme
        if (priceRange && priceRange !== 'All') {
            const [minPrice, maxPrice] = priceRange.split('-').map(Number);
            query.price = { $gte: minPrice, $lte: maxPrice }; // Fiyat aralığını kontrol et
        }

        // MongoDB'den filtrelenmiş ürünleri getir
        const products = await Product.find(query);

        res.status(200).json(products); // Ürünleri JSON formatında döndür
    } catch (error) {
        console.error('Ürünler alınamadı:', error);
        res.status(500).json({ message: 'Ürünler alınamadı.' });
    }
});

// Ürün ekleme (POST /api/products) - petType ve productType eklendi
router.post('/products', async (req, res) => {
    const { name, description, price, imageUrl, petType, productType } = req.body;

    // Gerekli alanları kontrol et
    if (!name || !description || !price || !imageUrl || !petType || !productType) {
        return res.status(400).json({ message: 'Lütfen tüm alanları doldurun.' });
    }

    try {
        // Yeni ürün oluştur
        const newProduct = new Product({
            name,
            description,
            price,
            imageUrl,
            petType,        // Evcil hayvan türü
            productType     // Ürün türü
        });

        // Ürünü kaydet
        await newProduct.save();

        res.status(201).json({ message: 'Ürün başarıyla eklendi.' });
    } catch (error) {
        console.error('Ürün eklenemedi:', error);
        res.status(500).json({ message: 'Ürün eklenemedi.' });
    }
});

module.exports = router;
