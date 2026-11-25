import { Link } from 'react-router-dom';
import { IS_WAITLIST, SIGNUP_PATH, SITE } from '../config';
import { WindowsGlyph, AndroidGlyph } from './brand';

const CAPABILITIES = [
  { label: 'Clipboard', actIndex: 0 },
  { label: 'Files', actIndex: 1 },
  { label: 'Webcam', actIndex: 2 },
  { label: 'Remote', actIndex: 3 },
  { label: 'Messages', actIndex: 4 },
];

/** Line icon (Lucide paths, 1.75 stroke) — matches the apps. */
function Ico({ d, size = 14 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: d }} />
  );
}

const I = {
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M12 18v-6"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  mouse: '<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
};

/**
 * The product, drawn with the same tokens as the real apps: Bridge for
 * Windows with a live phone, plus the Android home screen. Decorative
 * markup is hidden from assistive tech; the figure carries one label.
 */
function ProductShot() {
  return (
    <figure className="shot" aria-label="Bridge for Windows connected to a Pixel 8, showing a WhatsApp message with an inline reply, next to the Bridge app on the phone.">
      <div className="shot-win" aria-hidden="true">
        <div className="sw-bar"><img src="/logo.png" alt="" /><span>Bridge</span><i /><i /></div>
        <div className="sw-body">
          <div className="sw-status"><b className="dot" />Connected<span className="sw-batt">76%</span></div>
          <div className="sw-name">Pixel 8</div>
          <div className="sw-meta">Home 5G · 192.168.1.43:4000 · Encrypted</div>
          <div className="sw-tools">
            <span><Ico d={I.file} size={15} />Send file</span>
            <span><Ico d={I.bell} size={15} />Ring</span>
            <span><Ico d={I.mouse} size={15} />Remote</span>
            <span><Ico d={I.camera} size={15} />Webcam</span>
          </div>
          <div className="sw-tabs"><span className="on">Notifications <em>2</em></span><span>Clipboard <em>3</em></span></div>
          <div className="sw-list">
            <div className="sw-row">
              <span className="av">W</span>
              <div>
                <small>WhatsApp · 2m ago</small>
                <b>Aditi</b>
                <p>Can you send the Figma link when you're at your desk?</p>
                <div className="sw-reply"><span>Sending it now</span><button tabIndex={-1}><Ico d={I.send} size={12} />Send</button></div>
              </div>
            </div>
            <div className="sw-row">
              <span className="av">C</span>
              <div>
                <small>Calendar · 9m ago</small>
                <b>Design review</b>
                <p>Today 4:00 PM · Room 2</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shot-phone" aria-hidden="true">
        <div className="sp-screen">
          <div className="sp-app"><img src="/logo.png" alt="" />Bridge</div>
          <div className="sp-card">
            <div className="sw-status"><b className="dot" />Connected</div>
            <div className="sp-pc"><Ico d={I.monitor} size={13} />DESKTOP-STUDIO</div>
          </div>
          <div className="sp-label">Send to your PC</div>
          <div className="sp-actions">
            <span><Ico d={I.file} size={13} />Send a file</span>
            <span><Ico d={I.refresh} size={13} />Sync clipboard</span>
          </div>
          <div className="sp-label">Clipboard</div>
          <div className="sp-clip"><Ico d={I.link} size={11} />figma.com/design/Site-Revamp</div>
        </div>
      </div>
    </figure>
  );
}

export default function Hero() {
  const scrollToAct = (idx: number) => {
    const el = document.querySelector(`[data-act="${idx}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      document.getElementById('tour')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span>For Android and Windows</span>
            <span className="hero-kicker-sep" aria-hidden="true" />
            <span>{IS_WAITLIST ? 'Early access' : 'Free'}</span>
          </p>

          <h1>Your phone and your PC, working as one.</h1>

          <p className="hero-sub">
            Copy on one and paste on the other. Send files at full quality, answer messages from your keyboard,
            and use your phone as a webcam or trackpad. All over your own Wi-Fi, encrypted, with no cloud in between.
          </p>

          <div className="hero-ctas">
            {IS_WAITLIST ? (
              <>
                <Link className="btn btn-primary" to={SIGNUP_PATH}>
                  Join the waitlist
                </Link>
                <Link className="btn btn-ghost" to="/tour">
                  See how it works
                </Link>
              </>
            ) : (
              <>
                <Link className="btn btn-primary" to={SIGNUP_PATH}>
                  <WindowsGlyph size={16} /> Download for Windows
                </Link>
                <a className="btn btn-ghost" href={SITE.playStoreUrl} target="_blank" rel="noreferrer">
                  <AndroidGlyph size={16} /> Get it on Google Play
                </a>
              </>
            )}
          </div>
          <p className="hero-fine">Windows 10 or 11 · Android 8.0 and up · Phone and PC on the same Wi-Fi</p>
        </div>

        <ProductShot />
      </div>

      <div className="wrap">
        <nav className="hero-jump" aria-label="Jump to a feature">
          <span>See it work</span>
          {CAPABILITIES.map((cap) => (
            <button key={cap.label} type="button" onClick={() => scrollToAct(cap.actIndex)}>
              {cap.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
