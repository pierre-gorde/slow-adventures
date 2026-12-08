import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  buildConfirmationEmail,
  handler,
  BREVO_TEMPLATE_CONFIRMATION_ID,
} from '../../../netlify/functions/submission-created.mts';

const demande = {
  prenom: ' Julie ',
  email: 'julie@example.fr',
  circuit: 'Les parcs nationaux US',
  'mois-depart': 'Octobre',
  'annee-depart': '2027',
};

describe('email de confirmation de demande', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it('remplit le template Brevo avec prénom, destination et départ', () => {
    expect(buildConfirmationEmail(demande)).toEqual({
      templateId: BREVO_TEMPLATE_CONFIRMATION_ID,
      to: [{ email: 'julie@example.fr', name: 'Julie' }],
      params: {
        PRENOM: 'Julie',
        CIRCUIT: 'Les parcs nationaux US',
        DESTINATION: 'les parcs nationaux US',
        MOIS: 'Octobre',
        ANNEE: '2027',
      },
    });
  });

  it('dit « direction l’Ouest américain » pour la grande traversée', () => {
    const msg = buildConfirmationEmail({
      ...demande,
      circuit: 'La grande traversée de l’Ouest',
    });
    expect(msg?.params.DESTINATION).toBe('l’Ouest américain');
  });

  it('n’envoie rien sans email valide', () => {
    expect(buildConfirmationEmail({ ...demande, email: 'pas-un-email' })).toBe(
      null
    );
  });

  it('envoie via Brevo seulement pour le formulaire demande-circuit', async () => {
    vi.stubEnv('BREVO_API_KEY', 'cle-test');
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 201 }));
    vi.stubGlobal('fetch', fetchMock);

    await handler({
      body: JSON.stringify({
        payload: { form_name: 'newsletter', data: demande },
      }),
    });
    expect(fetchMock).not.toHaveBeenCalled();

    const res = await handler({
      body: JSON.stringify({
        payload: { form_name: 'demande-circuit', data: demande },
      }),
    });
    expect(res.statusCode).toBe(200);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.brevo.com/v3/smtp/email',
      expect.objectContaining({ method: 'POST' })
    );
  });
});
