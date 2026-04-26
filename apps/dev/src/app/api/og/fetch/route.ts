import { NextRequest } from 'next/server';
import { handleOGFetch } from '@noxzuio-system/core/server';

export async function GET(request: NextRequest) {
  return handleOGFetch(request);
}