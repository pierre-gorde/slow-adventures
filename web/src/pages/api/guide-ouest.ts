export const prerender = false;

import type { APIRoute } from 'astro';

// Inscription au guide gratuit « Road trip dans l'Ouest » :
// le contact est ajouté à la liste Brevo « Guide Ouest » (l'automatisation
// Brevo lui envoie le guide) et à la newsletter.
const BREVO_ENDPOINT = 'https://api.brevo.com/v3/contacts';
const GUIDE_OUEST_LIST_ID = 7; // liste « Guide Ouest »
const NEWSLETTER_LIST_ID = 5;

const json = (body: unknown, status: number): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim() : '';

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'Email invalide' }, 400);
  }

  if (body?.consent !== true) {
    return json({ error: 'Consentement requis' }, 400);
  }

  const apiKey = import.meta.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error('[slow-adventures] BREVO_API_KEY manquante');
    return json({ error: 'Configuration serveur' }, 500);
  }

  const response = await fetch(BREVO_ENDPOINT, {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      listIds: [GUIDE_OUEST_LIST_ID, NEWSLETTER_LIST_ID],
      updateEnabled: true,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    console.error('[slow-adventures] Brevo error:', response.status, err);
    return json({ error: 'Brevo API error' }, response.status);
  }

  return json({ success: true }, 200);
};
