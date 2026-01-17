const http = require('http');
const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

// Initialize Prisma client
const prisma = new PrismaClient();

// Define verification checks
const checks = [
  {
    name: 'Database Connection',
    check: async () => {
      try {
        // Try to query the database
        await prisma.$queryRaw`SELECT 1`;
        return { success: true, message: 'Database connection successful' };
      } catch (error) {
        return { success: false, message: `Database connection failed: ${error.message}` };
      }
    }
  },
  {
    name: 'API Routes',
    check: async () => {
      try {
        // Check if the API routes directory exists
        const apiRoutesPath = path.join(__dirname, 'src', 'app', 'api');
        const exists = fs.existsSync(apiRoutesPath);
        if (!exists) {
          return { success: false, message: 'API routes directory not found' };
        }
        
        // Count the number of API route files
        const files = fs.readdirSync(apiRoutesPath, { recursive: true });
        const routeFiles = files.filter(file => file.includes('route.ts') || file.includes('route.js'));
        
        return { 
          success: true, 
          message: `API routes directory exists with ${routeFiles.length} route files` 
        };
      } catch (error) {
        return { success: false, message: `API routes check failed: ${error.message}` };
      }
    }
  },
  {
    name: 'Environment Variables',
    check: async () => {
      try {
        // Check if required environment variables are set
        const requiredVars = [
          'DATABASE_URL',
          'NEXTAUTH_SECRET',
          'NEXTAUTH_URL',
          'STRIPE_SECRET_KEY',
          'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY'
        ];
        
        const missingVars = requiredVars.filter(varName => !process.env[varName]);
        
        if (missingVars.length > 0) {
          return { 
            success: false, 
            message: `Missing environment variables: ${missingVars.join(', ')}` 
          };
        }
        
        return { success: true, message: 'All required environment variables are set' };
      } catch (error) {
        return { success: false, message: `Environment variables check failed: ${error.message}` };
      }
    }
  },
  {
    name: 'Development Server',
    check: async () => {
      return new Promise((resolve) => {
        // Try to connect to the development server
        const req = http.get('http://localhost:3001', (res) => {
          if (res.statusCode === 200) {
            resolve({ success: true, message: 'Development server is running on port 3001' });
          } else {
            resolve({ 
              success: false, 
              message: `Development server returned status code ${res.statusCode}` 
            });
          }
        });
        
        req.on('error', (error) => {
          resolve({ 
            success: false, 
            message: `Failed to connect to development server: ${error.message}` 
          });
        });
        
        // Set a timeout for the request
        req.setTimeout(5000, () => {
          req.abort();
          resolve({ 
            success: false, 
            message: 'Connection to development server timed out' 
          });
        });
      });
    }
  },
  {
    name: 'Required Dependencies',
    check: async () => {
      try {
        // Check if package.json exists
        const packageJsonPath = path.join(__dirname, 'package.json');
        if (!fs.existsSync(packageJsonPath)) {
          return { success: false, message: 'package.json not found' };
        }
        
        // Read package.json
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        
        // Check if required dependencies are installed
        const requiredDeps = [
          'next',
          'react',
          'react-dom',
          '@prisma/client',
          'next-auth',
          'stripe',
          '@stripe/stripe-js'
        ];
        
        const missingDeps = requiredDeps.filter(dep => !packageJson.dependencies[dep]);
        
        if (missingDeps.length > 0) {
          return { 
            success: false, 
            message: `Missing dependencies: ${missingDeps.join(', ')}` 
          };
        }
        
        return { success: true, message: 'All required dependencies are installed' };
      } catch (error) {
        return { success: false, message: `Dependencies check failed: ${error.message}` };
      }
    }
  }
];

// Run all checks
async function runChecks() {
  console.log('Running verification checks...\n');
  
  let allPassed = true;
  
  for (const check of checks) {
    process.stdout.write(`Checking ${check.name}... `);
    
    try {
      const result = await check.check();
      
      if (result.success) {
        console.log('✅ PASSED');
        console.log(`   ${result.message}`);
      } else {
        console.log('❌ FAILED');
        console.log(`   ${result.message}`);
        allPassed = false;
      }
    } catch (error) {
      console.log('❌ ERROR');
      console.log(`   ${error.message}`);
      allPassed = false;
    }
    
    console.log('');
  }
  
  console.log(allPassed 
    ? '✅ All checks passed! The application is ready to run.' 
    : '❌ Some checks failed. Please fix the issues before proceeding.');
  
  // Close the Prisma client
  await prisma.$disconnect();
}

// Run the checks
runChecks().catch(console.error);
