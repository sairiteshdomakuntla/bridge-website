const FACTS = [
  { title: 'Sign in once', body: 'Continue with Google, then pair with one QR scan.' },
  { title: 'Stays on your Wi-Fi', body: 'Encrypted between your devices. No cloud relay.' },
  { title: 'Two-minute setup', body: 'Install both apps, scan once, done.' },
  { title: 'Free during v1', body: 'Early users keep it free. No ads, no tracking.' },
];

export default function Moments() {
  return (
    <div className="proof" id="moments">
      <ul className="wrap proof-row reveal">
        {FACTS.map((f) => (
          <li key={f.title}>
            <b>{f.title}</b>
            {f.body}
          </li>
        ))}
      </ul>
    </div>
  );
}
