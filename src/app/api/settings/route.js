// app/api/settings/route.js
import { NextResponse } from 'next/server';

let currentSettings = {
  bwPrice: 250,
  colorPrice: 500,
  paperSizes: ['A4', 'F4', 'Letter'],
  activePrinter: 'Canon_TR8500_series',
};

export async function GET() {
  try {
    return NextResponse.json(currentSettings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json({ message: 'Failed to fetch settings', error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (typeof body.bwPrice !== 'undefined') currentSettings.bwPrice = body.bwPrice;
    if (typeof body.colorPrice !== 'undefined') currentSettings.colorPrice = body.colorPrice;
    if (Array.isArray(body.paperSizes)) currentSettings.paperSizes = body.paperSizes;
    if (typeof body.activePrinter === 'string') currentSettings.activePrinter = body.activePrinter;

    console.log('Settings saved:', currentSettings);
    return NextResponse.json({ message: 'Settings saved successfully!', settings: currentSettings });
  } catch (error) {
    console.error('Error saving settings:', error);
    return NextResponse.json({ message: 'Failed to save settings', error: error.message }, { status: 400 });
  }
}