import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import petsImage from '../assets/images/pets.jpg';
import ChatBot from '../components/ChatBot';

function HomePage() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch('https://denizvet-backend.onrender.com/api/blogs')
      .then((res) => res.json())
      .then((data) => {
        const sortedBlogs = data.reverse();
        setBlogs(sortedBlogs.slice(0, 3));
      })
      .catch((err) => console.error('Blogları çekerken hata:', err));
  }, []);

  return (
    <div style={{ position: 'relative', textAlign: 'center', color: 'white' }}>
      {/* Arka plan görseli */}
      <div style={{ ...backgroundStyle, backgroundImage: `url(${petsImage})` }}>
        <div
          style={{
            padding: '80px 30px',
            background: 'rgba(0, 0, 0, 0.25)',
            maxWidth: '900px',
            margin: '0 auto',
            borderRadius: '12px',
            backdropFilter: 'blur(4px)',
          }}
        >
          <h1 style={{ fontSize: '42px', fontWeight: 'bold', marginBottom: '20px' }}>
            Evcil Hayvanınız İçin En İyi Bakımı Sağlıyoruz!
          </h1>
          <p style={{ fontSize: '20px', color: 'white', fontWeight: '400', lineHeight: '1.6' }}>
            Evcil hayvanınızın sağlığı bizim önceliğimizdir. Aşılar, genel muayene ve daha birçok hizmet için bizimle iletişime geçin!
          </p>
        </div>
      </div>

      {/* Hizmetler Bölümü */}
      <div style={servicesContainerStyle}>
        <div style={serviceCardStyle}>
          <h3>Aşılar</h3>
          <p>Evcil hayvanlarınızın sağlığı için gerekli olan tüm aşı hizmetlerini sunuyoruz.</p>
        </div>
        <div style={serviceCardStyle}>
          <h3>Genel Muayene</h3>
          <p>Evcil hayvanlarınızın düzenli kontrolünü yaparak sağlıklı yaşamlarını destekliyoruz.</p>
        </div>
        <div style={serviceCardStyle}>
          <h3>Diş Temizliği</h3>
          <p>Evcil hayvanlarınızın ağız sağlığı için profesyonel diş temizliği hizmeti sağlıyoruz.</p>
        </div>
      </div>

      {/* Blog ve Eğitici Bilgiler */}
      <div style={blogContainerStyle}>
        <h2 style={{ color: '#333' }}>Evcil Hayvan Bakımı Hakkında Daha Fazla Bilgi Edinin</h2>
        <p style={{ color: '#555' }}>
          Evcil hayvanlarınıza nasıl bakacağınız ve sağlıklı tutma yolları hakkında blog yazılarımıza göz atın!
        </p>

        {/* Blog Kartları */}
        <div style={blogCardsContainerStyle}>
          {blogs.map((blog) => (
            <div key={blog._id} style={blogCardStyle}>
              {blog.imageUrl && (
                <img
                  src={blog.imageUrl}
                  alt={blog.title}
                  style={{
                    width: '100%',
                    height: '150px',
                    objectFit: 'cover',
                    borderRadius: '8px 8px 0 0',
                  }}
                />
              )}
              <div style={{ padding: '10px' }}>
                <h4 style={{ color: '#333', fontSize: '18px', marginBottom: '8px' }}>{blog.title}</h4>
                <p style={{ fontSize: '14px', color: '#555' }}>
                  {blog.content.length > 100
                    ? blog.content.substring(0, 100) + '...'
                    : blog.content}
                </p>
                <Link to={`/blog/${blog._id}`} style={readMoreLinkStyle}>
                  Devamını oku →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Tüm bloglar linki */}
        <Link to="/blog" style={allBlogsLinkStyle}>
          Tüm Blog Yazılarını Gör →
        </Link>
      </div>

      {/* ChatBot componentini sayfaya ekledik */}
      <ChatBot />
    </div>
  );
}

const backgroundStyle = {
  backgroundSize: 'cover',
  backgroundPosition: 'center top',
  height: '100vh',
};

const servicesContainerStyle = {
  display: 'flex',
  justifyContent: 'space-around',
  marginTop: '40px',
  flexWrap: 'wrap',
};

const serviceCardStyle = {
  backgroundColor: '#fff',
  color: '#333',
  padding: '20px',
  borderRadius: '8px',
  boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
  width: '30%',
  minWidth: '250px',
  textAlign: 'center',
  marginBottom: '20px',
};

const blogContainerStyle = {
  backgroundColor: '#f4f4f9',
  padding: '30px',
  marginTop: '40px',
  textAlign: 'center',
};

const blogCardsContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '20px',
  flexWrap: 'wrap',
  marginTop: '20px',
};

const blogCardStyle = {
  width: '250px',
  backgroundColor: '#fff',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  overflow: 'hidden',
  textAlign: 'left',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
};

const readMoreLinkStyle = {
  display: 'inline-block',
  marginTop: '10px',
  color: '#007bff',
  textDecoration: 'none',
  fontWeight: 'bold',
};

const allBlogsLinkStyle = {
  display: 'inline-block',
  marginTop: '20px',
  color: '#007bff',
  textDecoration: 'underline',
  fontWeight: 'bold',
  fontSize: '16px',
};

export default HomePage;
