// Code points copied exactly from the reference (fatha before shadda).
const BASMALA =
  'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ';

/** Basmala in Aref Ruqaa calligraphy (used once, small, in the footer). */
export default function Bismillah({ className = '' }) {
  return (
    <p dir="rtl" lang="ar" className={`bismillah ${className}`}>
      {BASMALA}
    </p>
  );
}
