import emailjs from '@emailjs/browser';
import { siteSettings } from '../data/settings';

export const sendContactEmail = async (formData) => {
  const { serviceId, templateId, publicKey } = siteSettings.emailJs;

  // If user hasn't setup real keys yet, simulate a smooth delay & success
  if (!publicKey || publicKey.includes('placeholder')) {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    return { status: 200, text: 'Simulated success: Contact form message recorded!' };
  }

  return emailjs.send(
    serviceId,
    templateId,
    {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject || 'Portfolio Inquiry',
      message: formData.message
    },
    publicKey
  );
};
