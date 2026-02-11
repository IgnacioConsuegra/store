import React from "react";

const App = () => {
  return (
    <div className="bg-white border border-stone/20 p-4 rounded-sm shadow-sm hover:shadow-md transition-shadow">
      <img src="..." className="w-full h-64 object-cover filter sepia-[0.2]" />{" "}
      <h3 className="font-serif text-xl text-ink mt-4">Abrigo de Lana Tweed</h3>
      <p className="font-sans text-accent font-bold">$120.00</p>
    </div>
  );
};

export default App;
