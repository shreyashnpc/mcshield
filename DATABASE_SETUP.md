# Database Setup for Proxies

This guide will help you set up the database table to store user proxies.

## Step 1: Run the SQL Migration

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project
3. Go to **SQL Editor** in the left sidebar
4. Click **New Query**
5. Copy and paste the contents of `supabase-migrations/create_proxies_table.sql`
6. Click **Run** (or press Cmd/Ctrl + Enter)

## Step 2: Verify Table Creation

After running the migration, verify the table was created:

1. Go to **Table Editor** in the left sidebar
2. You should see a `proxies` table
3. Check that it has the following columns:
   - `id` (UUID, primary key)
   - `user_id` (UUID, foreign key to auth.users)
   - `name` (text)
   - `listenport` (integer)
   - `ip` (text)
   - `port` (integer)
   - `proxyprotocol` (boolean)
   - `status` (text)
   - `created_at` (timestamp)
   - `updated_at` (timestamp)

## Step 3: Verify Row Level Security (RLS)

1. Go to **Authentication** → **Policies** in the left sidebar
2. Find the `proxies` table
3. You should see 4 policies:
   - Users can view their own proxies
   - Users can insert their own proxies
   - Users can update their own proxies
   - Users can delete their own proxies

## What This Does

- **Stores proxies in database**: All proxies created by users are now saved in Supabase
- **User isolation**: Each user can only see and manage their own proxies
- **Automatic timestamps**: `created_at` and `updated_at` are automatically managed
- **Unique names**: Each user can only have one proxy with a given name

## Testing

After setup, try creating a proxy through the UI. It should:
1. Save to the database
2. Appear immediately in the "My Proxies" page
3. Appear on the dashboard overview

## Troubleshooting

### No Rows Appearing in Supabase Dashboard

**Important**: Due to Row Level Security (RLS), you won't see rows in the Supabase dashboard unless you're authenticated. This is normal and expected behavior.

To verify the table is working:
1. Create a proxy through your application UI (while logged in)
2. Use the test endpoint: `GET /api/proxies/test` (requires authentication)
3. Check the application logs for any database errors

### If you get errors about the table not existing:
- Make sure you ran the SQL migration completely
- Check the SQL Editor for any error messages
- Verify you're connected to the correct Supabase project
- Try running the migration again (it's idempotent - safe to run multiple times)

### If you get permission errors:
- Check that RLS policies are enabled on the `proxies` table
- Verify the policies allow the authenticated user to access their own data
- Make sure you're using the correct Supabase keys (anon key for client-side, service role key for admin operations)

### If rows aren't being inserted:
1. Check browser console for errors
2. Verify your authentication token is valid
3. Test the API endpoint: `POST /api/proxies` with proper authentication
4. Check that `user_id` matches an existing user in `auth.users` table

