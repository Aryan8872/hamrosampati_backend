export const tourRescheduleTemplate = (userName, newDate, newTime, propertyName) => `
  <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
      <h1 style="margin: 0; font-size: 24px;">Tour Rescheduled</h1>
    </div>
    
    <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
      <h2 style="color: #333; margin-bottom: 20px;">Hello ${userName},</h2>
      
      <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
        Your tour request has been rescheduled. Please note the new date and time below.
      </p>
      
      <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #28a745; margin: 20px 0;">
        <h3 style="color: #333; margin: 0 0 10px 0;">Updated Tour Details</h3>
        <p style="margin: 5px 0; color: #666;"><strong>Property:</strong> ${propertyName || 'N/A'}</p>
        <p style="margin: 5px 0; color: #666;"><strong>New Date:</strong> <span style="color: #28a745; font-weight: bold;">${newDate}</span></p>
        <p style="margin: 5px 0; color: #666;"><strong>New Time:</strong> <span style="color: #28a745; font-weight: bold;">${newTime}</span></p>
      </div>
      
      <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
        Please make sure to arrive on time for your rescheduled tour. If you have any questions, please don't hesitate to contact us.
      </p>
      
      <div style="text-align: center; margin-top: 30px;">
        <p style="color: #999; font-size: 14px;">Thank you for choosing HamroSampati</p>
      </div>
    </div>
  </div>
`; 