// Code points copied exactly from the reference (fatha before shadda).
const BASMALA =
  'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ';

/** Basmala in Aref Ruqaa calligraphy. tone: gold | cream | forest */
export default function Bismillah({ className = '', tone = 'gold' }) {
  return (
    <p dir="rtl" lang="ar" className={`bismillah bismillah--${tone} ${className}`}>
      {BASMALA}
    </p>
  );
}
