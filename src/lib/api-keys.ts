import { randomBytes, createHmac } from 'crypto';
import { prisma } from './prisma';

/**
 * Generate a new API key with a specified prefix
 * @param prefix The prefix to use for the API key (e.g., 'pk_live_', 'pk_test_')
 * @returns A new API key
 */
export function generateApiKey(prefix: string = 'pk_'): string {
  const randomString = randomBytes(16).toString('hex');
  return `${prefix}${randomString}`;
}

/**
 * Create a new API key for a user and API
 * @param userId The ID of the user
 * @param apiId The ID of the API
 * @param name A friendly name for the API key
 * @param expiresAt Optional expiration date
 * @returns The created API key
 */
export async function createApiKey(
  userId: string,
  apiId: string,
  name: string,
  expiresAt?: Date
) {
  const key = generateApiKey();
  
  // Hash the key for storage
  const hashedKey = hashApiKey(key);
  
  const apiKey = await prisma.apiKey.create({
    data: {
      name,
      key: hashedKey,
      userId,
      apiId,
      expiresAt,
      isActive: true,
    },
  });
  
  // Return the original key (not the hash) so it can be shown to the user
  return {
    ...apiKey,
    key, // Original key to be displayed once to the user
  };
}

/**
 * Hash an API key for secure storage
 * @param key The API key to hash
 * @returns The hashed API key
 */
export function hashApiKey(key: string): string {
  return createHmac('sha256', process.env.API_KEY_SECRET || 'apisuite-secret')
    .update(key)
    .digest('hex');
}

/**
 * Validate an API key
 * @param key The API key to validate
 * @returns The API key record if valid, null otherwise
 */
export async function validateApiKey(key: string) {
  const hashedKey = hashApiKey(key);
  
  const apiKey = await prisma.apiKey.findFirst({
    where: {
      key: hashedKey,
      isActive: true,
      OR: [
        { expiresAt: null },
        { expiresAt: { gt: new Date() } },
      ],
    },
    include: {
      api: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
  
  return apiKey;
}

/**
 * Deactivate an API key
 * @param id The ID of the API key to deactivate
 * @returns The updated API key
 */
export async function deactivateApiKey(id: string) {
  return prisma.apiKey.update({
    where: { id },
    data: { isActive: false },
  });
}

/**
 * Regenerate an API key
 * @param id The ID of the API key to regenerate
 * @returns The updated API key with the new key
 */
export async function regenerateApiKey(id: string) {
  const key = generateApiKey();
  const hashedKey = hashApiKey(key);
  
  const apiKey = await prisma.apiKey.update({
    where: { id },
    data: { key: hashedKey },
  });
  
  return {
    ...apiKey,
    key, // Original key to be displayed once to the user
  };
}
