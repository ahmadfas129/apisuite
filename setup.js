const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Check if .env file exists, if not create it from .env.example
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, '.env.example');

if (!fs.existsSync(envPath) && fs.existsSync(envExamplePath)) {
  console.log('Creating .env file from .env.example...');
  fs.copyFileSync(envExamplePath, envPath);
  console.log('.env file created successfully!');
}

// Run Prisma generate
console.log('Generating Prisma client...');
try {
  execSync('npx prisma generate', { stdio: 'inherit' });
  console.log('Prisma client generated successfully!');
} catch (error) {
  console.error('Error generating Prisma client:', error.message);
  process.exit(1);
}

// Check if database needs to be initialized
console.log('Setting up database...');
try {
  // Push the schema to the database
  console.log('Pushing database schema...');
  execSync('npx prisma db push --accept-data-loss', { stdio: 'inherit' });
  console.log('Database schema pushed successfully!');
  
  // Generate Prisma client
  console.log('Generating Prisma client...');
  execSync('npx prisma generate', { stdio: 'inherit' });
  console.log('Prisma client generated successfully!');
} catch (error) {
  console.error('Error setting up database:', error.message);
  console.log('Please make sure your database is running and the connection string is correct in .env');
  console.log('You may need to create a PostgreSQL database first.');
  console.log('\nIf you don\'t have PostgreSQL installed, you can use SQLite instead:');
  console.log('1. Edit .env file and change DATABASE_URL to: "file:./dev.db"');
  console.log('2. Run setup again: npm run setup');
  process.exit(1);
}

// Seed the database
console.log('Seeding the database...');
try {
  execSync('npx ts-node prisma/seed.ts', { stdio: 'inherit' });
  console.log('Database seeded successfully!');
} catch (error) {
  console.error('Error seeding database:', error.message);
  process.exit(1);
}

console.log('\n✅ Setup completed successfully!');
console.log('\nYou can now run the application with:');
console.log('  npm run dev');
console.log('\nDefault users:');
console.log('  Admin: admin@apisuite.org / Admin@12345');
console.log('  Provider: provider@weathertech.com / Provider@12345');
console.log('  Consumer: consumer@example.com / Consumer@12345');
