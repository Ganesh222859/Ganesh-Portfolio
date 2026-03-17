import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request) {
  try {
    const data = await request.json();
    const { name, email, date, slot, purpose } = data;

    if (!name || !email || !date || !slot || !purpose) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    // 1. Log to server console
    console.log(`\n=== 📅 NEW MEETING REQUEST ===\nName: ${name}\nEmail: ${email}\nDate: ${date}\nSlot: ${slot}\nPurpose: ${purpose}\n=============================\n`);

    // 2. Save locally to bookings.json (Development only, Vercel is Read-Only)
    if (process.env.NODE_ENV === 'development') {
      const dbPath = path.join(process.cwd(), 'bookings.json');
      let bookings = [];
      if (fs.existsSync(dbPath)) {
        const fileData = fs.readFileSync(dbPath, 'utf8');
        bookings = JSON.parse(fileData);
      }
      bookings.push({ name, email, date, slot, purpose, timestamp: new Date().toISOString() });
      fs.writeFileSync(dbPath, JSON.stringify(bookings, null, 2));
    }

    // 3. Email Notification via Formspree (if setup in .env.local)
    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
    if (formspreeId && formspreeId !== 'your_formspree_id_here') {
      try {
        const targetUrl = formspreeId.startsWith('http')
          ? formspreeId
          : `https://formspree.io/f/${formspreeId}`;

        await fetch(targetUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            date,
            slot,
            purpose,
            _subject: `[GaneshOS] New Google Meet Request from ${name}`
          })
        });
      } catch (err) {
        console.error('Formspree Forwarding Error:', err);
      }
    }

    const isProd = process.env.NODE_ENV !== 'development';
    const hasFormspree = formspreeId && formspreeId !== 'your_formspree_id_here';

    if (isProd && !hasFormspree) {
      return NextResponse.json({ 
        success: true, 
        message: 'WARNING: Vercel is read-only. Standard local logging skipped. Set up NEXT_PUBLIC_FORMSPREE_ID in Vercel settings to receive this booking.' 
      });
    }

    return NextResponse.json({ success: true, message: 'Request logged.' });

  } catch (error) {
    console.error('Meet API Error:', error);
    return NextResponse.json({ error: 'Server error parsing request.' }, { status: 500 });
  }
}
