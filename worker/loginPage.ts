function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const GOOGLE_ICON_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
  <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"/>
  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
</svg>`;

const BLOOM_WORDMARK_SVG = `<svg viewBox="0 0 342 98" width="160" height="46" role="img" aria-label="bloom" xmlns="http://www.w3.org/2000/svg">
  <text x="16" y="76" font-family="'Fraunces', Georgia, serif" font-weight="900" font-size="88" letter-spacing="-4.2" fill="#720D35" style="font-variation-settings:'SOFT' 100,'WONK' 1,'opsz' 144">bl</text>
  <g>
    <path d="M 103,60.5 C 103,44.5 113.8,33 128,33 C 142.2,33 153,44.5 153,60.5 C 153,76 142.2,86 128,86 C 113.8,86 103,76 103,60.5 Z" fill="#D42F70"/>
    <ellipse cx="128" cy="59.5" rx="7.2" ry="11.2" fill="#F9F6F9"/>
    <path d="M 129.8,34 C 134.8,24.5 145.2,17 154.5,14.5 C 151.8,25 142.5,33 132.5,35.8 Z" fill="#D42F70"/>
  </g>
  <g>
    <path d="M 164,61 C 164,45.5 174.2,35.2 186.8,37.8 C 188.1,38.1 189.1,38.8 189.8,39.4 C 190.5,38.8 191.5,38.1 192.8,37.8 C 205.4,35.2 215.6,45.5 215.6,61 C 215.6,76.8 205.8,86 196.4,86 C 193.1,86 190.8,84.4 189.8,82.9 C 188.8,84.4 186.5,86 183.2,86 C 173.8,86 164,76.8 164,61 Z" fill="#720D35"/>
    <ellipse cx="189.8" cy="61.2" rx="7.6" ry="11.4" fill="#F9F6F9"/>
    <path d="M 189.8,38.8 C 189.2,27.5 191.6,18 197.8,12" stroke="#720D35" stroke-width="4.4" stroke-linecap="round" fill="none"/>
  </g>
  <text x="220" y="76" font-family="'Fraunces', Georgia, serif" font-weight="900" font-size="88" letter-spacing="-4.2" fill="#720D35" style="font-variation-settings:'SOFT' 100,'WONK' 1,'opsz' 144">m</text>
