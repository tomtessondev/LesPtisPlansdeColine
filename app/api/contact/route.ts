import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validations";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate the request body
    const validatedData = contactFormSchema.parse(body);

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev", // Use Resend's test domain
      to: ["tom.tesson.dev@gmail.com"], // In test mode, must be your verified email
      replyTo: validatedData.email,
      subject: `Nouveau message: ${validatedData.subject}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background-color: #1f2937;
                color: white;
                padding: 20px;
                text-align: center;
                border-radius: 8px 8px 0 0;
              }
              .content {
                background-color: #f9fafb;
                padding: 30px;
                border-radius: 0 0 8px 8px;
              }
              .field {
                margin-bottom: 20px;
              }
              .label {
                font-weight: bold;
                color: #1f2937;
                display: block;
                margin-bottom: 5px;
              }
              .value {
                color: #4b5563;
              }
              .message-box {
                background-color: white;
                padding: 15px;
                border-left: 4px solid #1f2937;
                border-radius: 4px;
                margin-top: 10px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Nouveau message de contact</h1>
              </div>
              <div class="content">
                <div class="field">
                  <span class="label">Nom:</span>
                  <span class="value">${validatedData.name}</span>
                </div>
                
                <div class="field">
                  <span class="label">Email:</span>
                  <span class="value">${validatedData.email}</span>
                </div>
                
                ${validatedData.phone ? `
                <div class="field">
                  <span class="label">Téléphone:</span>
                  <span class="value">${validatedData.phone}</span>
                </div>
                ` : ''}
                
                <div class="field">
                  <span class="label">Sujet:</span>
                  <span class="value">${validatedData.subject}</span>
                </div>
                
                <div class="field">
                  <span class="label">Message:</span>
                  <div class="message-box">
                    ${validatedData.message.replace(/\n/g, '<br>')}
                  </div>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Email sent successfully", data },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Invalid request data" },
      { status: 400 }
    );
  }
}
