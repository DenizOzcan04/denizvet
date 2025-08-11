import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaEnvelope, FaPhone, FaMapMarkedAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom'; // Gizlilik için dahili linkler

function Footer() {
  return (
    <footer style={footerStyle}>
      <div style={footerContentStyle}>
        {/* Sol kısım */}
        <div style={sectionStyle}>
          <h3>DenizVet</h3>
          <p>Evcil dostlarınızın sağlığı için buradayız.</p>
        </div>

        {/* Orta kısım */}
        <div style={sectionStyle}>
          <h4>İletişim</h4>
          <p style={contactItemStyle}><FaEnvelope style={iconInlineStyle} /> info@denizvet.com</p>
          <p style={contactItemStyle}><FaPhone style={iconInlineStyle} /> +90 212 123 45 67</p>
          <p style={contactItemStyle}><FaMapMarkedAlt style={iconInlineStyle} /> Barbaros Bulvarı No:102, Beşiktaş, İstanbul</p>
        </div>

        {/* Sağ kısım */}
        <div style={sectionStyle}>
          <h4>Bizi Takip Edin</h4>
          <div style={socialIconsStyle}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={iconLinkStyle}>
              <FaFacebookF />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={iconLinkStyle}>
              <FaInstagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={iconLinkStyle}>
              <FaTwitter />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={iconLinkStyle}>
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Alt bar */}
      <div style={bottomBarStyle}>
        <p style={{ margin: '5px 0' }}>
          © {new Date().getFullYear()} DenizVet - Tüm hakları saklıdır.
        </p>
        <div style={policyLinksStyle}>
          <Link to="/privacy-policy" style={policyLinkStyle}>Gizlilik Politikası</Link>
          <Link to="/terms-of-use" style={policyLinkStyle}>Kullanım Şartları</Link>
          <Link to="/kvkk" style={policyLinkStyle}>KVKK</Link>
        </div>
      </div>
    </footer>
  );
}

const footerStyle = {
  backgroundColor: '#222',
  color: '#fff',
  paddingTop: '20px',
  paddingBottom: '10px',
  //marginTop: '40px',
  borderTop: '3px solid #007bff',
};

const footerContentStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 20px',
};

const sectionStyle = {
  flex: '1',
  minWidth: '200px',
  margin: '10px',
};

const contactItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginBottom: '5px',
};

const iconInlineStyle = {
  fontSize: '16px',
};

const socialIconsStyle = {
  display: 'flex',
  gap: '15px',
  fontSize: '24px',
  marginTop: '10px',
};

const iconLinkStyle = {
  color: '#fff',
  transition: 'color 0.3s',
  textDecoration: 'none',
};

const bottomBarStyle = {
  textAlign: 'center',
  marginTop: '20px',
  paddingTop: '10px',
  paddingBottom: '10px',
  borderTop: '1px solid #444',
  fontSize: '14px',
  color: '#aaa',
};

const policyLinksStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '15px',
  marginTop: '5px',
  flexWrap: 'wrap',
};

const policyLinkStyle = {
  color: '#aaa',
  textDecoration: 'none',
  transition: 'color 0.3s',
};

policyLinkStyle[':hover'] = {
  color: '#007bff',
};

export default Footer;
