import { sendEmail } from '../service/mailService.js';

export const contactAgent = async (req, res) => {
    try {
        const { name, phone, email, message, propertyAddress } = req.body;
        if (!name || !phone || !email || !message) {
            return res.status(400).json({ message: 'All fields are required.' });
        }

        // Debug logs for all relevant env variables
        console.log('EMAIL_USER:', process.env.EMAIL_USER);
        console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '***' : undefined);
        console.log('AGENT_EMAIL:', process.env.AGENT_EMAIL);

        const html = `
      <h2>New Contact Agent Message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Property:</strong> ${propertyAddress || 'N/A'}</p>
      <p><strong>Message:</strong><br/>${message}</p>
    `;

        await sendEmail({
            to: process.env.AGENT_EMAIL,
            subject: `Contact Agent Inquiry from ${name}`,
            html,
        });

        res.status(200).json({ message: 'Email sent successfully.' });
    } catch (err) {
        console.error('Contact Agent Error:', err);
        res.status(500).json({ message: 'Failed to send email.' });
    }
}; 