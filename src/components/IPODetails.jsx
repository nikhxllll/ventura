export default function IPODetails({ ipo }) {

  // --- DOWNLOAD FUNCTION ---
  const handleDownload = () => {
    const fileData = JSON.stringify(ipo, null, 2); // pretty JSON format
    const blob = new Blob([fileData], { type: "application/json" });

    // create temporary URL
    const url = URL.createObjectURL(blob);

    // create hidden download link
    const a = document.createElement("a");
    a.href = url;
    a.download = `${ipo.name.replace(/\s+/g, "_")}_details.json`;

    // click link
    a.click();

    // cleanup
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-2">
        Home / IPO / {ipo.name}
      </p>

      <h2 className="text-2xl font-semibold">{ipo.name}</h2>

      {/* Basic Details */}
      <div className="mt-2 text-gray-600 space-y-1">
        <p>Price Range: {ipo.priceRange}</p>
        <p>Date: {ipo.date}</p>
        <p>Lots: {ipo.lots}</p>
      </div>

      {/* Description */}
      <p className="mt-4 text-gray-700">{ipo.description}</p>

      {/* Full Details */}
      <p className="mt-2 text-sm text-gray-500">{ipo.details}</p>

      {/* DOWNLOAD BUTTON */}
      <button
        onClick={handleDownload}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Download JSON
      </button>

    </div>
  );
}
