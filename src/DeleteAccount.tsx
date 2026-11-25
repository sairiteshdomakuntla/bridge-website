import { useEffect, useState } from 'react';
import { SITE } from './config';

/**
 * Account deletion page — the public "delete account" URL required by
 * Google Play's Data safety / account deletion policy. Works for people
 * who no longer have the app installed.
 *
 * Route: /delete-account (alias /account-deletion)
 */
export default function DeleteAccount() {
  const [email, setEmail] = useState('');

  useEffect(() => {
    document.title = 'Delete your account · Bridge';
    window.scrollTo(0, 0);
    return () => {
      document.title = 'Bridge · Android Continuity';
    };
  }, []);

  const subject = 'Bridge account deletion request';
  const body =
    `Please delete my Bridge account and all associated data.\n\n` +
    `Account email: ${email || '<the email you sign in to Bridge with>'}\n\n` +
    `I am sending this from the email address on the account.`;
  const mailto = `mailto:${SITE.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="legal-page">
      <header className="legal-nav-bar">
        <div className="legal-nav-inner">
          <a className="legal-brand" href="/">
            <img src="/logo.png" alt="Bridge logo" width={24} height={24} />
            <span>Bridge</span>
          </a>
          <a className="legal-back-link" href="/">← Back to website</a>
        </div>
      </header>

      <main className="legal-container">
        <header className="legal-header">
          <span className="legal-tag">Account</span>
          <h1>Delete your Bridge account</h1>
          <p className="legal-intro">
            You can permanently delete your <b>Bridge</b> account (Android app <code>dev.sairitesh.bridge</code>,
            developed by Sai Ritesh Domakuntla) at any time. Choose whichever option is easiest for you.
          </p>
        </header>

        <section className="legal-section" id="in-app">
          <h2><span className="legal-sec-num">01</span> Fastest: delete it in the app</h2>
          <p>Takes a few seconds and happens immediately.</p>
          <ul className="legal-list">
            <li>Open <b>Bridge</b> on your Android phone.</li>
            <li>Go to <b>Settings → Account</b>.</li>
            <li>Tap <b>Delete account</b> and confirm. Google may ask you to confirm it's you, or the app will ask for your password.</li>
          </ul>
        </section>

        <section className="legal-section" id="request">
          <h2><span className="legal-sec-num">02</span> No longer have the app? Request deletion</h2>
          <p>
            Email us from the address you use to sign in to Bridge, so we can confirm the account is yours.
            We delete it within <b>30 days</b> and reply to confirm once it's done.
          </p>
          <div className="legal-card">
            <p style={{ marginTop: 0 }}>
              <label htmlFor="del-email"><b>Your account email (optional, fills in the message)</b></label>
            </p>
            <input
              id="del-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                maxWidth: 420,
                padding: '12px 14px',
                font: 'inherit',
                borderRadius: 12,
                border: '1px solid var(--line-strong, #cbcfda)',
                background: 'var(--surface, #fff)',
                color: 'inherit',
                boxSizing: 'border-box',
              }}
            />
            <div className="legal-actions" style={{ marginTop: 14 }}>
              <a className="legal-btn" href={mailto}>Open email to request deletion</a>
            </div>
            <p style={{ marginBottom: 0 }}>
              Or write to <b>{SITE.supportEmail}</b> with the subject “{subject}”.
            </p>
          </div>
        </section>

        <section className="legal-section" id="what">
          <h2><span className="legal-sec-num">03</span> What gets deleted</h2>
          <ul className="legal-list">
            <li><b>Deleted permanently:</b> your Bridge sign-in, and your account profile (name, email, profile photo URL, sign-in method, verification status, account creation and last sign-in time, app version).</li>
            <li><b>Deleted from your phone</b> (in-app deletion only): the PC pairing keys and the clipboard and notification history stored on that phone.</li>
            <li><b>Never stored by us, so nothing to delete:</b> your clipboard, files, notifications and camera stream. These travel only across your own Wi-Fi.</li>
            <li><b>Short-term backups:</b> Google Firebase may keep encrypted backups for a limited period before they are overwritten, under Google's data-retention terms. We keep no other copies.</li>
          </ul>
          <p>
            Want to keep your account but remove local data? Use <b>Settings → Remove this PC</b> in the app, or
            clear Bridge's storage in Android Settings. See the <a href="/privacy#retention-deletion">Privacy Policy</a> for details.
          </p>
        </section>
      </main>

      <footer className="legal-footer">
        <div className="wrap">
          <p>
            © 2026 Bridge ·{' '}
            <a href="/">Home</a> ·{' '}
            <a href="/privacy">Privacy Policy</a> ·{' '}
            <a href={`mailto:${SITE.supportEmail}`}>Contact</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
