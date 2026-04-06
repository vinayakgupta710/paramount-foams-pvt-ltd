interface WhatsAppMessageOptions {
  message: string;
}

export async function sendWhatsAppNotification({ message }: WhatsAppMessageOptions) {
  const number = process.env.WHATSAPP_NUMBER;

  if (!number || number.includes('XXXXXXXXXX')) {
    console.log('[WhatsApp placeholder] Message:', message);
    return;
  }

  // Replace with Twilio / WhatsApp Business API integration when ready
  const encodedMessage = encodeURIComponent(message);
  const url = `https://api.whatsapp.com/send?phone=${number}&text=${encodedMessage}`;
  console.log('[WhatsApp] Link generated:', url);
}
