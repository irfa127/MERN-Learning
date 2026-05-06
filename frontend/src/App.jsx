import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import "./index.css";

const App = () => {
  const [value, SetValue] = useState([]);

  async function getProduct() {
    try {
      const res = await fetch("http://localhost:5000");
      const result = await res.json();
      console.log([result]);
      SetValue(result);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <div className="flex gap-20 p-20">
      {value.map((e) => (
        <div key={e.id} className="w-80 border-2 p-10">
          <h1>{e.name}</h1>
          <h1>{e.price}</h1>
          <h1>{e.age}</h1>
          {e.image ? (
            <img src={e.image} className="w-59" alt="" />
          ) : (
            <h1>phot not found</h1>
          )}
        </div>
      ))}
    </div>
  );
};

export default App;
