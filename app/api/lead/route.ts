import { NextRequest, NextResponse } from 'next/server';

const KEYCRM_BASE = 'https://openapi.keycrm.app/v1';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      full_name,
      phone,
      email,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_term,
      utm_content,
    } = body;

    if (!full_name && !phone && !email) {
      return NextResponse.json(
        { error: 'Потрібно вказати хоча б одне контактне поле' },
        { status: 400 }
      );
    }

    const apiKey = process.env.KEYCRM_API_KEY;
    if (!apiKey) {
      console.error('KEYCRM_API_KEY is not set');
      return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 });
    }

    const contact: Record<string, string> = {};
    if (full_name) contact.full_name = full_name;
    if (phone) contact.phone = phone;
    if (email) contact.email = email;

    const payload: Record<string, unknown> = {
      title: 'Заявка з сайту',
      contact,
      ...(utm_source && { utm_source }),
      ...(utm_medium && { utm_medium }),
      ...(utm_campaign && { utm_campaign }),
      ...(utm_term && { utm_term }),
      ...(utm_content && { utm_content }),
    };

    if (process.env.KEYCRM_PIPELINE_ID) {
      payload.pipeline_id = Number(process.env.KEYCRM_PIPELINE_ID);
    }

    const crmRes = await fetch(`${KEYCRM_BASE}/pipelines/cards`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!crmRes.ok) {
      const text = await crmRes.text();
      console.error('KeyCRM error:', crmRes.status, text);
      return NextResponse.json({ error: 'CRM error' }, { status: 502 });
    }

    const data = await crmRes.json();
    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error('Lead API error:', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
