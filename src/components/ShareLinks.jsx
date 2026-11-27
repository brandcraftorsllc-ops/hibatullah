import { useState } from 'react';
import { shareText } from '../data/site.js';

export default function ShareLinks() {
  const [copied, setCopied] = useState(false);
  const url = typeof window === 'undefined' ? '' : window.location.href;
  const shareUrl = encodeURIComponent(url);
  const message = encodeURIComponent(`${shareText} ${url}`);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link to share our mission:', url);
    }
  };

  return (
    <div className="share-links">
      <a href={`https://wa.me/?text=${message}`} target="_blank" rel="noreferrer">WhatsApp</a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noreferrer">Facebook</a>
      <button type="button" onClick={copy}>{copied ? 'Link copied' : 'Copy link'}</button>
    </div>
  );
}
