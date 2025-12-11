export default function IPOCard({ ipo, onSelect, isSelected }) {
  return (
    <div
      onClick={() => onSelect(ipo)}
      className={`
        cursor-pointer border p-4 rounded-xl shadow-sm
        hover:shadow-md transition bg-white
        ${isSelected ? "border-blue-600 bg-blue-50" : "border-gray-200"}
      `}
    >
      <h3 className="font-semibold text-lg">{ipo.name}</h3>

      <div className="flex justify-between mt-2 text-sm text-gray-600">
        <p>Date: {ipo.date}</p>
        <p>Lots: {ipo.lots}</p>
      </div>
    </div>
  );
}
