import IPOCard from "./IPOCard";

export default function IPOList({ data, onSelect }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">IPO List</h2>

      <div className="space-y-3">
        {data.map((ipo) => (
          <IPOCard key={ipo.id} ipo={ipo} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}
