export const tourStatusUpdateTemplate = (userName, status, propertyName) => `
  <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
      <h1 style="margin: 0; font-size: 24px;">Tour Status Update</h1>
    </div>
    
    <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
      <h2 style="color: #333; margin-bottom: 20px;">Hello ${userName},</h2>
      
      <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
        Your tour request status has been updated.
      </p>
      
      <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #667eea; margin: 20px 0;">
        <h3 style="color: #333; margin: 0 0 10px 0;">Tour Details</h3>
        <p style="margin: 5px 0; color: #666;"><strong>Property:</strong> ${propertyName || 'N/A'}</p>
        <p style="margin: 5px 0; color: #666;"><strong>New Status:</strong> <span style="color: #667eea; font-weight: bold; text-transform: capitalize;">${status}</span></p>
      </div>
      
      <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
        We will contact you soon with more details about your tour.
      </p>
      
      <div style="text-align: center; margin-top: 30px;">
        <p style="color: #999; font-size: 14px;">Thank you for choosing HamroSampati</p>
      </div>
    </div>
  </div>
`; 