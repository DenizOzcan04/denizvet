import React from 'react';

function PrivacyPolicyPage() {
  return (
    <div style={pageStyle}>
      <h1>Gizlilik Politikası</h1>
      <p>
        DenizVet olarak kullanıcılarımızın gizliliğine önem veriyoruz. Toplanan kişisel veriler yalnızca hizmet kalitesini artırmak amacıyla kullanılmaktadır.
      </p>
      <p>
        Kişisel bilgileriniz üçüncü taraflarla paylaşılmaz, yalnızca yasal yükümlülükler kapsamında gerekli durumlarda ilgili mercilerle paylaşılabilir.
      </p>
      <p>
        Gizlilik politikamızı dilediğiniz zaman güncelleyebiliriz. Güncellemeleri takip etmek sizin sorumluluğunuzdadır.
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

export default PrivacyPolicyPage;
