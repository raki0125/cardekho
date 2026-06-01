import { NextResponse } from 'next/server';
import { CarManagementService } from '@/services/CarManagementService';

export async function GET() {
  try {
    const cars = await CarManagementService.fetchAllCars();
    return NextResponse.json({ success: true, cars });
  } catch (error) {
    console.error('Error fetching cars:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Server error during fetch' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { cars } = await request.json();
    const insertedCount = await CarManagementService.uploadBulkCars(cars);

    return NextResponse.json({
      success: true,
      message: `Successfully uploaded ${insertedCount} cars.`,
    });
  } catch (error) {
    console.error('Error uploading CSV data:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Server error during upload' },
      { status: error.message === 'No valid car data provided' ? 400 : 500 }
    );
  }
}
