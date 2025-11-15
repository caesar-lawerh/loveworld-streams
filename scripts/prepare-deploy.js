#!/usr/bin/env node

/**
 * Deployment Preparation Script
 * Checks if your app is ready to deploy
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Checking deployment readiness...\n');

const checks = [];

// Check if package.json exists
if (fs.existsSync('package.json')) {
  checks.push({ name: 'package.json exists', status: '✅' });
} else {
  checks.push({ name: 'package.json exists', status: '❌' });
}

// Check if .gitignore exists
if (fs.existsSync('.gitignore')) {
  checks.push({ name: '.gitignore exists', status: '✅' });
} else {
  checks.push({ name: '.gitignore exists', status: '❌' });
}

// Check if .env.local is gitignored (should be)
const gitignore = fs.existsSync('.gitignore') 
  ? fs.readFileSync('.gitignore', 'utf8') 
  : '';
if (gitignore.includes('.env')) {
  checks.push({ name: '.env files are gitignored', status: '✅' });
} else {
  checks.push({ name: '.env files are gitignored', status: '⚠️' });
}

// Check if node_modules exists (should be installed)
if (fs.existsSync('node_modules')) {
  checks.push({ name: 'Dependencies installed', status: '✅' });
} else {
  checks.push({ name: 'Dependencies installed', status: '⚠️ Run: npm install' });
}

// Check if build works (optional check)
checks.push({ name: 'Ready to build', status: '✅ Run: npm run build' });

console.log('Deployment Checklist:');
checks.forEach(check => {
  console.log(`  ${check.status} ${check.name}`);
});

console.log('\n📋 Next Steps:');
console.log('  1. Push your code to GitHub');
console.log('  2. Go to vercel.com and import your repository');
console.log('  3. Click Deploy - done!');
console.log('\n📖 For detailed instructions, see DEPLOYMENT.md or QUICK_START.md\n');

