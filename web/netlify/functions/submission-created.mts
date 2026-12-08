// Déclenchée par Netlify à chaque demande validée (hors spam) d'un formulaire
// Netlify Forms. Pour « demande-circuit », envoie au voyageur l'email de
// confirmation (template transactionnel Brevo).
// BREVO_API_KEY vient de la config du site Netlify (comme /api/subscribe).

const BREVO_ENDPOINT = 'https://api.brevo.com/v3/smtp/email';
export const BREVO_TEMPLATE_CONFIRMATION_ID = 8; // « Confirmation demande de circuit »
const FORM_NAME = 'demande-circuit';

interface FormSubmission {
  payload?: {
    form_name?: string;
    data?: Record<string, unknown>;
  };
}

// « … pour le circuit direction <destination> » dans l'email.
const DESTINATIONS: Record<string, string> = {
  'Les parcs nationaux US': 'les parcs nationaux US',
  'La grande traversée de l’Ouest': 'l’Ouest américain',
  'New York Essentials': 'New York',
  'Les Rocheuses canadiennes': 'les Rocheuses canadiennes',
};

const text = (value: unknown): string =>
  typeof value === 'string' ? value.trim() : '';

export const buildConfirmationEmail = (data: Record<string, unknown>) => {
  const email = text(data.email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  const prenom = text(data.prenom);
  const circuit = text(data.circuit);
  return {
    templateId: BREVO_TEMPLATE_CONFIRMATION_ID,
    to: [{ email, ...(prenom ? { name: prenom } : {}) }],
    params: {
      PRENOM: prenom,
      CIRCUIT: circuit,
      DESTINATION: DESTINATIONS[circuit] ?? circuit,
      MOIS: text(data['mois-depart']),
      ANNEE: text(data['annee-depart']),
    },
  };
};

export const handler = async (event: { body?: string | null }) => {
  let submission: FormSubmission;
  try {
    submission = JSON.parse(event.body ?? '{}') as FormSubmission;
  } catch {
    console.error('[slow-adventures] submission-created : corps illisible');
    return { statusCode: 400 };
  }

  if (submission.payload?.form_name !== FORM_NAME) return { statusCode: 200 };

  const message = buildConfirmationEmail(submission.payload.data ?? {});
  if (!message) {
    console.warn('[slow-adventures] Confirmation non envoyée : email invalide');
    return { statusCode: 200 };
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error('[slow-adventures] BREVO_API_KEY manquante');
    return { statusCode: 200 };
  }

  const response = await fetch(BREVO_ENDPOINT, {
    method: 'POST',
    headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    console.error('[slow-adventures] Brevo error:', response.status, err);
  }
  // Toujours 200 : un échec d'email ne doit pas faire rejouer la soumission.
  return { statusCode: 200 };
};
