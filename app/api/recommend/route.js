import { NextResponse } from 'next/server';
import { CarRecommendationService } from '@/services/CarRecommendationService';

export async function POST(request) {
  try {
    const { userQuery, language = 'en' } = await request.json();
    
    const result = await CarRecommendationService.generateRecommendations(userQuery, language);

    return NextResponse.json({
      success: true,
      ...result
    });

  } catch (error) {
    console.error('Error generating recommendations:', error);
    
    if (error.message === 'Query is required') {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { success: false, error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}
