import React, { useState, useEffect } from 'react';
import {
  Card, CardContent, Typography, Grid, Button, Divider, Box,
  Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle,
  Paper, TextField
} from '@mui/material';
import { toast } from 'react-toastify';
import { People, CalendarToday, Inventory, Edit, Article } from '@mui/icons-material';

function AdminPage() {
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [products, setProducts] = useState([]);
  const [blogs, setBlogs] = useState([]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteInfo, setDeleteInfo] = useState({ id: null, type: '' });

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const [editBlogDialogOpen, setEditBlogDialogOpen] = useState(false);
  const [editBlog, setEditBlog] = useState(null);

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchUsers();
    fetchAppointments();
    fetchProducts();
    fetchBlogs();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch('https://denizvet-backend.onrender.com/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      const adminEmail = "denizozcn@denizvet.com";
      const normalUsers = data.filter(user => user.email !== adminEmail);
      setUsers(normalUsers);
    } catch {
      toast.error('Kullanıcılar alınamadı');
    }
  };

  const fetchAppointments = async () => {
    try {
      const res = await fetch('https://denizvet-backend.onrender.com/api/admin/appointments', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setAppointments(data);
    } catch {
      toast.error('Randevular alınamadı');
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch('https://denizvet-backend.onrender.com/api/admin/products', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProducts(data);
    } catch {
      toast.error('Ürünler alınamadı');
    }
  };

  const fetchBlogs = async () => {
    try {
      const res = await fetch('https://denizvet-backend.onrender.com/api/blogs');
      const data = await res.json();
      setBlogs(data);
    } catch {
      toast.error('Bloglar alınamadı');
    }
  };

  const handleConfirmOpen = (id, type) => {
    setDeleteInfo({ id, type });
    setDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    const { id, type } = deleteInfo;
    setDialogOpen(false);
    try {
      const urlMap = {
        user: `https://denizvet-backend.onrender.com/api/admin/users/${id}`,
        appointment: `https://denizvet-backend.onrender.com/api/admin/appointments/${id}`,
        product: `https://denizvet-backend.onrender.com/api/admin/products/${id}`
      };
      const res = await fetch(urlMap[type], {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        toast.success(`${type === 'user' ? 'Kullanıcı' : type === 'appointment' ? 'Randevu' : 'Ürün'} silindi`);
        if (type === 'user') fetchUsers();
        if (type === 'appointment') fetchAppointments();
        if (type === 'product') fetchProducts();
      } else {
        toast.error('Silme işlemi başarısız');
      }
    } catch (err) {
      toast.error('Bir hata oluştu');
    }
  };

  const handleEditOpen = (product) => {
    setEditProduct({ ...product });
    setEditDialogOpen(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSave = async () => {
    try {
      const res = await fetch(`https://denizvet-backend.onrender.com/api/admin/products/${editProduct._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(editProduct),
      });
      if (res.ok) {
        toast.success('Ürün güncellendi');
        setEditDialogOpen(false);
        fetchProducts();
      } else {
        toast.error('Ürün güncellenemedi');
      }
    } catch {
      toast.error('Bir hata oluştu');
    }
  };

  const handleEditBlogOpen = (blog) => {
    setEditBlog({ ...blog });
    setEditBlogDialogOpen(true);
  };

  const handleEditBlogChange = (e) => {
    const { name, value } = e.target;
    setEditBlog((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditBlogSave = async () => {
    try {
      const res = await fetch(`https://denizvet-backend.onrender.com/api/admin/blogs/${editBlog._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(editBlog),
      });
      if (res.ok) {
        toast.success('Blog güncellendi');
        setEditBlogDialogOpen(false);
        fetchBlogs();
      } else {
        toast.error('Blog güncellenemedi');
      }
    } catch {
      toast.error('Bir hata oluştu');
    }
  };

  return (
    <Box sx={{ padding: 4, backgroundColor: '#f8f4f0', minHeight: '100vh' }}>
      <Typography variant="h4" gutterBottom>Admin Panel</Typography>

      {/* Dashboard */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
            <People color="primary" fontSize="large" />
            <Typography variant="h6">Kullanıcılar</Typography>
            <Typography variant="h4">{users.length}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
            <CalendarToday color="secondary" fontSize="large" />
            <Typography variant="h6">Randevular</Typography>
            <Typography variant="h4">{appointments.length}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
            <Inventory color="success" fontSize="large" />
            <Typography variant="h6">Ürünler</Typography>
            <Typography variant="h4">{products.length}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
            <Article color="warning" fontSize="large" />
            <Typography variant="h6">Bloglar</Typography>
            <Typography variant="h4">{blogs.length}</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Kullanıcılar */}
      <Typography variant="h5" gutterBottom>Kullanıcılar</Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {users.map((user) => (
          <Grid item xs={12} sm={6} md={4} key={user._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{user.name || 'İsimsiz Kullanıcı'}</Typography>
                <Typography variant="body2">{user.email}</Typography>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={() => handleConfirmOpen(user._id, 'user')}
                  sx={{ mt: 1, textTransform: 'none' }}
                >
                  Sil
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Ürünler */}
      <Typography variant="h5" gutterBottom>Ürünler</Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography>₺{product.price}</Typography>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={() => handleConfirmOpen(product._id, 'product')}
                  sx={{ mt: 1, mr: 1, textTransform: 'none' }}
                >
                  Sil
                </Button>
                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  onClick={() => handleEditOpen(product)}
                  sx={{ mt: 1, textTransform: 'none' }}
                >
                  Düzenle
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Bloglar */}
      <Typography variant="h5" gutterBottom>Bloglar</Typography>
      <Grid container spacing={2}>
        {blogs.map((blog) => (
          <Grid item xs={12} sm={6} md={4} key={blog._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{blog.title}</Typography>
                <Typography variant="body2">{blog.content.slice(0, 100)}...</Typography>
                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  onClick={() => handleEditBlogOpen(blog)}
                  sx={{ mt: 1, textTransform: 'none' }}
                >
                  Düzenle
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ÜRÜN DÜZENLEME DİALOG */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)}>
        <DialogTitle>Ürünü Düzenle</DialogTitle>
        <DialogContent>
          <TextField
            label="Ürün Adı"
            name="name"
            value={editProduct?.name || ''}
            onChange={handleEditChange}
            fullWidth margin="normal"
          />
          <TextField
            label="Fiyat (₺)"
            name="price"
            type="number"
            value={editProduct?.price || ''}
            onChange={handleEditChange}
            fullWidth margin="normal"
          />
          <TextField
            label="Açıklama"
            name="description"
            value={editProduct?.description || ''}
            onChange={handleEditChange}
            fullWidth multiline rows={3} margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>İptal</Button>
          <Button onClick={handleEditSave} variant="contained" color="primary">Kaydet</Button>
        </DialogActions>
      </Dialog>
      {/* BLOG DÜZENLEME DİALOG */}
      <Dialog open={editBlogDialogOpen} onClose={() => setEditBlogDialogOpen(false)}>
        <DialogTitle>Blog Yazısını Düzenle</DialogTitle>
        <DialogContent>
          <TextField
            label="Başlık"
            name="title"
            value={editBlog?.title || ''}
            onChange={handleEditBlogChange}
            fullWidth margin="normal"
          />
          <TextField
            label="İçerik"
            name="content"
            value={editBlog?.content || ''}
            onChange={handleEditBlogChange}
            fullWidth multiline rows={5} margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditBlogDialogOpen(false)}>İptal</Button>
          <Button onClick={handleEditBlogSave} variant="contained" color="primary">Kaydet</Button>
        </DialogActions>
      </Dialog>

      {/* SİLME ONAYI DİALOG */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>Silme Onayı</DialogTitle>
        <DialogContent>
          <DialogContentText>Bu işlemi gerçekleştirmek istediğinize emin misiniz? Bu işlem geri alınamaz.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Vazgeç</Button>
          <Button onClick={handleConfirmDelete} color="error" autoFocus>
            Evet, Sil
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default AdminPage;
