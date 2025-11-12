import { useNavigate } from "react-router-dom";
import "./History.css";

export default function History() {
  const navigate = useNavigate();
  return (
    <div className="history fade-left-fast">
      {" "}
      <div className="topbar" onClick={() => navigate("/")}>
        <i className="fa-light fa-arrow-left"></i>
        <p>History</p>
      </div>
      <div className="history__main">
        <div className="history__card">
          <div className="icon__wrapper">
            <i className="fa-solid fa-arrow-down-arrow-up"></i>
          </div>
          <div className="transaction__name">
            <div className="name__wrapper">
              <p className="name">Oluwarotimi Temidire</p>
              <p className="status">Successful</p>
            </div>
            <div className="amount__wrapper">
              <p>₦5, 000</p>
            </div>
          </div>
        </div>
        <div className="history__card">
          <div className="icon__wrapper">
            <i className="fa-solid fa-arrow-down-arrow-up"></i>
          </div>
          <div className="transaction__name">
            <div className="name__wrapper">
              <p className="name">Oluwarotimi Temidire</p>
              <p className="status">Successful</p>
            </div>
            <div className="amount__wrapper">
              <p>₦5, 000</p>
            </div>
          </div>
        </div>
        <div className="history__card">
          <div className="icon__wrapper">
            <i className="fa-solid fa-arrow-down-arrow-up"></i>
          </div>
          <div className="transaction__name">
            <div className="name__wrapper">
              <p className="name">Oluwarotimi Temidire</p>
              <p className="status">Successful</p>
            </div>
            <div className="amount__wrapper">
              <p>₦5, 000</p>
            </div>
          </div>
        </div>
        <div className="history__card">
          <div className="icon__wrapper">
            <i className="fa-solid fa-arrow-down-arrow-up"></i>
          </div>
          <div className="transaction__name">
            <div className="name__wrapper">
              <p className="name">Oluwarotimi Temidire</p>
              <p className="status">Successful</p>
            </div>
            <div className="amount__wrapper">
              <p>₦5, 000</p>
            </div>
          </div>
        </div>
        <div className="history__card">
          <div className="icon__wrapper">
            <i className="fa-solid fa-arrow-down-arrow-up"></i>
          </div>
          <div className="transaction__name">
            <div className="name__wrapper">
              <p className="name">Oluwarotimi Temidire</p>
              <p className="status">Successful</p>
            </div>
            <div className="amount__wrapper">
              <p>₦5, 000</p>
            </div>
          </div>
        </div>
        <div className="history__card">
          <div className="icon__wrapper">
            <i className="fa-solid fa-arrow-down-arrow-up"></i>
          </div>
          <div className="transaction__name">
            <div className="name__wrapper">
              <p className="name">Oluwarotimi Temidire</p>
              <p className="status">Successful</p>
            </div>
            <div className="amount__wrapper">
              <p>₦5, 000</p>
            </div>
          </div>
        </div>
        <div className="history__card">
          <div className="icon__wrapper">
            <i className="fa-solid fa-arrow-down-arrow-up"></i>
          </div>
          <div className="transaction__name">
            <div className="name__wrapper">
              <p className="name">Oluwarotimi Temidire</p>
              <p className="status">Successful</p>
            </div>
            <div className="amount__wrapper">
              <p>₦5, 000</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
