// Import PrismaClient dynamically to avoid TypeScript errors
import * as Prisma from '@prisma/client';

// Get the PrismaClient constructor
const { PrismaClient } = Prisma as { PrismaClient: any };

// Define type for global prisma instance
type PrismaClientType = InstanceType<typeof PrismaClient>;

// Prevent multiple instances of Prisma Client in development
declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClientType | undefined;
}

// Use existing prisma instance if available in global scope or create a new one
export const prisma = globalThis.prisma || new PrismaClient();

// Assign prisma to global scope to prevent multiple instances in development
if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma;
