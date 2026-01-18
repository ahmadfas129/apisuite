import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { z } from 'zod';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { 
  getApiUsageStats, 
  getUserUsageStats, 
  getPlatformUsageStats 
} from '@/lib/analytics';
import { prisma } from '@/lib/prisma';

// Mark this route as dynamic since it depends on session and headers
export const dynamic = 'force-dynamic';

// Schema for analytics request
const analyticsRequestSchema = z.object({
  type: z.enum(['api', 'user', 'platform']),
  id: z.string().optional(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
});

// GET /api/analytics - Get analytics data
export async function GET(req: NextRequest) {
  try {
    // Get the current session
    const session = await getServerSession(authOptions);
    
    // Check if the user is authenticated
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Get query parameters
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');
    const id = searchParams.get('id');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    
    // Validate parameters
    const result = analyticsRequestSchema.safeParse({
      type,
      id,
      startDate,
      endDate,
    });
    
    if (!result.success) {
      return NextResponse.json({ error: result.error.format() }, { status: 400 });
    }
    
    const { type: analyticsType } = result.data;
    const start = new Date(startDate!);
    const end = new Date(endDate!);
    
    // Check permissions based on analytics type
    if (analyticsType === 'api') {
      // For API analytics, check if the user is the API provider or an admin
      if (!id) {
        return NextResponse.json({ error: 'API ID is required' }, { status: 400 });
      }
      
      const api = await prisma.api.findUnique({
        where: { id },
        select: { providerId: true },
      });
      
      if (!api) {
        return NextResponse.json({ error: 'API not found' }, { status: 404 });
      }
      
      if (api.providerId !== session.user.id && session.user.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
      }
      
      // Get API usage statistics
      const stats = await getApiUsageStats(id, start, end);
      return NextResponse.json(stats);
    } else if (analyticsType === 'user') {
      // For user analytics, check if the user is requesting their own data or is an admin
      const userId = id || session.user.id;
      
      if (userId !== session.user.id && session.user.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
      }
      
      // Get user usage statistics
      const stats = await getUserUsageStats(userId, start, end);
      return NextResponse.json(stats);
    } else if (analyticsType === 'platform') {
      // For platform analytics, check if the user is an admin
      if (session.user.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
      }
      
      // Get platform usage statistics
      const stats = await getPlatformUsageStats(start, end);
      return NextResponse.json(stats);
    }
    
    return NextResponse.json({ error: 'Invalid analytics type' }, { status: 400 });
  } catch (error) {
    console.error('Error getting analytics:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
