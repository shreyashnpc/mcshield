# Why Do We Need the Authenticated Client?

## The Problem: Row Level Security (RLS)

Supabase uses **Row Level Security (RLS)** to protect your data. This means:

- Each user can only see/modify their own data
- The database checks: `auth.uid() = user_id` before allowing any operation

## What Happens Without Authenticated Client?

When you use the default `supabase` client:

```typescript
// ❌ This doesn't work with RLS
const { data } = await supabase
  .from('proxies')
  .insert({ user_id: user.id, name: 'test' })
```

**Problem**: The database doesn't know WHO is making the request!
- `auth.uid()` returns `NULL` (no user context)
- RLS policy checks: `NULL = user_id` → **FAILS** ❌
- Error: "new row violates row-level security policy"

## The Solution: Authenticated Client

Create a Supabase client WITH the user's JWT token:

```typescript
// ✅ This works with RLS
const authenticatedSupabase = createAuthenticatedClient(userToken)
const { data } = await authenticatedSupabase
  .from('proxies')
  .insert({ user_id: user.id, name: 'test' })
```

**How it works**:
- The token is sent in the `Authorization` header
- Supabase extracts the user ID from the token
- `auth.uid()` returns the actual user ID
- RLS policy checks: `user.id = user_id` → **PASSES** ✅

## Simple Analogy

Think of it like a hotel:
- **Without token**: You're a stranger, security won't let you in ❌
- **With token**: You show your room key (JWT token), security knows you're a guest ✅

## When to Use It

**Always use authenticated client for**:
- ✅ INSERT (creating records)
- ✅ SELECT (reading records)
- ✅ UPDATE (modifying records)
- ✅ DELETE (removing records)

**You DON'T need it for**:
- ❌ Just validating the user exists (`supabase.auth.getUser()`)
- ❌ Public data that anyone can access

## Code Pattern

```typescript
// 1. Get user and token
const { user, token } = await validateUser(request)

// 2. Create authenticated client
const authenticatedSupabase = createAuthenticatedClient(token)

// 3. Use it for all database operations
const { data, error } = await authenticatedSupabase
  .from('proxies')
  .select('*')
  .eq('user_id', user.id)
```

That's it! 🎉

