import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function BlogDetailPage() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetch(`https://denizvet-backend.onrender.com/api/blogs/${id}`)
      .then((res) => res.json())
      .then((data) => setBlog(data))
      .catch((err) => console.error('Blog detayı alınırken hata:', err));
  }, [id]);

  if (!blog) return <p>Blog yükleniyor...</p>;

  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>{blog.title}</h1>

      <small style={dateStyle}>
        {new Date(blog.createdAt).toLocaleDateString('tr-TR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </small>

      {blog.imageUrl && (
        <img
          src={blog.imageUrl}
          alt={blog.title}
          style={imageStyle}
        />
      )}

      <p style={contentStyle}>{blog.content}</p>

      <Link to="/blog" style={backLinkStyle}>
        ← Bloga geri dön
      </Link>
    </div>
  );
}

// Stil ayarları
const pageStyle = {
  padding: '40px 20px',
  maxWidth: '800px',
  margin: '0 auto',
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  color: '#333',
  lineHeight: '1.8',
};

const titleStyle = {
  textAlign: 'center',
  fontSize: '32px',
  marginBottom: '10px',
};

const dateStyle = {
  display: 'block',
  textAlign: 'center',
  color: '#888',
  marginBottom: '20px',
  fontSize: '14px',
};

const imageStyle = {
  display: 'block',
  margin: '0 auto 20px',
  maxWidth: '100%',
  maxHeight: '400px',
  objectFit: 'cover',
  borderRadius: '10px',
  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
};

const contentStyle = {
  fontSize: '18px',
  textAlign: 'justify',
};

const backLinkStyle = {
  display: 'inline-block',
  marginTop: '30px',
  color: 'white',
  backgroundColor: '#007bff',
  padding: '10px 15px',
  borderRadius: '5px',
  textDecoration: 'none',
  fontWeight: 'bold',
};

export default BlogDetailPage;
