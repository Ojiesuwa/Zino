import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  return (
    <div className="dashboard fade-right-fast">
      <div className="dashboard__header">
        <div className="top__wrapper">
          <p>Zino</p>

          <div className="action__wrapper">
            <div className="icon__wrapper">
              <i className="fa-solid fa-bell"></i>
            </div>
            <div className="icon__wrapper">
              <i className="fa-solid fa-arrow-right-from-bracket"></i>
            </div>
          </div>
        </div>
        <div className="bottom__wrapper">
          {/* <div className="left">Hi Temidire</div> */}
          <div className="right">
            {/* <i className="fa-solid fa-user"></i> */}
            <p>
              <span>Account Number</span>: 9023426098
            </p>
          </div>
        </div>
      </div>
      <div className="dashboard__main">
        <div className="greeting">
          <h3>Hello Temidire</h3>
          <p>Welcome back to Zino. Enjoy instant transfer for free </p>
        </div>
        <div className="balance__wrapper">
          <div className="label">current balance</div>
          <p>₦50, 000</p>
        </div>
        <div className="account__action__wrapper">
          <div
            className="payment__action__wrapper transfer__btn"
            onClick={() => navigate("/transfer")}
          >
            <p>Make a transfer </p>
            <i className="fa-light fa-arrow-trend-up"></i>
          </div>
          <div
            className="payment__action__wrapper history__btn"
            onClick={() => navigate("/history")}
          >
            <p>Payment History</p>
            <i className="fa-light fa-rectangle-history"></i>
          </div>
        </div>
      </div>
      <div className="dashboard__nav">
        <i className="fa-solid fa-home"></i>
        <i className="fa-solid fa-arrow-trend-up"></i>
        <i className="fa-solid fa-rectangle-history"></i>
        <img
          src="https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg?semt=ais_hybrid&w=740&q=80"
          alt=""
        />
      </div>
    </div>
  );
}
