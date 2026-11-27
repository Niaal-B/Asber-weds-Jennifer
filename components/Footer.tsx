import { wedding } from '@/content/wedding';

export function Footer() {
  return (
    <footer className="footer">
      <p>{wedding.groom} &amp; {wedding.bride} · {wedding.dateShort}</p>
      <p className="footer__credit">
        Developed by <a href={wedding.credit.url} target="_blank" rel="noopener noreferrer">{wedding.credit.name}</a>
      </p>
    </footer>
  );
}
