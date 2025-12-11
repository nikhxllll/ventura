import IPOCard from "./IPOCard";

export default function IPOList({ data, onSelect, selectedIPO }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">

      <h2 className="text-xl font-semibold mb-3">IPO List</h2>

      <div className="space-y-3">
        {data.map((ipo) => (
          <IPOCard 
            key={ipo.id} 
            ipo={ipo} 
            onSelect={onSelect}
            isSelected={selectedIPO?.id === ipo.id}
          />
        ))}
      </div>

    </div>
  );
}
