# 👟 ShoeStore – MERN Stack E-Commerce Website

ShoeStore is a full-stack e-commerce web application built using the MERN stack. It allows users to browse shoes, explore products, manage their shopping cart, and place orders. It also includes an admin dashboard for managing products and orders.

## 🚀 Features

### User Features
- User registration and login
- JWT-based authentication
- Browse shoes by category
- Search and view product details
- Add and remove products from cart
- Manage wishlist
- Place and manage orders
- Responsive user interface

### Admin Features
- Admin authentication
- Add, update, and delete products
- Manage product inventory
- View and manage customer orders
- Admin dashboard

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap / React-Bootstrap
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- REST APIs

**Other Tools**
- Git & GitHub
- Cloudinary
- Render
- Netlify

## 📁 Project Structure

```text
Shoesite/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── README.md
│
└── README.md
```

*Folder structure may vary depending on the current implementation.*

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Omrag12/Shoesite.git
cd Shoesite
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add any other environment variables required by your implementation.

Start the backend:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file if required:

```env
REACT_APP_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm start
```

*Use the start scripts configured in your respective package.json files.*

## 🌐 Deployment

- Frontend: Netlify
- Backend: Render
- Database: MongoDB Atlas
- Image Storage: Cloudinary

## 👨‍💻 Developer

**Om Raghuwanshi**

- GitHub: [Omrag12](https://github.com/Omrag12)
- LinkedIn: [Om Raghuwanshi](https://linkedin.com/in/om-raghuwanshi-148221246)

## 📄 License

This project is developed for learning and portfolio purposes.
