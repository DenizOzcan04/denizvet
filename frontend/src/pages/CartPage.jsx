import React from 'react';
import { useCart } from '../context/CartContext';
import { Button } from '@mui/material';
import { toast } from 'react-toastify';

function CartPage() {
  const { cartItems, removeFromCart } = useCart();
  const isLoggedIn = Boolean(localStorage.getItem('token'));
  const userId = localStorage.getItem('userId');

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    if (!isLoggedIn) {
      toast.warning('Satın alma işlemi için giriş yapmalısınız.');
      return;
    }

    try {
      const response = await fetch(
        'https://denizvet-backend.onrender.com/api/payment/create-checkout-session',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: cartItems,
            amount: totalPrice,
            userId: userId,
          }),
        }
      );

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error('Ödeme bağlantısı alınamadı.');
      }
    } catch (error) {
      toast.error('Ödeme sırasında bir hata oluştu.');
      console.error(error);
    }
  };

  return (
    <div style={pageStyle}>
      <h1 style={headingStyle}>Sepetim</h1>

      {cartItems.length === 0 ? (
        <p style={emptyText}>Sepetiniz boş.</p>
      ) : (
        <div style={cartListStyle}>
          {cartItems.map((item, index) => (
            <div key={index} style={cartItemStyle}>
              <img src={item.imageUrl} alt={item.name} style={imageStyle} />
              <div style={{ flex: 1 }}>
                <h3>{item.name}</h3>
                <p>Fiyat: {item.price} TL</p>
                <p>Adet: {item.quantity}</p>
              </div>
              <Button
                variant="outlined"
                color="error"
                onClick={() => removeFromCart(item._id)}
              >
                Kaldır
              </Button>
            </div>
          ))}

          <div style={footerStyle}>
            <h2>Toplam Tutar: {totalPrice.toFixed(2)} TL</h2>
            <Button
              variant="contained"
              color="success"
              style={checkoutButton}
              onClick={handleCheckout}
            >
              Satın Al
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// ✅ Stil ayarları
const pageStyle = {
  padding: '40px 20px',
  backgroundColor: '#f8f4f0',
  minHeight: '100vh',
};

const headingStyle = {
  textAlign: 'center',
  marginBottom: '30px',
};

const emptyText = {
  textAlign: 'center',
  fontSize: '18px',
  color: '#777',
};

const cartListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  maxWidth: '800px',
  margin: '0 auto',
};

const cartItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  backgroundColor: 'white',
  padding: '20px',
  borderRadius: '12px',
  boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
};

const imageStyle = {
  width: '120px',
  height: '120px',
  objectFit: 'cover',
  borderRadius: '8px',
};

const footerStyle = {
  marginTop: '30px',
  textAlign: 'center',
};

const checkoutButton = {
  marginTop: '10px',
  fontSize: '16px',
};

export default CartPage;
