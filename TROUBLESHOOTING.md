# Quick Setup Guide

## Issue: Email Not Confirmed

When you sign up, Supabase sends a confirmation email by default. For development, you can disable this:

### Disable Email Confirmation (Development Only)

1. Go to your Supabase Dashboard: https://app.supabase.com
2. Select your project
3. Navigate to **Authentication** → **Providers** → **Email**
4. Scroll to **Confirm email**
5. **Uncheck** "Enable email confirmations"
6. Click **Save**

Now you can sign up and log in immediately without confirming your email.

### Alternative: Confirm Your Email

If you want to keep email confirmation enabled:
1. Check the email inbox you used to sign up
2. Look for an email from Supabase
3. Click the confirmation link
4. Then try logging in again

## Issue: Browse Page Not Loading Data

### Check Your API is Running

1. **Verify your Laravel API is deployed and running on Railway:**
   ```
   https://archive-api-production-d334.up.railway.app
   ```

2. **Test the API endpoint directly:**
   Open this URL in your browser:
   ```
   https://archive-api-production-d334.up.railway.app/api/items
   ```

   You should see JSON data (even if it's an empty array):
   ```json
   {
     "data": [],
     "meta": {...}
   }
   ```

3. **If you get a 404 error:**
   - Your Laravel API might not be deployed yet
   - Or the URL might be wrong
   - Check your Railway deployment logs

### Quick API Test

Run this in your browser console (F12 → Console tab) while on localhost:3000:

```javascript
fetch('https://archive-api-production-d334.up.railway.app/api/items')
  .then(r => r.json())
  .then(console.log)
  .catch(console.error)
```

This will show if CORS is working and if the API responds.

## Next Steps

1. **Disable email confirmation in Supabase** (5 minutes)
2. **Verify your Laravel API is deployed** on Railway
3. **Sign up with a new account** or confirm your existing email
4. **Log in** and try uploading a file
5. **Browse page** should now show your uploaded items

## Common Issues

### "CORS Error"
- Make sure you set `FRONTEND_URL_PRODUCTION` on Railway
- Redeploy your Laravel API after setting environment variables

### "404 Not Found"
- Your Laravel API isn't deployed or the URL is wrong
- Check Railway dashboard for deployment status

### "Authentication Error"
- Email confirmation is still enabled in Supabase
- Or you haven't confirmed your email yet

### "No items showing"
- This is normal if you haven't uploaded anything yet
- Try uploading a file first from `/upload`
