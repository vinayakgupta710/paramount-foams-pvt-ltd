import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendEmail } from '@/lib/email';
import { sendWhatsAppNotification } from '@/lib/whatsapp';

const schema = z.object({
  name: z.string().min(2),
  company: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  product: z.string().min(1),
  quantity: z.string().min(1),
  dimensions: z.string().optional(),
  branding: z.enum(['yes', 'no']),
  notes: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    const html = `
      <h2>New Quote Request - Paramount Foams</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      ${data.company ? `<p><strong>Company:</strong> ${data.company}</p>` : ''}
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}
      <hr>
      <p><strong>Product:</strong> ${data.product}</p>
      <p><strong>Quantity:</strong> ${data.quantity}</p>
      ${data.dimensions ? `<p><strong>Dimensions:</strong> ${data.dimensions}</p>` : ''}
      <p><strong>Custom Branding:</strong> ${data.branding === 'yes' ? 'Yes - laser imprint required' : 'No'}</p>
      ${data.notes ? `<p><strong>Notes:</strong> ${data.notes}</p>` : ''}
    `;

    const whatsappMsg = `Quote request from ${data.name}${data.company ? ` (${data.company})` : ''}\nProduct: ${data.product}\nQty: ${data.quantity}\nBranding: ${data.branding}`;

    await Promise.all([
      sendEmail({ subject: `Quote Request from ${data.name} - ${data.product}`, html }),
      sendWhatsAppNotification({ message: whatsappMsg }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid form data', details: error.issues }, { status: 400 });
    }
    console.error('[/api/quote]', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
