import {  useRef, useState } from "react";
import "./Transfer.css";

export default function Transfer() {
  return (
    <div className="transfer">
      <div className="topbar">
        <i className="fa-light fa-arrow-left"></i>
        <p>Transfer</p>
      </div>
      <div className="transfer__main">
        <p className="label">Make a transfer</p>
        <div className="input__wrapper">
          <div className="input__item">
            <i className="fa-solid fa-user"></i>
            <input type="text" placeholder="Enter account number" />
          </div>
          <div className="input__item">
            <i className="fa-light fa-building"></i>
            <p>Select bank</p>
          </div>
          <div className="name__verification">
            <i className="fa-solid fa-circle-check"></i>
            <p>Olukoya Samuel</p>
          </div>
          <div className="line"></div>
          <div className="input__item">
            <i className="fa-solid fa-naira-sign"></i>
            <input type="text" placeholder="Enter amount" />
          </div>
          <button className="pay__btn">
            Proceed to pay <i className="fa-light fa-arrow-right"></i>
          </button>
        </div>
      </div>
      <PinDrawer />
    </div>
  );
}
function PinDrawer() {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only keep numbers and max 4 digits
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    const newDigits = value.split("");
    while (newDigits.length < 4) newDigits.push("");
    setDigits(newDigits);
  };

  const handleBoxClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="pin__drawer" onClick={handleBoxClick}>
      <p>Enter Pin</p>
      <div className="pin__input__wrapper">
        {digits.map((d, i) => (
          <div key={i} className="pin__input__container">
            <span>{d ? "•" : ""}</span>
          </div>
        ))}
      </div>

      {/* Hidden input for capturing keyboard events */}
      <input
        type="tel"
        maxLength={4}
        ref={inputRef}
        value={digits.join("")}
        onChange={handleChange}
        className="pin__hidden__input"
      />
    </div>
  );
}
