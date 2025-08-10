export const tourConfirmationTemplate = (userName, tourDate) => `
  <div style="font-family: sans-serif;">
    <h2>Hello ${userName},</h2>
    <p>Thank you for booking your tour!</p>
    <p><strong>Date:</strong> ${tourDate}</p>
    <p>We'll follow up shortly with more info.</p>
    <p>— Hamro sampati</p>
  </div>
`;
