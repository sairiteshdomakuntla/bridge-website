import { Link } from 'react-router-dom';
import { IS_WAITLIST, SIGNUP_PATH, SITE } from '../config';
import { Logo } from './brand';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link className="nav-logo" to="/">
              <Logo />
              <span>Bridge</span>
            </Link>
            <p>Your phone and PC, finally in sync. Private by design.</p>
            <p className="foot-version">v{SITE.appVersion} · free · LAN-only sync</p>
            <div className="foot-badges">
              <a
                className="foot-badge"
                href="https://startuporbit.app/product/bridge-launch"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="https://startuporbit.app/api/badge/bridge-launch.svg"
                  alt="Featured on StartupOrbit"
                  width="160"
                  height="43"
                  loading="lazy"
                />
              </a>
              <a
                className="foot-badge"
                href="https://www.scrolllaunch.com/products/bridge?ref=badge"
                target="_blank"
                rel="noopener"
              >
                <img
                  src="https://www.scrolllaunch.com/api/badge/bridge"
                  alt="Featured on ScrollLaunch"
                  width="176"
                  height="38"
                  loading="lazy"
                />
              </a>
            </div>
          </div>
          <div className="foot-col">
            <h4>Product</h4>
            <Link to="/features">Features</Link>
            <Link to="/tour">Tour</Link>
            <Link to="/setup">How it works</Link>
          </div>
          <div className="foot-col">
            <h4>Trust</h4>
            <Link to="/security">Security</Link>
            <Link to="/permissions">Permissions</Link>
            {!IS_WAITLIST && <Link to="/compare">Comparison</Link>}
            <Link to="/faq">FAQ</Link>
          </div>
          <div className="foot-col">
            <h4>Compare</h4>
            <a href="/bridge-vs-phone-link">vs Phone Link</a>
            <a href="/bridge-vs-kde-connect">vs KDE Connect</a>
            <a href="/bridge-vs-pushbullet">vs Pushbullet</a>
          </div>
          <div className="foot-col">
            <h4>Get</h4>
            {IS_WAITLIST ? (
              <>
                <Link to={SIGNUP_PATH}>Join the waitlist</Link>
                <Link to="/setup">How it works</Link>
                <a href={`mailto:${SITE.supportEmail}`}>Contact</a>
              </>
            ) : (
              <>
                <a href={SITE.windowsDownloadUrl}>Windows app</a>
                <a href={SITE.playStoreUrl} target="_blank" rel="noreferrer">Android app (Google Play)</a>
                <Link to={SIGNUP_PATH}>All downloads</Link>
                <a href={`mailto:${SITE.supportEmail}`}>Contact</a>
              </>
            )}
          </div>
        </div>
        <div className="foot-base">
          <span>© 2026 Bridge.</span>
          <span style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/delete-account">Delete account</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
