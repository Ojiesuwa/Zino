import "./History.css";

export default function History() {
  return (
    <div className="history">
      {" "}
      <div className="topbar">
        <i className="fa-light fa-arrow-left"></i>
        <p>History</p>
      </div>
      <div className="history__main">
        <div className="history__card"></div>
      </div>
    </div>
  );
}
