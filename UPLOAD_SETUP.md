# Upload Feature Setup

This guide explains how to set up the file upload feature that integrates Supabase Storage with your Laravel API.

## Features

✅ Direct file upload to Supabase Storage
✅ Automatic metadata submission to Laravel API
✅ Loading states with progress indicator
✅ Error handling and validation
✅ Success feedback and auto-redirect
✅ Tag parsing (comma-separated)
✅ Auto-fill title from filename

## Prerequisites

1. Supabase project with authentication enabled
2. Laravel API running and accessible
3. User must be logged in (Supabase session required)

## Setup Instructions

### 1. Configure Environment Variables

Create a `.env.local` file in the frontend root:

```bash
# Copy from .env.example
cp .env.example .env.local
```

Update the values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://jrpfgxqbdsicfgdafwyp.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-actual-anon-key
NEXT_PUBLIC_API_URL=https://your-app.onrender.com/api
```

### 2. Create Supabase Storage Bucket

1. Go to your Supabase Dashboard
2. Navigate to **Storage** in the left sidebar
3. Click **New Bucket**
4. Configure the bucket:
   - **Name**: `archive-files`
   - **Public bucket**: ✅ Yes (checked)
   - **File size limit**: Set as needed (default 50MB)
   - **Allowed MIME types**: Leave empty for all types, or specify (e.g., `image/*,application/pdf`)

5. Click **Create Bucket**

### 3. Set Storage Policies (Optional but Recommended)

For better security, configure Row Level Security (RLS) policies:

#### Allow Authenticated Users to Upload

```sql
-- Policy: Allow authenticated users to upload files
CREATE POLICY "Authenticated users can upload files"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'archive-files' AND
  (storage.foldername(name))[1] = 'public'
);
```

#### Allow Public Read Access

```sql
-- Policy: Anyone can view files
CREATE POLICY "Public can view files"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'archive-files');
```

#### Allow Users to Delete Their Own Files (Optional)

```sql
-- Policy: Users can delete their own files
CREATE POLICY "Users can delete own files"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'archive-files' AND
  owner = auth.uid()
);
```

### 4. Test the Upload Flow

1. Start the Next.js dev server:
   ```bash
   npm run dev
   ```

2. Make sure your user is logged in (Supabase session exists)

3. Navigate to `/upload`

4. Select a file and fill out the form

5. Click "Upload to Archive"

## Usage

### Upload Page Route

```
http://localhost:3000/upload
```

### Form Fields

| Field | Required | Max Length | Description |
|-------|----------|------------|-------------|
| File | Yes | - | Any file type |
| Title | Yes | 255 | Auto-filled from filename |
| Description | No | 5000 | Detailed description |
| Category | No | 100 | e.g., documents, photos |
| Tags | No | 50 per tag | Comma-separated list |

### Upload Flow

1. **Authentication Check**: Verifies Supabase session exists
2. **File Upload**: Uploads file to `archive-files/public/` in Supabase Storage
3. **Get Public URL**: Retrieves the permanent public URL
4. **API Submission**: POSTs metadata + file URL to Laravel API `/items` endpoint
5. **Success**: Shows confirmation and redirects to home

## Error Handling

The upload page handles these error scenarios:

- ❌ No file selected
- ❌ Missing title
- ❌ Not logged in
- ❌ Supabase upload failure
- ❌ API submission failure
- ❌ Network errors

All errors display user-friendly messages in a red alert box.

## File Naming Convention

Files are automatically renamed to prevent collisions:

```
{timestamp}-{random-id}.{original-extension}
```

Example: `1642512345678-abc123.pdf`

## Integration with Laravel API

The upload page POSTs to your Laravel API:

**Endpoint**: `POST /api/items`

**Headers**:
```json
{
  "Authorization": "Bearer {supabase-jwt-token}",
  "Content-Type": "application/json"
}
```

**Body**:
```json
{
  "title": "Historic Document",
  "description": "An important document from 1945",
  "file_url": "https://jrpfgxqbdsicfgdafwyp.supabase.co/storage/v1/object/public/archive-files/public/1642512345678-abc123.pdf",
  "file_type": "application/pdf",
  "category": "documents",
  "tags": ["history", "ww2", "public-domain"]
}
```

## Protecting the Upload Page

To ensure only logged-in users can access `/upload`, add authentication middleware:

### Option 1: Client-Side Check (Recommended for MVP)

The upload page already checks for a session and shows an error if not logged in.

### Option 2: Middleware (Production)

Create a middleware to protect the route at the Next.js level (see Next.js middleware docs).

## Troubleshooting

### "Upload failed: new row violates row-level security policy"

**Solution**: Disable RLS on the `archive-files` bucket or configure the upload policy as shown in step 3.

### "API error: 401"

**Solution**: 
- Verify the Supabase session is valid
- Check that your Laravel API's `supabase.auth` middleware is working
- Ensure the JWT token is being passed correctly

### "API error: 422"

**Solution**: Check the validation errors. Common issues:
- File URL format invalid
- Title too long
- Tags array format incorrect

### File uploads but API submission fails

**Solution**: 
- Check browser console for detailed error
- Verify `NEXT_PUBLIC_API_URL` is correct
- Test the API endpoint directly with curl
- The file is uploaded to Supabase but metadata not saved (orphaned file)

## Storage Limits

Default Supabase free tier limits:
- **Storage**: 1 GB
- **File upload size**: 50 MB per file
- **Bandwidth**: 2 GB/month

For production, consider upgrading or implementing file size validation.

## Next Steps

- [ ] Add authentication protection (redirect to login if not authenticated)
- [ ] Add file type validation (whitelist/blacklist)
- [ ] Add file size limit validation before upload
- [ ] Implement drag-and-drop file upload
- [ ] Add image preview for uploaded images
- [ ] Show upload history/recent uploads
- [ ] Add bulk upload support

## Example Authentication Check

To protect the upload page, you can add this check at the top of the component:

```typescript
'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function UploadPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/login') // Redirect to login page
      } else {
        setIsAuthenticated(true)
      }
      setIsLoading(false)
    }
    checkAuth()
  }, [router])

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (!isAuthenticated) {
    return null
  }

  // ... rest of the component
}
```
