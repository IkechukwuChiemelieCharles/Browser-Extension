import Header from "./Components/Header";
import ActiveToggle from "./Components/ActiveToggle";
import Boxes from "./Components/Boxes";
import React, { useState } from "react";

function App() {
  const [filter, setFilter] = useState("all");
  const [boxData, setBoxData] = useState([]);
  // const [extensions, setExtensions] = useState(boxData);

  const filteredBoxes = boxData.filter((box) => {
    if (filter === "active") return box.isActive;
    if (filter === "inactive") return !box.isActive;

    return true;
  });
  return (
    <>
      <div className="container">
        <Header />
        <ActiveToggle
          filter={filter}
          setFilter={setFilter}
          filteredBoxes={filteredBoxes}
        />
        <Boxes
          filter={filter}
          setFilter={setFilter}
          filteredBoxes={filteredBoxes}
          boxData={boxData}
          setBoxData={setBoxData}
        />
      </div>
    </>
  );
}

export default App;

// remve
// sort
// toggle ✅
//theme ✅
