import { hash } from 'bcrypt';
import { PrismaClient } from '@prisma/client';

// Use a separate instance for seeding to avoid conflicts
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const adminPassword = await hash('@Abc123456', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@apisuite.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@apisuite.com',
      password: adminPassword,
      role: "ADMIN",
      emailVerified: new Date(),
    },
  });
  console.log('Created admin user:', admin.email);

  // Create provider user
  const providerPassword = await hash('Provider@12345', 10);
  const provider = await prisma.user.upsert({
    where: { email: 'provider@weathertech.com' },
    update: {},
    create: {
      name: 'WeatherTech Inc.',
      email: 'provider@weathertech.com',
      password: providerPassword,
      role: "PROVIDER",
      emailVerified: new Date(),
      companyName: 'WeatherTech Inc.',
      companyWebsite: 'https://weathertech.example.com',
    },
  });
  console.log('Created provider user:', provider.email);

  // Create consumer user
  const consumerPassword = await hash('Consumer@12345', 10);
  const consumer = await prisma.user.upsert({
    where: { email: 'consumer@example.com' },
    update: {},
    create: {
      name: 'John Doe',
      email: 'consumer@example.com',
      password: consumerPassword,
      role: "USER",
      emailVerified: new Date(),
    },
  });
  console.log('Created consumer user:', consumer.email);

  // Create categories
  const weatherCategory = await prisma.category.upsert({
    where: { slug: 'weather' },
    update: {},
    create: {
      name: 'Weather',
      slug: 'weather',
      description: 'Weather APIs for forecasts, historical data, and more',
      icon: 'cloud',
    },
  });

  const financeCategory = await prisma.category.upsert({
    where: { slug: 'finance' },
    update: {},
    create: {
      name: 'Finance',
      slug: 'finance',
      description: 'Finance APIs for payments, banking, and more',
      icon: 'dollar-sign',
    },
  });

  const socialCategory = await prisma.category.upsert({
    where: { slug: 'social' },
    update: {},
    create: {
      name: 'Social',
      slug: 'social',
      description: 'Social media APIs for integration with popular platforms',
      icon: 'users',
    },
  });

  console.log('Created categories');

  // Create APIs
  const weatherApi = await prisma.api.upsert({
    where: { slug: 'weather-api' },
    update: {},
    create: {
      name: 'Weather API',
      slug: 'weather-api',
      description: 'Get accurate weather forecasts for any location worldwide with our comprehensive Weather API. Access current conditions, hourly forecasts, and historical data with ease.',
      shortDescription: 'Accurate weather forecasts for any location worldwide',
      version: '1.0.0',
      status: "APPROVED",
      ownerId: provider.id,
      categoryId: weatherCategory.id,
      isPublished: true,
      isVerified: true,
      totalSubscribers: 12500,
      averageRating: 4.7,
      tags: "weather,forecast,climate",
    },
  });

  const climateApi = await prisma.api.upsert({
    where: { slug: 'climate-data-api' },
    update: {},
    create: {
      name: 'Climate Data API',
      slug: 'climate-data-api',
      description: 'Access historical climate data and projections for research and analysis. Includes temperature, precipitation, and other climate variables from trusted scientific sources.',
      shortDescription: 'Historical climate data and projections for research',
      version: '1.0.0',
      status: "APPROVED",
      ownerId: provider.id,
      categoryId: weatherCategory.id,
      isPublished: true,
      isVerified: true,
      totalSubscribers: 3200,
      averageRating: 4.5,
      tags: "climate,research,historical-data",
    },
  });

  console.log('Created APIs');

  // Create pricing plans
  const weatherApiFree = await prisma.pricingPlan.upsert({
    where: { id: 'free-plan-id' },
    update: {},
    create: {
      name: 'Free',
      description: 'Basic access to weather data with limited requests',
      price: 0,
      interval: 'MONTH',
      features: "Current weather,3-day forecast,100 requests/day",
      requestLimit: 100,
      apiId: weatherApi.id,
    },
  });

  const weatherApiStandard = await prisma.pricingPlan.upsert({
    where: { id: 'standard-plan-id' },
    update: {},
    create: {
      name: 'Standard',
      description: 'Standard access to weather data with more requests',
      price: 29.99,
      interval: 'MONTH',
      features: "Current weather,7-day forecast,Historical data (1 year),10,000 requests/day",
      requestLimit: 10000,
      apiId: weatherApi.id,
    },
  });

  const weatherApiPremium = await prisma.pricingPlan.upsert({
    where: { id: 'premium-plan-id' },
    update: {},
    create: {
      name: 'Premium',
      description: 'Premium access to all weather data with unlimited requests',
      price: 99.99,
      interval: 'MONTH',
      features: "Current weather,14-day forecast,Historical data (10 years),Severe weather alerts,Unlimited requests",
      requestLimit: null,
      apiId: weatherApi.id,
    },
  });

  console.log('Created pricing plans');

  // Create API endpoints
  const currentWeatherEndpoint = await prisma.endpoint.upsert({
    where: { id: 'current-endpoint-id' },
    update: {},
    create: {
      name: 'Current Weather',
      path: '/current',
      method: 'GET',
      description: 'Get current weather conditions for a location',
      parameters: JSON.stringify({
        query: [
          { name: 'lat', type: 'number', required: true, description: 'Latitude' },
          { name: 'lon', type: 'number', required: true, description: 'Longitude' },
          { name: 'units', type: 'string', required: false, description: 'Units (metric, imperial)' },
        ],
      }),
      responses: JSON.stringify({
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              example: {
                location: { name: 'New York', country: 'US', lat: 40.7128, lon: -74.006 },
                current: {
                  temp: 22.5,
                  feels_like: 23.1,
                  humidity: 65,
                  wind_speed: 5.2,
                  wind_direction: 'NE',
                  condition: { text: 'Partly cloudy', icon: 'partly-cloudy' },
                },
                updated: '2023-11-15T12:30:00Z',
              },
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
      }),
      apiId: weatherApi.id,
    },
  });

  const forecastEndpoint = await prisma.endpoint.upsert({
    where: { id: 'forecast-endpoint-id' },
    update: {},
    create: {
      name: 'Forecast',
      path: '/forecast',
      method: 'GET',
      description: 'Get weather forecast for a location',
      parameters: JSON.stringify({
        query: [
          { name: 'lat', type: 'number', required: true, description: 'Latitude' },
          { name: 'lon', type: 'number', required: true, description: 'Longitude' },
          { name: 'days', type: 'number', required: false, description: 'Number of days (1-14)' },
          { name: 'units', type: 'string', required: false, description: 'Units (metric, imperial)' },
        ],
      }),
      responses: JSON.stringify({
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              example: {
                location: { name: 'New York', country: 'US', lat: 40.7128, lon: -74.006 },
                forecast: [
                  {
                    date: '2023-11-16',
                    max_temp: 24.5,
                    min_temp: 18.2,
                    condition: { text: 'Sunny', icon: 'sunny' },
                    chance_of_rain: 10,
                  },
                  {
                    date: '2023-11-17',
                    max_temp: 22.1,
                    min_temp: 17.5,
                    condition: { text: 'Partly cloudy', icon: 'partly-cloudy' },
                    chance_of_rain: 30,
                  },
                ],
              },
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
      }),
      apiId: weatherApi.id,
    },
  });

  console.log('Created API endpoints');

  // Create a subscription for the consumer
  const subscription = await prisma.apiSubscription.upsert({
    where: { id: 'subscription-id' },
    update: {},
    create: {
      userId: consumer.id,
      apiId: weatherApi.id,
      planId: weatherApiFree.id,
      status: "ACTIVE",
      startDate: new Date(),
      stripeSubscriptionId: 'sub_mock_12345',
    },
  });

  console.log('Created subscription');

  // Create an API key for the consumer
  const apiKey = await prisma.apiKey.upsert({
    where: { id: 'api-key-id' },
    update: {},
    create: {
      key: 'hashed_api_key_value',
      name: 'My Weather API Key',
      isActive: true,
      userId: consumer.id,
      apiId: weatherApi.id,
    },
  });

  console.log('Created API key');

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
