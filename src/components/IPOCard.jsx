export default function IPOCard({ ipo, onSelect }) {
  return (
    <div
      onClick={() => onSelect(ipo)}
      className="cursor-pointer border p-4 rounded-lg hover:shadow-sm transition"
    >
      <h3 className="font-semibold">{ipo.name}</h3>
      <p className="text-sm text-gray-500">Date: {ipo.date}</p>
      <p className="text-sm text-gray-500">Lots: {ipo.lots}</p>
    </div>
  );
}
