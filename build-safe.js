const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Clean build directory first
const buildDir = path.join(__dirname, 'build-output');
if (fs.existsSync(buildDir)) {
  try {
    fs.rmSync(buildDir, { recursive: true, force: true });
  } catch (error) {
    console.log('Warning: Could not remove build directory:', error.message);
  }
}

// Set environment variables to avoid EPERM errors
process.env.NODE_ENV = 'production';
process.env.NEXT_TELEMETRY_DISABLED = '1';

try {
  console.log('Starting build process...');
  
  // Run next build with additional flags
  execSync('next build', {
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_ENV: 'production',
      NEXT_TELEMETRY_DISABLED: '1',
      // Try to disable trace file creation
      NEXT_BUILD_WORKERS: '0'
    }
  });
  
  console.log('Build completed successfully!');
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}
