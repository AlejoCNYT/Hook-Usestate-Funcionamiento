import React, { useState } from "react";

// ---- Componente ----
function App() {
  // 10) Variables base
  const priceInitial = 400;
  const listPrice = [100, 200, 300, 500];

  // 11) Estados
  const [ofert, setOfert] = useState(0);
  const [isOn, setIsOn] = useState(false);

  // 12) Lógica de oferta
  const handleOfertPrice = (price) => {
    setOfert(price);
    if (price >= priceInitial - 100) {
      setIsOn(true);   // aceptada
    } else {
      setIsOn(false);  // rechazada
    }
  };

  // 1314) UI
  return (
    <div style={{ padding: 24 }}>
      <h1>ADA Shopping</h1>

      <h2>Laptop</h2>
      <p>Precio {priceInitial}$</p>

      <h3>Ofertar</h3>
      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        {listPrice.map((p) => (
          <button key={p} onClick={() => handleOfertPrice(p)}>
            {p}$
          </button>
        ))}
      </div>

      <p data-testid="result">
        {isOn
          ? `Oferta aceptada con ${ofert}$`
          : `Oferta denegada con ${ofert}$`}
      </p>
    </div>
  );
}

// Exportar de ambas maneras para que el test nunca reciba undefined
export default App;
export { App };
