import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const POST: APIRoute = async ({ request }) => {
  const RESEND_API_KEY = import.meta.env.RESEND_API_KEY;

  if (!RESEND_API_KEY) {
    return new Response(
      JSON.stringify({ error: 'Newsletter service not configured' }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const body = await request.json();
    const email = body.email?.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(
        JSON.stringify({ error: 'กรุณากรอกอีเมลที่ถูกต้อง' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const resend = new Resend(RESEND_API_KEY);

    // Add contact to the audience
    const audienceId = import.meta.env.RESEND_AUDIENCE_ID;

    if (audienceId) {
      await resend.contacts.create({
        email,
        audienceId,
      });
    }

    // Send welcome email
    await resend.emails.send({
      from: import.meta.env.RESEND_FROM_EMAIL || 'Janlate Blog <onboarding@resend.dev>',
      to: email,
      subject: 'ยินดีต้อนรับสู่ Janlate Blog Newsletter!',
      html: `
        <div style="font-family: 'Kanit', sans-serif; max-width: 500px; margin: 0 auto; padding: 40px 20px;">
          <h1 style="color: #18342B; font-size: 24px;">ขอบคุณที่สมัครรับข่าวสาร!</h1>
          <p style="color: #555; line-height: 1.8;">
            คุณจะได้รับบทความใหม่จาก Janlate Blog ส่งตรงถึงอีเมลของคุณ
          </p>
          <p style="color: #555; line-height: 1.8;">
            ขอบคุณที่ติดตามครับ<br/>
            — Janlate Blog
          </p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;" />
          <p style="color: #999; font-size: 12px;">
            <a href="https://janlate.dev" style="color: #18342B;">janlate.dev</a>
          </p>
        </div>
      `,
    });

    return new Response(
      JSON.stringify({ success: true, message: 'สมัครสำเร็จ! ตรวจสอบอีเมลของคุณ' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err: any) {
    // Handle duplicate contact
    if (err?.message?.includes('already exists')) {
      return new Response(
        JSON.stringify({ error: 'อีเมลนี้สมัครรับข่าวสารแล้ว' }),
        { status: 409, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ error: 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
