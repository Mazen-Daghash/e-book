# Deployment Guide for Hostinger

This guide will help you deploy your MERN stack e-book platform on Hostinger.

## Prerequisites

1. Hostinger account with Node.js hosting enabled
2. MongoDB Atlas account (free tier is fine)
3. Your domain name (or subdomain)

## Step 1: Set up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Create a new cluster (choose the free tier)
3. Create a database user:
   - Go to Database Access → Add New Database User
   - Create username and password (save these!)
4. Whitelist your IP address:
   - Go to Network Access → Add IP Address
   - Click "Allow Access from Anywhere" for development, or add Hostinger's IP range
5. Get your connection string:
   - Go to Clusters → Connect → Connect your application
   - Copy the connection string (it will look like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)
   - Replace `<password>` with your database user password

## Step 2: Prepare Your Code

### Build the React App

```bash
cd client
npm run build
cd ..
```

This creates a `client/build` folder with production-ready files.

## Step 3: Upload Files to Hostinger

1. **Connect via FTP/SFTP or File Manager:**
   - Log into your Hostinger control panel
   - Navigate to File Manager or use an FTP client (FileZilla, etc.)

2. **Upload project structure:**
   ```
   /domains/yourdomain.com/
   ├── server/
   │   ├── index.js
   │   ├── models/
   │   ├── routes/
   │   ├── middleware/
   │   ├── config/
   │   ├── scripts/
   │   └── uploads/ (create this folder)
   ├── client/
   │   └── build/ (upload the entire build folder)
   ├── package.json
   ├── node_modules/ (or install on server)
   └── .env (create this on server)
   ```

## Step 4: Configure Environment Variables

Create a `.env` file in your root directory on Hostinger with:

```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ebook-platform?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
REACT_APP_API_URL=https://yourdomain.com/api
```

**Important Notes:**
- Replace `username` and `password` with your MongoDB Atlas credentials
- Replace `cluster0.xxxxx` with your actual cluster address
- Replace `your-super-secret-jwt-key-here` with a long random string
- Replace `yourdomain.com` with your actual domain
- The PORT might be assigned by Hostinger automatically - check your hosting panel

## Step 5: Install Dependencies on Hostinger

### Option A: Via SSH (if available)

```bash
cd /path/to/your/project
npm install --production
```

### Option B: Via File Manager + Terminal in Hostinger Panel

1. Use the Terminal/SSH feature in Hostinger control panel
2. Navigate to your project directory
3. Run `npm install --production`

## Step 6: Set up Node.js App in Hostinger Panel

1. Log into Hostinger control panel
2. Go to **Node.js** section
3. Create a new Node.js application:
   - **Node.js Version**: Select latest LTS version (18.x or 20.x)
   - **Application Root**: `/path/to/your/project`
   - **Application Startup File**: `server/index.js`
   - **Application URL**: Your domain or subdomain
   - **Port**: Usually auto-assigned, check your .env file
   - **Environment Variables**: Add all variables from your .env file here

4. **Start the application**

## Step 7: Create Uploads Directory

Make sure the `server/uploads` directory exists and has write permissions:

```bash
mkdir -p server/uploads
chmod 755 server/uploads
```

## Step 8: Initial Setup

After deployment, you'll need to:

1. **Create an admin account** (via SSH or terminal):
   ```bash
   node server/scripts/createAdmin.js "Admin Name" "admin@email.com" "password123"
   ```

2. **Seed books** (optional):
   ```bash
   node server/scripts/seedBooks.js
   ```

## Step 9: Verify Deployment

1. Visit your domain: `https://yourdomain.com`
2. Test user registration and login
3. Test admin panel access
4. Verify file uploads work

## Troubleshooting

### Images not loading
- Check that `/uploads` folder exists and has correct permissions (755)
- Verify the API URL in your environment variables
- Check browser console for CORS or 404 errors

### Database connection issues
- Verify MongoDB Atlas IP whitelist includes Hostinger's IP range
- Check connection string format in .env
- Ensure database user has correct permissions

### Port issues
- Hostinger usually assigns a port automatically
- Check your hosting panel for the assigned port
- Update PORT in .env file accordingly

### Build files not found
- Ensure `client/build` folder is uploaded
- Verify the path in `server/index.js` is correct: `path.join(__dirname, '../client/build')`

## Important Notes

1. **File Uploads**: The `server/uploads` folder must exist and be writable
2. **Environment Variables**: Set these in Hostinger's Node.js panel, not just in .env file
3. **HTTPS**: Hostinger usually provides SSL certificates - ensure HTTPS is enabled
4. **Domain Configuration**: Make sure your domain points to your Hostinger hosting

## Support

If you encounter issues:
1. Check Hostinger's Node.js documentation
2. Review server logs in Hostinger control panel
3. Check browser console for frontend errors
4. Verify all environment variables are set correctly

