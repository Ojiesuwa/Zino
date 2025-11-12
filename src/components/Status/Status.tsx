import "./Status.css";

export default function Status() {
  return (
    <div className="status">
      <div className="topbar">
        <i className="fa-light fa-arrow-left"></i>
      </div>
      <i className="fa-solid fa-circle-check"></i>
      <p className="label">Transfer Successful</p>
      <p className="amount">₦50, 000</p>
      <div className="receipt__holder"></div>
      <button>
        Download Receipt <i className="fa-light fa-arrow-down"></i>
      </button>
    </div>
  );
}
