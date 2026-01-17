const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function updateAdmin() {
  try {
    // Hash the new password
    const hashedPassword = await bcrypt.hash('@Abc123456', 10);
    
    // Delete any existing admin user with the old email
    await prisma.user.deleteMany({
      where: {
        email: 'admin@apisuite.org',
        role: 'ADMIN'
      }
    });
    
    // Create the new admin user
    const admin = await prisma.user.upsert({
      where: { email: 'admin@apisuite.com' },
      update: {
        password: hashedPassword
      },
      create: {
        name: 'Admin User',
        email: 'admin@apisuite.com',
        password: hashedPassword,
        role: 'ADMIN',
        emailVerified: new Date()
      }
    });
    
    console.log('Admin user updated successfully:', admin.email);
  } catch (error) {
    console.error('Error updating admin user:', error);
  } finally {
    await prisma.$disconnect();
  }
}

updateAdmin();
