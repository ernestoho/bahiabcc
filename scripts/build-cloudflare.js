#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🏗️  Building for Cloudflare Pages...');

try {
  // Build the frontend with Vite
  console.log('📦 Building frontend...');
  execSync('vite build', { stdio: 'inherit' });

  // Copy static files to build output
  const buildDir = 'dist/public';
  
  console.log('📋 Copying configuration files...');
  
  // Copy _headers and _redirects to the build directory
  if (fs.existsSync('_headers')) {
    fs.copyFileSync('_headers', path.join(buildDir, '_headers'));
    console.log('✅ Copied _headers');
  }
  
  if (fs.existsSync('_redirects')) {
    fs.copyFileSync('_redirects', path.join(buildDir, '_redirects'));
    console.log('✅ Copied _redirects');
  }

  // Ensure functions directory exists in build
  const functionsDir = 'functions';
  const buildFunctionsDir = path.join(buildDir, '..', 'functions');
  
  if (fs.existsSync(functionsDir)) {
    if (!fs.existsSync(buildFunctionsDir)) {
      fs.mkdirSync(buildFunctionsDir, { recursive: true });
    }
    
    // Copy functions directory
    execSync(`cp -r ${functionsDir}/* ${buildFunctionsDir}/`, { stdio: 'inherit' });
    console.log('✅ Copied serverless functions');
  }

  console.log('🎉 Cloudflare build completed successfully!');
  console.log('');
  console.log('📁 Build output: dist/public');
  console.log('⚡ Functions: functions/');
  console.log('');
  console.log('To deploy to Cloudflare Pages:');
  console.log('1. Connect your GitHub repo to Cloudflare Pages');
  console.log('2. Set build command: npm run build:cloudflare');
  console.log('3. Set build output directory: dist/public');
  console.log('4. Set functions directory: functions');

} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}