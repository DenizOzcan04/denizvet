import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Drawer, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

function ProductPage() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterData, setFilterData] = useState({
    petType: 'All',
    productType: 'All',
    priceRange: 'All'
  });

  const { addToCart } = useCart();

  useEffect(() => {
    axios.get('https://denizvet-backend.onrender.com/api/products')
      .then(response => {
        setProducts(response.data);
        setFilteredProducts(response.data);
      })
      .catch(error => {
        console.error('Ürünler alınamadı:', error);
      });
  }, []);

  const handleFilterChange = () => {
    let filtered = products;

    if (filterData.petType !== 'All') {
      filtered = filtered.filter(product => product.petType === filterData.petType);
    }

    if (filterData.productType !== 'All') {
      filtered = filtered.filter(product => product.productType === filterData.productType);
    }

    if (filterData.priceRange !== 'All') {
      const [minPrice, maxPrice] = filterData.priceRange.split('-').map(Number);
      filtered = filtered.filter(product => product.price >= minPrice && product.price <= maxPrice);
    }

    setFilteredProducts(filtered);
    setIsFilterOpen(false);
  };

  const handleChange = (e) => {
    setFilterData({
      ...filterData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success('Ürün sepete eklendi!');
  };

  return (
    <div style={pageStyle}>
      <h1>Ürünlerimiz</h1>
      <p>Evcil hayvanınızın sağlığı için veteriner ürünlerini burada bulabilirsiniz.</p>

      <Button
        variant="contained"
        color="primary"
        onClick={() => setIsFilterOpen(true)}
        style={{ marginBottom: '20px', fontSize: '16px', fontWeight: 'bold' }}
      >
        FİLTRELE
      </Button>

      <Drawer anchor="right" open={isFilterOpen} onClose={() => setIsFilterOpen(false)}>
        <div style={{ padding: '20px', width: '300px' }}>
          <h3>Filtrele</h3>
          <FormControl fullWidth style={{ marginBottom: '20px' }}>
            <InputLabel>Evcil Hayvan Türü</InputLabel>
            <Select name="petType" value={filterData.petType} onChange={handleChange}>
              <MenuItem value="All">Tüm Evcil Hayvanlar</MenuItem>
              <MenuItem value="Kedi">Kedi</MenuItem>
              <MenuItem value="Köpek">Köpek</MenuItem>
              <MenuItem value="Kuş">Kuş</MenuItem>
              <MenuItem value="Diğer">Diğer</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth style={{ marginBottom: '20px' }}>
            <InputLabel>Ürün Türü</InputLabel>
            <Select name="productType" value={filterData.productType} onChange={handleChange}>
              <MenuItem value="All">Tüm Ürünler</MenuItem>
              <MenuItem value="Mama">Mama</MenuItem>
              <MenuItem value="Aksesuar">Aksesuar</MenuItem>
              <MenuItem value="Bakım Ürünleri">Bakım Ürünleri</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth style={{ marginBottom: '20px' }}>
            <InputLabel>Fiyat Aralığı</InputLabel>
            <Select name="priceRange" value={filterData.priceRange} onChange={handleChange}>
              <MenuItem value="All">Tüm Fiyatlar</MenuItem>
              <MenuItem value="0-50">0 - 50 TL</MenuItem>
              <MenuItem value="51-100">51 - 100 TL</MenuItem>
              <MenuItem value="101-200">101 - 200 TL</MenuItem>
              <MenuItem value="201-500">201 - 500 TL</MenuItem>
              <MenuItem value="501-1000">501 - 1000 TL</MenuItem>
            </Select>
          </FormControl>

          <Button variant="contained" color="secondary" onClick={handleFilterChange}>
            Uygula
          </Button>
        </div>
      </Drawer>

      <div style={productListStyle}>
        {filteredProducts.map((product) => (
          <div key={product._id} style={productCardStyle}>
            <img src={product.imageUrl} alt={product.name} style={productImageStyle} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>{`Fiyat: ${product.price} TL`}</p>
            <Button
              variant="contained"
              color="success"
              style={buttonStyle}
              onClick={() => handleAddToCart(product)}
            >
              Sepete Ekle
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Stil ayarları
const pageStyle = {
  padding: '20px',
  textAlign: 'center',
  backgroundColor: '#f8f4f0',
};

const productListStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
  gap: '20px',
  marginTop: '20px',
};

const productCardStyle = {
  backgroundColor: 'white',
  padding: '15px',
  borderRadius: '8px',
  boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
  textAlign: 'center',
};

const productImageStyle = {
  width: '100%',
  height: '200px',
  objectFit: 'cover',
  borderRadius: '8px',
};

const buttonStyle = {
  padding: '10px 20px',
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '16px',
  marginTop: '10px',
};

export default ProductPage;
