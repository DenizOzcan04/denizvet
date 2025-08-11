import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';

function SuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart(); // Ödeme tamamlandıktan sonra sepeti temizle
  }, []);

  return (
    <div style={pageStyle}>
      <h1>🎉 Ödeme Başarılı</h1>
      <p>Teşekkür ederiz! Ödemeniz başarıyla alındı.</p>
      <p>Sipariş detaylarını <strong>Profil &gt; Siparişlerim</strong> sayfasından görüntüleyebilirsiniz.</p>
    </div>
  );
}

const pageStyle = {
  padding: '20px',
  textAlign: 'center',
  backgroundColor: '#e8f5e9',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  fontSize: '18px',
};

export default SuccessPage;
