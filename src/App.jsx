import { useState } from "react";
import Header from "./components/Header";
import IPOList from "./components/IPOList";
import IPODetails from "./components/IPODetails";
import { ipoData } from "./data/data";

function App() {
  const [selectedIPO, setSelectedIPO] = useState(null);

  // handle IPO click + mobile scroll behavior
  const handleSelectIPO = (ipo) => {
    setSelectedIPO(ipo);

    // auto-scroll for mobile
    if (window.innerWidth < 768) {
      window.scrollTo({ top: 200, behavior: "smooth" });
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4">

      {/* Top Header */}
      <Header />

      {/* Main Grid Layout (Responsive) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">

        {/* IPO List (left side) */}
        <IPOList 
          data={ipoData} 
          onSelect={handleSelectIPO} 
          selectedIPO={selectedIPO}
        />

        {/* IPO Details (right side) */}
        <IPODetails 
          ipo={selectedIPO || ipoData[0]} 
        />

      </div>
      
    </div>
  );
}

export default App;
