import React from 'react';

function TermsOfUsePage() {
  return (
    <div style={pageStyle}>
      <h1>Kullanım Şartları</h1>
      <p>
        Bu web sitesini kullanarak aşağıdaki şartları kabul etmiş sayılırsınız. 
        DenizVet, site içeriğinde değişiklik yapma hakkını saklı tutar.
      </p>
      <p>
        Sitemiz üzerinden sunulan bilgiler yalnızca bilgilendirme amaçlıdır ve profesyonel veteriner tavsiyesinin yerini almaz.
      </p>
      <p>
        Siteyi kötü amaçlı kullanmak, içerikleri izinsiz kopyalamak yasaktır.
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

export default TermsOfUsePage;
