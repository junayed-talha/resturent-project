
import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, phone, category, details } =
      await request.json();

    if (!name || !email || !phone || !category || !details) {
      return NextResponse.json(
        { error: "সবগুলো তথ্য পূরণ করো।" },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_EMAIL) {
      return NextResponse.json(
        { error: "Email configuration is missing." },
        { status: 500 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM || "onboarding@resend.dev",
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: `New Portfolio Inquiry - ${name}`,
      text: `
নতুন Portfolio Inquiry

Name: ${name}
Email: ${email}
Phone: ${phone}
Category: ${category}

Details:
${details}
      `,
    });

    if (error) {
      console.error("Resend Error:", error);

      return NextResponse.json(
        { error: "ইমেইল পাঠানো যায়নি। আবার চেষ্টা করো।" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Email sent successfully!",
      data,
    });
  } catch (error) {
    console.error("Contact API Error:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
