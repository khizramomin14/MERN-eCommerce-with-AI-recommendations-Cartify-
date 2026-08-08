# 🛒 Cartify – AI-Powered E-Commerce Platform

Cartify is a full-stack e-commerce web application built using the **MERN stack**. It provides a complete online shopping experience with product management, shopping cart, wishlist, coupons, reviews, order tracking, notifications, admin management, and an AI-powered product recommendation system.

## 🚀 Features

### 👤 User Features

* User registration and login
* JWT authentication
* User profile
* Product browsing
* Product search
* Shopping cart
* Wishlist
* Product ratings and reviews
* Quantity selection
* Coupon and discount system
* Checkout and order placement
* Order history
* Order tracking
* Order cancellation
* Notifications
* Dark / Light theme
* AI-based product recommendations

## 🤖 AI Product Recommendation

Cartify uses a **Content-Based Recommendation System** to recommend products similar to the product currently being viewed.

The recommendation system uses:

* Python
* Flask
* Scikit-learn
* TF-IDF Vectorization
* Cosine Similarity

Product descriptions are converted into numerical TF-IDF vectors. Cosine similarity is then used to calculate similarity between products and identify relevant recommendations.

### Recommendation Flow

```text
Product Descriptions
        ↓
Text Processing
        ↓
TF-IDF Vectorization
        ↓
Cosine Similarity
        ↓
Similarity Scores
        ↓
Top Similar Products
        ↓
Recommended Products
```

## 📊 Admin Dashboard

Cartify includes an admin dashboard for managing the application.

The dashboard provides:

* Total Users
* Total Products
* Total Orders
* Total Revenue
* Product Management
* User Management
* Order Management
* Coupon Management
* Notification Management

## 🎟️ Coupon System

Customers can apply available coupons during checkout.

Example coupons:

```text
SAVE10     - 10% OFF
WELCOME20  - 20% OFF
CARTIFY50  - 50% OFF
```

The discount is applied to the item subtotal before calculating the final order total.

## ⭐ Product Reviews

Customers can:

* Give ratings from 1–5 stars
* Write product reviews
* View existing reviews
* View average product ratings
* View review count

## 📦 Order Management

Orders contain:

* Order items
* Shipping address
* Payment method
* Items price
* Tax
* Shipping cost
* Discount
* Total price
* Payment status
* Delivery status
* Order status
* Tracking history

Order statuses include:

```text
Placed
Processing
Shipped
Delivered
Cancelled
```

## 🔔 Notification System

Cartify includes a notification system for important events such as order updates.

Notification APIs:

```text
GET    /api/notifications
POST   /api/notifications
PUT    /api/notifications/:id/read
DELETE /api/notifications/:id
```

## ❤️ Wishlist

Users can save products to their wishlist.

Features include:

* Add product to wishlist
* View wishlist
* Remove products
* Move wishlist products to cart

## 🛠️ Technology Stack

### Frontend

* React.js
* Redux Toolkit
* RTK Query
* React Bootstrap
* React Router
* Axios
* React Icons
* React Toastify

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt

### AI Recommendation Service

* Python
* Flask
* Pandas
* Scikit-learn
* TF-IDF Vectorizer
* Cosine Similarity

## 📁 Project Structure

```text
Cartify/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── screens/
│       ├── slices/
│       ├── assets/
│       └── App.js
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── recommendation/
│   └── recommender.py
│
├── README.md
└── package.json
```

## ⚙️ Installation

### 1. Open the Project in VS Code

Open the **Cartify** project folder in Visual Studio Code.

### 2. Install Frontend Dependencies

Open a VS Code terminal:

```bash
cd frontend
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 4. Install AI Dependencies

Open another terminal:

```bash
cd recommendation
pip install flask pandas scikit-learn pymongo
```

## 🔐 Environment Variables

Create a `.env` file inside the `backend` folder:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/cartify
JWT_SECRET=your_secret_key
PAYPAL_CLIENT_ID=your_paypal_client_id
```

Replace the values with your own configuration.

## ▶️ Running Cartify in VS Code

Use separate VS Code terminals.

### Terminal 1 – MongoDB

Make sure your MongoDB server is running.

### Terminal 2 – Python AI Recommendation Service

```bash
cd recommendation
python recommender.py
```

### Terminal 3 – Express Backend

```bash
cd backend
npm run server
```

### Terminal 4 – React Frontend

```bash
cd frontend
npm start
```

Open the application:

```text
http://localhost:3000
```

## 🧠 AI Recommendation System

The recommendation system works as follows:

```text
MongoDB
   ↓
Product Descriptions
   ↓
Python Flask Service
   ↓
TF-IDF Vectorization
   ↓
Cosine Similarity
   ↓
Similar Products
   ↓
Express Backend
   ↓
React Frontend
```

## 🔐 Demo Admin Login

Use the following credentials to access the Cartify Admin Dashboard:

```text
Email:    admin@email.com
Password: 123456
```

The admin dashboard provides access to product, user, order, coupon, notification, and application management features.

> **Note:** These credentials are for demonstration and academic purposes only.

## 🔮 Future Enhancements

* AI shopping assistant
* Personalized recommendations based on purchase history
* Recently viewed products
* Product comparison
* Advanced search and filters
* Return and refund management
* Email notifications
* Multiple payment gateways
* Sales forecasting
* Customer segmentation
* Flash sales

## 👨‍💻 Project

**Cartify – AI-Powered E-Commerce Platform**

This project demonstrates:

* MERN stack development
* REST API development
* MongoDB database management
* Authentication and authorization
* E-commerce functionality
* AI/ML integration
* Admin management
* Content-based product recommendation

## 📄 License

This project is developed for **educational and academic purposes**.
