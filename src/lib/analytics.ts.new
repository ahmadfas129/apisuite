import { prisma } from './prisma';

// Define types for analytics data
interface ApiUsageStats {
  totalRequests: number;
  requestsByStatus: Array<{ statusCode: number; count: number }>;
  requestsByEndpoint: Array<{ endpoint: string; count: number }>;
  avgResponseTime: number;
  dailyRequests: any[];
}

interface UserUsageStats {
  totalRequests: number;
  requestsByApi: Array<{
    apiId: string;
    apiName: string;
    apiSlug: string;
    count: number;
  }>;
  dailyRequests: any[];
}

interface PlatformUsageStats {
  totalRequests: number;
  requestsByApi: Array<{
    apiId: string;
    apiName: string;
    apiSlug: string;
    count: number;
  }>;
  requestsByStatus: Array<{ statusCode: number; count: number }>;
  dailyRequests: any[];
  avgResponseTime: number;
}

interface ApiModel {
  id: string;
  name: string;
  slug: string;
}

/**
 * Record API usage for analytics
 * @param apiId The ID of the API
 * @param userId The ID of the user
 * @param endpoint The endpoint that was called
 * @param statusCode The status code of the response
 * @param responseTime The response time in milliseconds
 */
export async function recordApiUsage(
  apiId: string,
  userId: string,
  endpoint: string,
  statusCode: number,
  responseTime: number
): Promise<void> {
  try {
    // Create a new usage analytic record
    await prisma.usageAnalytic.create({
      data: {
        apiId,
        userId,
        endpoint,
        statusCode,
        responseTime,
      },
    });
  } catch (error) {
    console.error('Error recording API usage:', error);
    // Don't throw the error, just log it
  }
}

/**
 * Get API usage statistics for a specific API
 * @param apiId The ID of the API
 * @param startDate The start date for the statistics
 * @param endDate The end date for the statistics
 * @returns The usage statistics
 */
export async function getApiUsageStats(
  apiId: string,
  startDate: Date,
  endDate: Date
): Promise<ApiUsageStats> {
  try {
    // Get total requests
    const totalRequests = await prisma.usageAnalytic.count({
      where: {
        apiId,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    // Get requests by status code
    const requestsByStatus = await prisma.usageAnalytic.groupBy({
      by: ['statusCode'],
      where: {
        apiId,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      _count: {
        id: true,
      },
    });

    // Get requests by endpoint
    const requestsByEndpoint = await prisma.usageAnalytic.groupBy({
      by: ['endpoint'],
      where: {
        apiId,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      _count: {
        id: true,
      },
    });

    // Get average response time
    const avgResponseTime = await prisma.usageAnalytic.aggregate({
      where: {
        apiId,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      _avg: {
        responseTime: true,
      },
    });

    // Get daily requests
    const dailyRequests = await prisma.$queryRaw`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as count
      FROM usage_analytic
      WHERE api_id = ${apiId}
        AND created_at >= ${startDate}
        AND created_at <= ${endDate}
      GROUP BY DATE(created_at)
      ORDER BY date
    `;

    return {
      totalRequests,
      requestsByStatus: requestsByStatus.map((item: any) => ({
        statusCode: item.statusCode,
        count: item._count.id,
      })),
      requestsByEndpoint: requestsByEndpoint.map((item: any) => ({
        endpoint: item.endpoint,
        count: item._count.id,
      })),
      avgResponseTime: avgResponseTime._avg.responseTime || 0,
      dailyRequests,
    };
  } catch (error) {
    console.error('Error getting API usage stats:', error);
    throw error;
  }
}

/**
 * Get user usage statistics
 * @param userId The ID of the user
 * @param startDate The start date for the statistics
 * @param endDate The end date for the statistics
 * @returns The usage statistics
 */
export async function getUserUsageStats(
  userId: string,
  startDate: Date,
  endDate: Date
): Promise<UserUsageStats> {
  try {
    // Get total requests
    const totalRequests = await prisma.usageAnalytic.count({
      where: {
        userId,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    // Get requests by API
    const requestsByApi = await prisma.usageAnalytic.groupBy({
      by: ['apiId'],
      where: {
        userId,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      _count: {
        id: true,
      },
    });

    // Get API details for the requests
    const apiIds = requestsByApi.map((item: any) => item.apiId);
    const apis = await prisma.api.findMany({
      where: {
        id: {
          in: apiIds,
        },
      },
      select: {
        id: true,
        name: true,
        slug: true,
      },
    });

    // Map API details to requests
    const requestsByApiWithDetails = requestsByApi.map((item: any) => {
      const api = apis.find((api: ApiModel) => api.id === item.apiId);
      return {
        apiId: item.apiId,
        apiName: api?.name || 'Unknown API',
        apiSlug: api?.slug || '',
        count: item._count.id,
      };
    });

    // Get daily requests
    const dailyRequests = await prisma.$queryRaw`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as count
      FROM usage_analytic
      WHERE user_id = ${userId}
        AND created_at >= ${startDate}
        AND created_at <= ${endDate}
      GROUP BY DATE(created_at)
      ORDER BY date
    `;

    return {
      totalRequests,
      requestsByApi: requestsByApiWithDetails,
      dailyRequests,
    };
  } catch (error) {
    console.error('Error getting user usage stats:', error);
    throw error;
  }
}

/**
 * Get platform-wide usage statistics
 * @param startDate The start date for the statistics
 * @param endDate The end date for the statistics
 * @returns The usage statistics
 */
export async function getPlatformUsageStats(
  startDate: Date,
  endDate: Date
): Promise<PlatformUsageStats> {
  try {
    // Get total requests
    const totalRequests = await prisma.usageAnalytic.count({
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    // Get requests by API
    const requestsByApi = await prisma.usageAnalytic.groupBy({
      by: ['apiId'],
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      _count: {
        id: true,
      },
    });

    // Get API details for the requests
    const apiIds = requestsByApi.map((item: any) => item.apiId);
    const apis = await prisma.api.findMany({
      where: {
        id: {
          in: apiIds,
        },
      },
      select: {
        id: true,
        name: true,
        slug: true,
      },
    });

    // Map API details to requests
    const requestsByApiWithDetails = requestsByApi.map((item: any) => {
      const api = apis.find((api: ApiModel) => api.id === item.apiId);
      return {
        apiId: item.apiId,
        apiName: api?.name || 'Unknown API',
        apiSlug: api?.slug || '',
        count: item._count.id,
      };
    });

    // Get requests by status code
    const requestsByStatus = await prisma.usageAnalytic.groupBy({
      by: ['statusCode'],
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      _count: {
        id: true,
      },
    });

    // Get daily requests
    const dailyRequests = await prisma.$queryRaw`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as count
      FROM usage_analytic
      WHERE created_at >= ${startDate}
        AND created_at <= ${endDate}
      GROUP BY DATE(created_at)
      ORDER BY date
    `;

    // Get average response time
    const avgResponseTime = await prisma.usageAnalytic.aggregate({
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      _avg: {
        responseTime: true,
      },
    });

    return {
      totalRequests,
      requestsByApi: requestsByApiWithDetails,
      requestsByStatus: requestsByStatus.map((item: any) => ({
        statusCode: item.statusCode,
        count: item._count.id,
      })),
      dailyRequests,
      avgResponseTime: avgResponseTime._avg.responseTime || 0,
    };
  } catch (error) {
    console.error('Error getting platform usage stats:', error);
    throw error;
  }
}
