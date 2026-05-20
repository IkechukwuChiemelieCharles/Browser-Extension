import React, { useState } from "react";

function ActiveToggle({ filter, setFilter, filteredBoxes }) {
  return (
    <main className="mainCont">
      <h1>Extensions List</h1>
      <div className="toggles">
        <div
          className={`all ${filter === "all" ? "clicked" : ""}`}
          onClick={() => {
            setFilter("all");
          }}
        >
          All
        </div>
        <div
          className={`all ${filter === "active" ? "clicked" : ""}`}
          onClick={() => {
            setFilter("active");
          }}
        >
          Active
        </div>
        <div
          className={`all ${filter === "inactive" ? "clicked" : ""}`}
          onClick={() => {
            setFilter("inactive");
          }}
        >
          Inactive
        </div>
      </div>
    </main>
  );
}

export default ActiveToggle;
