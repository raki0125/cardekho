import { NextResponse } from 'next/server';
import { CarManagementService } from '@/services/CarManagementService';

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await CarManagementService.deleteCar(id);

    return NextResponse.json({ success: true, message: 'Car deleted successfully' });
  } catch (error) {
    console.error('Error deleting car:', error);
    
    if (error.message === 'Invalid car ID' || error.message === 'Car ID is required') {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
    
    if (error.message === 'Car not found') {
      return NextResponse.json({ success: false, error: error.message }, { status: 404 });
    }

    return NextResponse.json(
      { success: false, error: error.message || 'Server error during deletion' },
      { status: 500 }
    );
  }
}
