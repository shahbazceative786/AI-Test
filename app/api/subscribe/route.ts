import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validation schema
const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

// Response type
interface SubscriptionResponse {
  success: boolean;
  message: string;
}

export async function POST(request: NextRequest): Promise<NextResponse<SubscriptionResponse>> {
  try {
    // Parse request body
    const body = await request.json();

    // Validate email
    const result = schema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, message: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const { email } = result.data;

    // Check for environment variables
    const mailchimpApiKey = process.env.MAILCHIMP_API_KEY;
    const mailchimpListId = process.env.MAILCHIMP_LIST_ID;
    const sendgridApiKey = process.env.SENDGRID_API_KEY;
    const sendgridListId = process.env.SENDGRID_LIST_ID;

    // If Mailchimp is configured, use it
    if (mailchimpApiKey && mailchimpListId) {
      try {
        const response = await fetch(
          `https://us1.api.mailchimp.com/3.0/lists/${mailchimpListId}/members`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${mailchimpApiKey}`,
            },
            body: JSON.stringify({
              email_address: email,
              status: 'subscribed',
            }),
          }
        );

        if (response.ok) {
          return NextResponse.json({
            success: true,
            message: 'Successfully subscribed to the newsletter!',
          });
        }

        const errorData = await response.json();
        if (errorData.title === 'Member Exists') {
          return NextResponse.json({
            success: true,
            message: 'You are already subscribed!',
          });
        }

        throw new Error(errorData.detail || 'Mailchimp subscription failed');
      } catch (error) {
        console.error('Mailchimp error:', error);
        return NextResponse.json(
          { success: false, message: 'Failed to subscribe. Please try again later.' },
          { status: 500 }
        );
      }
    }

    // If SendGrid is configured, use it
    if (sendgridApiKey && sendgridListId) {
      try {
        const response = await fetch('https://api.sendgrid.com/v3/marketing/contacts', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${sendgridApiKey}`,
          },
          body: JSON.stringify({
            list_ids: [sendgridListId],
            contacts: [{ email }],
          }),
        });

        if (response.ok) {
          return NextResponse.json({
            success: true,
            message: 'Successfully subscribed to the newsletter!',
          });
        }

        throw new Error('SendGrid subscription failed');
      } catch (error) {
        console.error('SendGrid error:', error);
        return NextResponse.json(
          { success: false, message: 'Failed to subscribe. Please try again later.' },
          { status: 500 }
        );
      }
    }

    // No email service configured - log to console (development fallback)
    console.log(`Newsletter subscription: ${email}`);

    // Simulate success for development
    return NextResponse.json({
      success: true,
      message: 'Thank you for subscribing! (Development mode - no email service configured)',
    });

  } catch (error) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      { success: false, message: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}