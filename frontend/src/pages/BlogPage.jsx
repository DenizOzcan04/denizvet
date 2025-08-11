import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // ✅ Link ekliyoruz

function BlogPage() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch('https://denizvet-backend.onrender.com/api/blogs')
      .then((res) => res.json())
      .then((data) => setBlogs(data))
      .catch((err) => console.error('Blogları çekerken hata:', err));
  }, []);

  return (
    <div
    style={{
      backgroundColor: '#f8f4f0',
      minHeight: '100vh',
      padding: '40px 20px',
    }}
  >
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1>Blog Yazıları</h1>
      {blogs.map((blog) => (
        <div
          key={blog._id}
          style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '15px',
            marginBottom: '20px',
            boxShadow: '0px 4px 10px rgba(0,0,0,0.05)',
            display: 'flex',
            gap: '15px',
            alignItems: 'flex-start',
            backgroundColor: '#fff', // kartlar açık renk kalsın
          }}
        >
          {blog.imageUrl && (
            <img
              src={blog.imageUrl}
              alt={blog.title}
              style={{
                width: '150px',
                height: '100px',
                objectFit: 'cover',
                borderRadius: '5px',
                flexShrink: 0,
              }}
            />
          )}

          <div style={{ flex: 1 }}>
            <h2>{blog.title}</h2>
            <p>
              {blog.content.length > 150
                ? blog.content.substring(0, 150) + '...'
                : blog.content}
            </p>
            <small>{new Date(blog.createdAt).toLocaleString()}</small>
            <br />
            <Link
              to={`/blog/${blog._id}`}
              style={{
                color: '#007bff',
                textDecoration: 'underline',
                display: 'inline-block',
                marginTop: '10px',
              }}
            >
              Devamını oku →
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>
);
}

export default BlogPage;
