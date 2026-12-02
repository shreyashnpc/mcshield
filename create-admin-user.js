#!/usr/bin/env node

/**
 * Create Admin User Script
 * 
 * This script helps you create an admin user in Supabase
 * Run with: node create-admin-user.js
 */

const { createClient } = require('@supabase/supabase-js')

// Configuration - Update these with your Supabase credentials
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://your-project-id.supabase.co'
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'your-service-role-key'

if (!SUPABASE_URL || SUPABASE_URL.includes('your-project-id')) {
  console.error('❌ Please set NEXT_PUBLIC_SUPABASE_URL in your .env.local file')
  process.exit(1)
}

if (!SUPABASE_SERVICE_ROLE_KEY || SUPABASE_SERVICE_ROLE_KEY.includes('your-service-role-key')) {
  console.error('❌ Please set SUPABASE_SERVICE_ROLE_KEY in your .env.local file')
  console.log('💡 You can find this key in your Supabase dashboard > Settings > API > service_role secret')
  process.exit(1)
}

// Create Supabase client with service role key (for admin operations)
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

async function createAdminUser() {
  console.log('🚀 Creating Admin User...\n')

  // Get admin details from user input
  const readline = require('readline')
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  })

  const question = (query) => new Promise((resolve) => rl.question(query, resolve))

  try {
    const email = await question('📧 Enter admin email: ')
    const password = await question('🔒 Enter admin password (min 6 chars): ')
    const name = await question('👤 Enter admin name: ')

    if (!email || !password || !name) {
      console.error('❌ All fields are required')
      process.exit(1)
    }

    if (password.length < 6) {
      console.error('❌ Password must be at least 6 characters')
      process.exit(1)
    }

    console.log('\n⏳ Creating admin user...')

    // Create user with admin role
    const { data: user, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: {
        name,
        role: 'admin'
      },
      email_confirm: true // Auto-confirm email for admin users
    })

    if (error) {
      console.error('❌ Error creating admin user:', error.message)
      process.exit(1)
    }

    console.log(' Admin user created successfully!')
    console.log(' User Details:')
    console.log(`   Email: ${user.user.email}`)
    console.log(`   Name: ${user.user.user_metadata.name}`)
    console.log(`   Role: ${user.user.user_metadata.role}`)
    console.log(`   ID: ${user.user.id}`)
    console.log('\n You can now login with these credentials at /login')
    console.log('Then navigate to /admin to access the admin panel')

  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    rl.close()
  }
}

// Run the script
createAdminUser()

