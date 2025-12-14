# Hostinger Deployment Checklist

## Pre-Deployment

- [ ] Build React app: `cd client && npm run build`
- [ ] Set up MongoDB Atlas account
- [ ] Get MongoDB connection string
- [ ] Prepare environment variables (see `env.template`)
- [ ] Test locally with production build

## Upload Files to Hostinger

- [ ] Upload entire project folder to Hostinger
- [ ] Ensure `server/uploads/` folder exists (create if needed)
- [ ] Set correct permissions on `server/uploads/` (755 or 777)
- [ ] Upload `client/build/` folder

## Configure on Hostinger

- [ ] Create Node.js application in Hostinger panel
- [ ] Set Node.js version (18.x or 20.x)
- [ ] Set application root path
- [ ] Set startup file: `server/index.js`
- [ ] Add all environment variables from `env.template`
- [ ] Note the assigned PORT (if different from 3000)

## Environment Variables to Set

```env
NODE_ENV=production
PORT=3000 (or assigned port)
MONGODB_URI=your-mongodb-atlas-connection-string
JWT_SECRET=your-random-secret-key
REACT_APP_API_URL=https://yourdomain.com/api
```

## Initial Setup Commands

Run these via SSH/Terminal after deployment:

- [ ] `npm install --production`
- [ ] Create admin account: `node server/scripts/createAdmin.js "Admin Name" "email@example.com" "password"`
- [ ] (Optional) Seed books: `node server/scripts/seedBooks.js`

## Post-Deployment Testing

- [ ] Visit website homepage
- [ ] Test user registration
- [ ] Test user login
- [ ] Test admin login
- [ ] Test admin panel access
- [ ] Test adding a book with cover image
- [ ] Test viewing books
- [ ] Test downloading PDFs (if account is active)
- [ ] Verify images load correctly
- [ ] Check browser console for errors
- [ ] Check server logs for errors

## Important Notes

1. **MongoDB Atlas**: Make sure to whitelist Hostinger's IP addresses in MongoDB Atlas Network Access
2. **File Permissions**: `server/uploads/` must be writable (755 or 777)
3. **HTTPS**: Ensure SSL certificate is enabled for your domain
4. **API URL**: Update `REACT_APP_API_URL` to your actual domain
5. **Port**: Check what port Hostinger assigns and update PORT in env vars if needed

## Troubleshooting

- **Can't connect to database**: Check MongoDB Atlas IP whitelist
- **Images not loading**: Check uploads folder permissions and API URL
- **404 errors**: Verify React build folder is uploaded correctly
- **Port errors**: Check assigned port in Hostinger panel and update .env

