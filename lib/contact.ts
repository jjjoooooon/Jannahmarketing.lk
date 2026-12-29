/** One place for the company's contact details and outgoing messages. */
export const PHONE = '077 907 7134';
export const PHONE_LINK = 'tel:+94779077134';
export const EMAIL = 'hello@jannahmarketing.lk';
export const FACEBOOK = 'https://www.facebook.com/jannahMarketing/';
export const MAP_LINK = 'https://www.google.com/maps/search/?api=1&query=Sainthamaruthu%2C%20Sri%20Lanka';
export const MAP_EMBED = 'https://www.google.com/maps?q=Sainthamaruthu%2C%20Sri%20Lanka&z=14&output=embed';

export const whatsapp = (text = '') => `https://wa.me/94779077134${text ? `?text=${encodeURIComponent(text)}` : ''}`;

interface Mail { name: string; email: string; subject: string; message: string }

export async function sendMail({ name, email, subject, message }: Mail) {
  const { default: emailjs } = await import('@emailjs/browser');
  await emailjs.send(
    'service_q5ks567',
    'template_olrefpj',
    { to_email: 'jannahne@gmail.com', from_name: name, from_email: email, subject, message },
    'c0QlLfxOR3zDbpgHF',
  );
}
