// app/api/printer/detect/route.js
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const dummyPrinters = ['EPSON L3110 Series', 'HP LaserJet Pro MFP M130fn', 'Brother DCP-T510W Series'];
    return NextResponse.json({ printers: dummyPrinters });
  } catch (error) {
    console.error('Error detecting printers:', error);
    return NextResponse.json({ message: 'Failed to detect printers', error: error.message }, { status: 500 });
  }
}