import React from 'react';

function CancelPage() {
    return (
        <div style={pageStyle}>
            <h1>Ödeme İptal Edildi ❌</h1>
            <p>Ödemeniz iptal edildi veya başarısız oldu. Lütfen tekrar deneyin.</p>
        </div>
    );
}

const pageStyle = {
    padding: '50px',
    textAlign: 'center',
    backgroundColor: '#fff0f0',
    height: '100vh',
};

export default CancelPage;
