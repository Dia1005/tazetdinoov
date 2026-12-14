// Vercel serverless function: POST /api/booking
import { handleBooking } from '../server/booking'

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  return handleBooking(request, process.env, ip)
}
