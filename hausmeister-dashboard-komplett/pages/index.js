
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dein-Hausmeister-Service</h1>
      <p>Meldungen und Bearbeitungen werden hier angezeigt.</p>
      <Link href="/melden?objekt=HausA" className="text-blue-600 underline mt-4 block">
        Schaden melden für Haus A
      </Link>
    </div>
  );
}
