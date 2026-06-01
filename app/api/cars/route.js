import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import seedData from '@/lib/seedData.json';

export async function GET(request) {
  let isAtlasConnected = false;
  let cars = [];
  let dbError = null;

  try {
    const client = await clientPromise;
    const db = client.db('cardekho');
    const carsCollection = db.collection('cars');

    // Count documents to see if we need auto-seeding
    const count = await carsCollection.countDocuments().catch(() => 0);
    if (count === 0) {
      console.log('Database empty. Seeding mock cars catalog...');
      await carsCollection.insertMany(seedData);
    }

    // Extract query parameters for basic filtering
    const { searchParams } = new URL(request.url);
    const bodyType = searchParams.get('bodyType');
    const fuelType = searchParams.get('fuelType');
    const transmission = searchParams.get('transmission');
    const maxBudget = searchParams.get('maxBudget');

    const query = {};
    if (bodyType) query.bodyType = bodyType;
    if (fuelType) query.fuelType = fuelType;
    if (transmission) query.transmission = transmission;
    if (maxBudget) {
      query.numericPriceMin = { $lte: parseInt(maxBudget, 10) };
    }

    cars = await carsCollection.find(query).toArray();
    isAtlasConnected = true;
  } catch (error) {
    console.error('MongoDB Atlas connection failed. Falling back to local catalog. Reason:', error.message);
    dbError = error.message;

    // Fall back to local seedData.json filtering
    const { searchParams } = new URL(request.url);
    const bodyType = searchParams.get('bodyType');
    const fuelType = searchParams.get('fuelType');
    const transmission = searchParams.get('transmission');
    const maxBudget = searchParams.get('maxBudget');

    cars = [...seedData];
    if (bodyType && bodyType !== 'All') {
      cars = cars.filter(c => c.bodyType.toLowerCase() === bodyType.toLowerCase());
    }
    if (fuelType && fuelType !== 'All') {
      cars = cars.filter(c => c.fuelType.toLowerCase() === fuelType.toLowerCase());
    }
    if (transmission && transmission !== 'All') {
      cars = cars.filter(c => c.transmission.toLowerCase() === transmission.toLowerCase());
    }
    if (maxBudget) {
      cars = cars.filter(c => c.numericPriceMin <= parseInt(maxBudget, 10));
    }
  }

  return NextResponse.json({
    success: true,
    count: cars.length,
    data: cars,
    isAtlasConnected,
    dbError
  });
}

export async function POST(request) {
  try {
    const client = await clientPromise;
    const db = client.db('cardekho');
    const carsCollection = db.collection('cars');

    // Clear and re-seed database
    await carsCollection.deleteMany({});
    const result = await carsCollection.insertMany(seedData);

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully',
      insertedCount: result.insertedCount
    });
  } catch (error) {
    console.error('Error seeding cars:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}