</svg>`;

export interface LoginPageOptions {
  returnTo: string;
  errorCode?: string | null;
  loggedOut?: boolean;
  deniedEmail?: string | null;
}

const ERROR_MESSAGES: Record<string, { title: string; detail: string }> = {
  oauth_error: {
    title: 'Connexion Google interrompue',
    detail: 'L’authentification avec Google n’a pas abouti. Réessayez ci-dessous.',
  },
  session_expired: {
    title: 'Session expirée',
    detail: 'Votre session de connexion a expiré. Reconnectez-vous avec votre compte Google.',
  },
  pkce_invalid: {
    title: 'Vérification de sécurité expirée',
    detail: 'La demande de connexion a expiré ou les cookies sont bloqués. Relancez la connexion.',
  },
  exchange_failed: {
    title: 'Impossible de valider la session Google',
    detail: 'Le serveur d’authentification n’a pas pu confirmer la connexion. Réessayez.',
  },
  config_error: {
    title: 'Configuration d’authentification incomplète',
    detail: 'Les variables d’environnement de sécurité ne sont pas encore configurées sur le Worker.',
  },
  invalid_provider: {
    title: 'Fournisseur non autorisé',
    detail: 'Seule la connexion via Google est autorisée pour accéder au Design System BLOOM.',
  },
};

export function renderLoginPage(options: LoginPageOptions): string {
  const loginParams = new URLSearchParams();
  if (options.returnTo && options.returnTo !== '/') {
    loginParams.set('next', options.returnTo);
  }
  if (options.deniedEmail || options.errorCode) {
    loginParams.set('prompt', 'select_account');
  }
  const loginHref = loginParams.toString() ? `/auth/login?${loginParams.toString()}` : '/auth/login';

  let bannerHtml = '';
  if (options.deniedEmail) {
    bannerHtml = `<div class="alert alert-error" role="alert">
      <strong>Accès refusé</strong>
      <p>Le compte <code>${escapeHtml(options.deniedEmail)}</code> n’est pas autorisé à consulter ce design system privé.</p>
    </div>`;
  } else if (options.errorCode) {
    const info = ERROR_MESSAGES[options.errorCode] ?? {
      title: 'Connexion requise',
      detail: 'Veuillez vous identifier avec un compte Google autorisé.',
    };
    bannerHtml = `<div class="alert alert-error" role="alert">
      <strong>${escapeHtml(info.title)}</strong>
      <p>${escapeHtml(info.detail)}</p>
    </div>`;
  } else if (options.loggedOut) {
    bannerHtml = `<div class="alert alert-info" role="status">
      <strong>Déconnexion effectuée</strong>
      <p>Votre session a été fermée en toute sécurité.</p>
    </div>`;
  }

  const buttonLabel = options.deniedEmail
    ? 'Essayer avec un autre compte Google'
    : 'Continuer avec Google';

  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>BLOOM — Accès Design System</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Fraunces:opsz,SOFT,WONK,wght@9..144,100,1,900&display=swap"
      rel="stylesheet"
    />
    <style>
      :root {
        --bg: #F9F6F9;
        --surface: #FFFFFF;
        --ink: #24161D;
        --muted: #5A4450;
        --cherry: #720D35;
        --cherry-dark: #5B092A;
        --raspberry: #D42F70;
        --lemon: #F2E66D;
        --pine: #00745F;
        --border: #E4DAE0;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        background:
          radial-gradient(circle at 12% 16%, rgba(212, 47, 112, 0.08), transparent 42%),
          radial-gradient(circle at 88% 84%, rgba(114, 13, 53, 0.09), transparent 44%),
          var(--bg);
        color: var(--ink);
        font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .card {
        width: 100%;
        max-width: 440px;
        background: var(--surface);
        border: 1px solid var(--border);
        padding: 40px 36px 34px;
        box-shadow: 0 24px 60px -28px rgba(36, 22, 29, 0.22);
      }
      .top-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 28px;
      }
      .badge {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--cherry);
        background: rgba(114, 13, 53, 0.07);
        padding: 6px 10px;
      }
      .logo-wrap {
        margin-bottom: 18px;
      }
      h1 {
        margin: 0 0 10px;
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 32px;
        line-height: 1.12;
        font-weight: 600;
        color: var(--cherry);
      }
      .subtitle {
        margin: 0 0 26px;
        font-size: 14.5px;
        line-height: 1.6;
        color: var(--muted);
      }
      .alert {
        margin: 0 0 22px;
        padding: 13px 15px;
        border-left: 3px solid var(--cherry);
        font-size: 13.5px;
        line-height: 1.5;
      }
      .alert strong {
        display: block;
        margin-bottom: 3px;
        font-weight: 600;
      }
      .alert p {
        margin: 0;
      }
      .alert code {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12.5px;
        background: rgba(36, 22, 29, 0.06);
        padding: 1px 5px;
      }
      .alert-error {
        background: #FDF2F6;
        border-left-color: var(--raspberry);
        color: #6E1034;
      }
      .alert-info {
        background: #F1F8F6;
        border-left-color: var(--pine);
        color: #0B4F42;
      }
      .google-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        width: 100%;
        padding: 14px 20px;
        background: var(--cherry);
        color: #FFFFFF;
        text-decoration: none;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0.01em;
        border: 1px solid var(--cherry);
        transition: background-color 150ms ease, transform 120ms ease;
      }
      .google-btn:hover {
        background: var(--cherry-dark);
      }
      .google-btn:focus-visible {
        outline: 2px solid var(--cherry);
        outline-offset: 3px;
      }
      .google-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        background: #FFFFFF;
        border-radius: 2px;
        flex-shrink: 0;
      }
      .footer {
        margin-top: 26px;
        padding-top: 18px;
        border-top: 1px solid var(--border);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        font-size: 12px;
        color: var(--muted);
      }
      .dot {
        display: inline-block;
        width: 7px;
        height: 7px;
        border-radius: 999px;
        background: var(--pine);
        margin-right: 6px;
        vertical-align: middle;
      }
      @media (max-width: 480px) {
        .card { padding: 30px 22px 26px; }
        h1 { font-size: 28px; }
      }
    </style>
  </head>
  <body>
    <main class="card">
      <div class="top-bar">
        <span class="badge">Accès privé · Édition 01</span>
      </div>
      <div class="logo-wrap">${BLOOM_WORDMARK_SVG}</div>
      <h1>Charte Graphique &amp; Design System</h1>
      <p class="subtitle">
        Cet espace regroupe l’identité Cherry &amp; Olive, la méthode CTB, la palette Deep Winter et le laboratoire chromatique BLOOM. Connectez-vous avec un compte Google autorisé pour y accéder.
      </p>
      ${bannerHtml}
      <a class="google-btn" href="${escapeHtml(loginHref)}">
        <span class="google-icon">${GOOGLE_ICON_SVG}</span>
        <span>${escapeHtml(buttonLabel)}</span>
      </a>
      <div class="footer">
        <span><span class="dot" aria-hidden="true"></span>Protégé par Google OAuth</span>
        <span>BLOOM · Deep Winter V5</span>
      </div>
    </main>
  </body>
</html>`;
}
