# Troubleshooting Guide

## Issue: Proxies Not Showing / Database Not Working

### Step 1: Test Database Connection

1. Open your browser's Developer Console (F12)
2. Go to the Network tab
3. Navigate to: `http://localhost:3000/api/proxies/test`
4. Check the response - it will tell you:
   - If authentication is working
   - If the table exists
   - If RLS policies are working
   - What errors are occurring

### Step 2: Check Server Logs

Look at your terminal where Next.js is running. You should see:
- Database errors with codes
- Authentication errors
- Any connection issues

### Step 3: Verify Database Setup

1. **Check if table exists:**
   - Go to Supabase Dashboard → Table Editor
   - Look for `proxies` table
   - If it doesn't exist, run the SQL migration again

2. **Check RLS Policies:**
   - Go to Supabase Dashboard → Authentication → Policies
   - Find the `proxies` table
   - Make sure all 4 policies exist:
     - Users can view their own proxies
     - Users can insert their own proxies
     - Users can update their own proxies
     - Users can delete their own proxies

3. **Check Environment Variables:**
   - Make sure `.env.local` has:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
     ```
   - Restart your Next.js dev server after changing env vars

### Step 4: Common Error Codes

- **42P01**: Table doesn't exist → Run SQL migration
- **42501**: Permission denied → Check RLS policies
- **23505**: Duplicate entry → Proxy name already exists
- **23503**: Foreign key violation → User doesn't exist in auth.users

### Step 5: Manual Test

Try creating a proxy directly in Supabase:

1. Go to Supabase Dashboard → Table Editor → proxies
2. Click "Insert row"
3. Fill in:
   - `user_id`: Your user ID (from auth.users table)
   - `name`: "test-proxy"
   - `listenport`: 25565
   - `ip`: "127.0.0.1"
   - `port`: 25565
   - `proxyprotocol`: false
   - `status`: "active"
4. Click Save
5. If this works, the issue is in the API. If it fails, the issue is in the database setup.

### Step 6: Check Browser Console

1. Open Developer Tools (F12)
2. Go to Console tab
3. Look for errors when:
   - Loading the proxies page
   - Creating a proxy
   - Refreshing the list

### Still Not Working?

Share:
1. The error message from `/api/proxies/test`
2. Any errors from the browser console
3. Any errors from the server terminal
4. Screenshot of the Supabase Table Editor showing the `proxies` table

