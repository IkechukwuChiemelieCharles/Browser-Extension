import React, { useEffect, useState } from "react";

function Boxes({ filter, setFilter, filteredBoxes, boxData, setBoxData }) {
  function handleToggle(id) {
    setBoxData((prev) =>
      prev.map((box) =>
        box.id === id ? { ...box, isActive: !box.isActive } : box,
      ),
    );
  }

  useEffect(function () {
    async function boxApi() {
      const res = await fetch("./public/data.json");
      const data = await res.json();
      setBoxData(data);
    }

    boxApi();
  }, []);

  function handleDelete(id) {
    setBoxData((currentBoxes) => currentBoxes.filter((box) => box.id !== id));
  }

  return (
    <div className="boxes">
      {filteredBoxes.map((bd) => (
        <Box
          image={bd.logo}
          title={bd.name}
          text={bd.description}
          key={bd.name}
          toggleActive={bd.isActive}
          onDelete={() => handleDelete(bd.id)}
          // setToggle={setToggle}
          onToggle={() => handleToggle(bd.id)}
        />
      ))}
    </div>
  );
}

export default Boxes;

function Box({ image, title, text, toggleActive, onDelete, onToggle }) {
  const [tog, setTog] = useState(toggleActive);

  return (
    <div className="box">
      <div className="topBox">
        <img src={image} alt="" />

        <div className="textContent">
          <h3> {title} </h3>
          <p>{text}</p>
        </div>
      </div>
      <div className="bottomBox">
        <button className="removeBtn" onClick={onDelete}>
          Remove
        </button>
        <div
          className={`bg ${toggleActive ? "activeToggle" : ""}`}
          onClick={
            // setTog(!tog);
            // console.log("xup")
            onToggle
          }
        >
          <div className="circle"></div>
        </div>
      </div>
    </div>
  );
}
