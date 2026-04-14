import React, { useState, useEffect } from "react";
import "./CurrencyConverter.css";

function CurrencyConverter() {
  const [baseCurrency, setBaseCurrency] = useState("USD");
  const [exchangeRate, setExchangeRate] = useState(1);
  const [amount, setAmount] = useState(100);

  
  useEffect(() => {
    
    setTimeout(() => {
      if (baseCurrency === "USD") setExchangeRate(1);
      else if (baseCurrency === "EUR") setExchangeRate(0.92);
      else if (baseCurrency === "INR") setExchangeRate(83);
    }, 1000);
  }, [baseCurrency]);

  return (
    <div>
      <h2>Currency Converter</h2>

      <select
        value={baseCurrency}
        onChange={(e) => setBaseCurrency(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="INR">INR</option>
      </select>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />

      <h3>Converted Amount: {amount * exchangeRate}</h3>
    </div>
  );
}

export default CurrencyConverter;