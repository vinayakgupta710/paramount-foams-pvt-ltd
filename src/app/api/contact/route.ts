import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendEmail } from '@/lib/email';
import { sendWhatsAppNotification } from '@/lib/whatsapp';

const schema = z.object({
  name: z.string().min(2),
  company: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    const html = `
      <h2>New Contact Enquiry — Paramount Foams</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      ${data.company ? `<p><strong>Company:</strong> ${data.company}</p>` : ''}
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, '<br>')}</p>
    `;

    const whatsappMsg = `New enquiry from ${data.name}${data.company ? ` (${data.company})` : ''}:\n${data.message}`;

    await Promise.all([
      sendEmail({ subject: `Contact Enquiry from ${data.name}`, html }),
      sendWhatsAppNotification({ message: whatsappMsg }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid form data', details: error.issues }, { status: 400 });
    }
    console.error('[/api/contact]', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
