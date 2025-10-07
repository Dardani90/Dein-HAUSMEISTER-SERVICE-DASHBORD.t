
import { useState } from 'react';

export default function Melden() {
  const [name, setName] = useState("");
  const [beschreibung, setBeschreibung] = useState("");
  const [foto, setFoto] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Meldung gesendet!");
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <h2 className="text-xl font-semibold">Schaden melden</h2>
      <input placeholder="Name des Melders" value={name} onChange={e => setName(e.target.value)} className="border p-2 w-full" required />
      <textarea placeholder="Beschreibung" value={beschreibung} onChange={e => setBeschreibung(e.target.value)} className="border p-2 w-full" required />
      <input type="file" accept="image/*" onChange={e => setFoto(e.target.files[0])} className="w-full" />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Senden</button>
    </form>
  );
}
