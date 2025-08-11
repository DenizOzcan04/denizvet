const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    imageUrl: {
        type: String,
        required: true
    },
    petType: {  // Evcil hayvan türü
        type: String,
        required: true,
        enum: ['Kedi', 'Köpek', 'Kuş', 'Diğer']
    },
    productType: {  // Ürün türü
        type: String,
        required: true,
        enum: ['Mama', 'Aksesuar', 'Bakım Ürünleri']
    }
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
