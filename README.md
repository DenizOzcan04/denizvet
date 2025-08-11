# DenizVet – Veteriner Randevu & E-Ticaret Sistemi

React (frontend) + Node.js/Express (backend) + MongoDB ile geliştirilen, randevu yönetimi, ürün/sepet ve Stripe ödemelerini içeren tam-stack bir uygulama.

## ✨ Özellikler
- 👩‍⚕️ **Klinik Paneli:** Randevu onay/iptal, takvim (FullCalendar).
- 👤 **Kullanıcı Profili:** İsim/adres düzenleme, sipariş geçmişi (webhook sonrası).
- 🛒 **E-Ticaret:** Ürün listesi, **Sepete Ekle**, Stripe Checkout.
- 🔐 **Kimlik Doğrulama:** JWT tabanlı auth ve rol bazlı erişim.
- 📰 **Blog:** Blog listesi ve admin tarafından yönetim.
- 🌐 **Dağıtım:** Backend (örn. Render), Frontend (örn. Vercel/Netlify/host).

## 🗂️ Monorepo Yapısı
```
denizvet/
  backend/    # Node.js/Express + MongoDB + Stripe
  frontend/   # React + React Router + Context (Sepet)
  screenshots/# README ve LinkedIn için görseller
```

## 🚀 Kurulum (Lokal)
> Node.js 18+ önerilir.

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env  # içini kendi değerlerinle doldur
npm run dev           # veya npm start
```

`backend/.env` için gerekenler:
```
PORT=5000
MONGO_URI=your_mongo_uri_here
JWT_SECRET=your_jwt_secret_here
CLIENT_URL=http://localhost:3000
STRIPE_SECRET_KEY=your_stripe_secret_here
STRIPE_WEBHOOK_SECRET=your_webhook_secret_here
```

### 2) Frontend
```bash
cd ../frontend
npm install
cp .env.example .env
npm start
```

`frontend/.env` için:
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_publishable_key_here
```

> Varsayılan URL’ler: Backend `http://localhost:5000`, Frontend `http://localhost:3000`.

## 🔌 Örnek API Uçları
- `POST /api/auth/register` – Kayıt
- `POST /api/auth/login` – Giriş (JWT)
- `GET  /api/appointments` – Randevular (rol/kimlik doğrulama)
- `POST /api/checkout/create-session` – Stripe Checkout
- `POST /api/stripe/webhook` – **Stripe Webhook** (sipariş kaydı)

> Geliştirmede Stripe CLI:  
> `stripe listen --forward-to http://localhost:5000/api/stripe/webhook`

## 🖼️ Ekran Görüntüleri
| Ana sayfa | Randevu | Ürünler |
|---|---|---|
| ![](screenshots/home.png) | ![](screenshots/appointment.png) | ![](screenshots/products.png) |

| Blog | Admin Panel | Klinik Takvimi |
|---|---|---|
| ![](screenshots/blog.png) | ![](screenshots/admin-panel.png) | ![](screenshots/clinic-calendar.png) |

## 🧰 Teknolojiler
**Frontend:** React, React Router, Context, FullCalendar, Stripe  
**Backend:** Node.js, Express, MongoDB (Mongoose), JWT, Stripe Webhooks

## 🔐 Güvenlik
`.env` dosyaları **commit edilmez**. Örnekler `.env.example` olarak verilmiştir.

## 📄 Lisans
MIT

## 👤 Geliştirici
Deniz Özcan – denizozcan.net
