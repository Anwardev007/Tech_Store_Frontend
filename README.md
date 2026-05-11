# TechStore E-commerce Website

## Project Description

TechStore is a simple full-stack e-commerce website developed using the MERN stack principles. It allows users to browse products, register/login, add items to cart, and place orders. The system also manages product stock dynamically and stores user/cart data in a MongoDB database.

## Website Functionalities

### User Authentication

User Registration (with name, email, password)
User Login & Logout using session management
Dynamic navbar (shows username when logged in)

### Product Management

Products are automatically seeded into MongoDB on server start
Dynamic product listing from database
Product details page with:

Image
Price
Description
Stock availability

### Cart System

Add products to cart
Select quantity (+ / -)
Prevent adding more than available stock
Store cart in MongoDB (per user)
Display cart items dynamically
Remove items from cart

### Order / Checkout

Proceed to checkout
Cart is cleared after checkout
Stock updates automatically in database

### UI Features

Responsive design
Modern layout with sections (Hero, Products, Footer)
Dynamic updates based on login state

## Technologies Used

### Frontend:

HTML
CSS
JavaScript (Vanilla JS)

### Backend:

Node.js
Express.js

### Database:

MongoDB (Mongoose)

### 1 Installation & Setup (Run Locally)

Extract the Project
Download the ZIP file
Extract it anywhere on your system
Open Project Folders
Open the extracted folder
You will see two main folders:
frontend
backend

````



### 2 Install Backend Dependencies

```bash
cd backend
npm install
````

### 3 Setup MongoDB

Install MongoDB locally OR use MongoDB Compass
Make sure MongoDB is running on:

```
mongodb://127.0.0.1:27017/techstore
```

### 4 Start Backend Server

```bash
nodemon server.js
```

OR

```bash
node server.js
```

You should see:

```
DB Connected
Server running on port 5000
```

### 5 Run Frontend

Open frontend folder
Open `index.html` using Live Server (VS Code recommended)

OR simply double-click:

```
index.html
```

## API Base URL

```
http://127.0.0.1:5000/api
```

## Project Structure

```
/frontend
  ├── index.html
  ├── products.html
  ├── cart.html
  ├── login.html
  ├── register.html
  ├── contact.html
  ├── css/
  ├── js/

/backend
  ├── server.js
  ├── models/
  ├── routes/
```

## Important Notes

Session-based authentication is used
Make sure CORS is enabled with credentials
Products are auto-inserted into DB when server starts

## Future Improvements

Password hashing (bcrypt)
Payment gateway integration
Order history page
Admin dashboard

## Author

Developed by Anwar007
