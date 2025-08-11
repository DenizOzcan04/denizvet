import React from 'react';

function KvkkPage() {
  return (
    <div style={pageStyle}>
      <h1>Kişisel Verilerin Korunması (KVKK)</h1>
      <p>
        DenizVet olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında kişisel verilerinizin güvenliğine büyük önem veriyoruz.
      </p>
      <p>
        Kişisel verileriniz, ilgili mevzuata uygun olarak toplanır, saklanır ve işlenir.
      </p>
      <p>
        KVKK kapsamındaki haklarınızı kullanmak için bizimle iletişime geçebilirsiniz.
      </p>
    </div>
  );
}

const pageStyle = {
  padding: '20px',
  maxWidth: '800px',
  margin: '0 auto',
  backgroundColor: '#f9f9f9',
  borderRadius: '8px',
  boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
};

export default KvkkPage;
