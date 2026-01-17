import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { z } from 'zod';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { createApiKey, deactivateApiKey, regenerateApiKey } from '@/lib/api-keys';

// Schema for creating a new API key
const createApiKeySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  apiId: z.string().uuid('Invalid API ID'),
  expiresAt: z.string().datetime().optional(),
});

// Schema for updating an API key
const updateApiKeySchema = z.object({
  id: z.string().uuid('Invalid API key ID'),
  name: z.string().min(1, 'Name is required').optional(),
  isActive: z.boolean().optional(),
});

// GET /api/keys - Get all API keys for the current user
export async function GET(req: NextRequest) {
  try {
    // Get the current session
    const session = await getServerSession(authOptions);
    
    // Check if the user is authenticated
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Get the API ID from the query parameters
    const { searchParams } = new URL(req.url);
    const apiId = searchParams.get('apiId');
    
    // Build the query
    const query: any = {
      where: {
        userId: session.user.id,
      },
      include: {
        api: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    };
    
    // Add API ID filter if provided
    if (apiId) {
      query.where.apiId = apiId;
    }
    
    // Get the API keys
    const apiKeys = await prisma.apiKey.findMany(query);
    
    // Return the API keys (without the hashed key)
    return NextResponse.json(apiKeys.map((key: any) => ({
      ...key,
      key: undefined, // Don't expose the hashed key
    })));
  } catch (error) {
    console.error('Error getting API keys:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/keys - Create a new API key
export async function POST(req: NextRequest) {
  try {
    // Get the current session
    const session = await getServerSession(authOptions);
    
    // Check if the user is authenticated
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Parse the request body
    const body = await req.json();
    
    // Validate the request body
    const result = createApiKeySchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: result.error.format() }, { status: 400 });
    }
    
    const { name, apiId, expiresAt } = result.data;
    
    // Check if the user has access to the API
    const subscription = await prisma.apiSubscription.findFirst({
      where: {
        userId: session.user.id,
        apiId,
        status: 'ACTIVE',
      },
    });
    
    if (!subscription) {
      return NextResponse.json({ error: 'You do not have an active subscription to this API' }, { status: 403 });
    }
    
    // Create the API key
    const apiKey = await createApiKey(
      session.user.id,
      apiId,
      name,
      expiresAt ? new Date(expiresAt) : undefined
    );
    
    // Return the API key
    return NextResponse.json(apiKey);
  } catch (error) {
    console.error('Error creating API key:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/keys - Update an API key
export async function PATCH(req: NextRequest) {
  try {
    // Get the current session
    const session = await getServerSession(authOptions);
    
    // Check if the user is authenticated
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Parse the request body
    const body = await req.json();
    
    // Validate the request body
    const result = updateApiKeySchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: result.error.format() }, { status: 400 });
    }
    
    const { id, name, isActive } = result.data;
    
    // Check if the API key belongs to the user
    const apiKey = await prisma.apiKey.findUnique({
      where: { id },
      include: { api: true },
    });
    
    if (!apiKey) {
      return NextResponse.json({ error: 'API key not found' }, { status: 404 });
    }
    
    if (apiKey.userId !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }
    
    // Update the API key
    const updatedApiKey = await prisma.apiKey.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(isActive !== undefined && { isActive }),
      },
      include: {
        api: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });
    
    // Return the updated API key
    return NextResponse.json({
      ...updatedApiKey,
      key: undefined, // Don't expose the hashed key
    });
  } catch (error) {
    console.error('Error updating API key:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE /api/keys?id={id} - Delete an API key
export async function DELETE(req: NextRequest) {
  try {
    // Get the current session
    const session = await getServerSession(authOptions);
    
    // Check if the user is authenticated
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Get the API key ID from the query parameters
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'API key ID is required' }, { status: 400 });
    }
    
    // Check if the API key belongs to the user
    const apiKey = await prisma.apiKey.findUnique({
      where: { id },
    });
    
    if (!apiKey) {
      return NextResponse.json({ error: 'API key not found' }, { status: 404 });
    }
    
    if (apiKey.userId !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }
    
    // Delete the API key
    await prisma.apiKey.delete({
      where: { id },
    });
    
    // Return success
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting API key:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
