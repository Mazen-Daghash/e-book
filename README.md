# E-Book Platform

A full-stack e-book platform built with the MERN stack (MongoDB, Express, React, Node.js). Users can browse books, make payments via InstaPay, and access PDF books after admin activation.

## Features

- **User Features:**
  - Browse available books with descriptions
  - User registration and authentication
  - Purchase books via InstaPay payment gateway
  - Access to all PDF books after account activation
  - Download purchased books

- **Admin Features:**
  - Admin panel to manage users
  - Activate user accounts after payment verification
  - Manage books (add, edit, delete)
  - View all payments and transaction history

## Tech Stack

- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Frontend:** React, React Router, Axios
- **Authentication:** JWT (JSON Web Tokens)
- **File Storage:** Local file system (PDFs)
- **Payment:** InstaPay integration (webhook ready)

## Project Structure

```
e-book/
├── server/
│   ├── config/         # Database configuration
│   ├── models/         # Mongoose models (User, Book, Payment)
│   ├── routes/         # API routes (auth, books, payments, admin, users)
│   ├── middleware/     # Auth middleware
│   ├── uploads/        # PDF file storage
│   └── index.js        # Express server entry point
├── client/
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── context/    # React Context (Auth)
│   │   ├── utils/      # API utilities
│   │   └── App.js      # Main React component
│   └── public/
└── package.json        # Backend dependencies
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Setup Steps

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Set up environment variables:**
   
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ebook-platform
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   INSTAPAY_API_KEY=your-instapay-api-key
   INSTAPAY_SECRET_KEY=your-instapay-secret-key
   INSTAPAY_WEBHOOK_SECRET=your-webhook-secret
   ```

5. **Create uploads directory:**
   ```bash
   mkdir server/uploads
   ```

6. **Start MongoDB** (if using local MongoDB):
   ```bash
   # On macOS/Linux
   mongod
   
   # On Windows
   # Start MongoDB service from Services
   ```

## Running the Application

### Development Mode

1. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

2. **Start the frontend (in a new terminal):**
   ```bash
   npm run client
   ```
   Frontend will run on `http://localhost:3000`

### Production Mode

1. **Build the React app:**
   ```bash
   cd client
   npm run build
   cd ..
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Books
- `GET /api/books` - Get all active books
- `GET /api/books/:id` - Get book by ID
- `GET /api/books/:id/download` - Download book PDF (protected, active users only)

### Payments
- `POST /api/payments/create` - Create payment request (protected)
- `POST /api/payments/webhook` - InstaPay webhook endpoint
- `GET /api/payments/my-payments` - Get user's payment history (protected)

### Users
- `GET /api/users/my-books` - Get user's purchased books (protected)

### Admin
- `GET /api/admin/users` - Get all users (admin only)
- `PUT /api/admin/users/:id/activate` - Activate user account (admin only)
- `PUT /api/admin/users/:id/deactivate` - Deactivate user account (admin only)
- `GET /api/admin/payments` - Get all payments (admin only)
- `GET /api/admin/books` - Get all books (admin only)
- `POST /api/admin/books` - Create a new book (admin only)
- `PUT /api/admin/books/:id` - Update a book (admin only)
- `DELETE /api/admin/books/:id` - Delete a book (admin only)

## InstaPay Integration

The platform includes a webhook endpoint for InstaPay payment processing:

1. When a user initiates payment, a payment record is created with status "pending"
2. InstaPay sends a webhook to `/api/payments/webhook` when payment is processed
3. The webhook updates the payment status and user payment status
4. Admin can then activate the user account through the admin panel
5. Once activated, the user gets access to all books

**Note:** You'll need to integrate with the actual InstaPay API and configure the webhook URL in your InstaPay dashboard.

## Creating an Admin User

To create an admin user, you can use MongoDB directly or create a script:

1. Register a user normally through the app
2. Connect to MongoDB and update the user's role:
   ```javascript
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "admin" } }
   )
   ```

## Default User Flow

1. User registers/ logs in
2. User browses available books
3. User clicks "Purchase" on a book
4. Payment is initiated via InstaPay
5. User completes payment
6. InstaPay webhook updates payment status
7. Admin sees the payment in admin panel
8. Admin activates the user account
9. User can now download all available books

## Security Notes

- Change `JWT_SECRET` in production
- Use HTTPS in production
- Secure the InstaPay webhook endpoint (validate webhook signatures)
- Implement rate limiting for API endpoints
- Add input validation and sanitization
- Use environment variables for all sensitive data

## Deployment

### Deploying to Hostinger

See the detailed deployment guide in [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step instructions on deploying to Hostinger.

Quick steps:
1. Set up MongoDB Atlas (free tier works fine)
2. Build the React app: `cd client && npm run build`
3. Upload project to Hostinger
4. Configure environment variables in Hostinger panel
5. Create Node.js application in Hostinger
6. Set up admin account via SSH/terminal

For a detailed checklist, see [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md).

### Environment Variables for Production

See `env.template` for all required environment variables. Key variables:
- `MONGODB_URI` - Your MongoDB Atlas connection string
- `JWT_SECRET` - A secure random string for JWT signing
- `REACT_APP_API_URL` - Your production API URL (e.g., `https://yourdomain.com/api`)
- `PORT` - Server port (usually assigned by Hostinger)

## License

ISC

