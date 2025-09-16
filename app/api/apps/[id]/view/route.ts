import { NextRequest, NextResponse } from 'next/server';
import { DatabaseService } from '@/services/database';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { userId } = body;
    
    await DatabaseService.trackAppView(id, userId);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error tracking app view:', error);
    return NextResponse.json(
      { error: 'Failed to track app view' },
      { status: 500 }
    );
  }
}
