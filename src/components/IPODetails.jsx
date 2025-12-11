export default function IPODetails({ ipo }) {
  return (
    <div className="border p-4 rounded-lg">
      <h2 className="text-lg font-semibold">{ipo.name}</h2>

      <p className="text-sm text-gray-500 mt-1">Price: {ipo.priceRange}</p>
      <p className="text-sm text-gray-500">Date: {ipo.date}</p>
      <p className="text-sm text-gray-500">Lots: {ipo.lots}</p>

      <p className="mt-3">{ipo.description}</p>
      <p className="text-gray-500 text-sm mt-2">{ipo.details}</p>
    </div>
  );
}
