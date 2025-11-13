import { useNavigate } from "react-router-dom";
import "./History.css";
import { useEffect, useState } from "react";
import {
  getPreviousTransaction,
  type TransactionDetails,
} from "../../controllers/transaction";
import Status, { formatNaira } from "../../components/Status/Status";

export default function History() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<TransactionDetails[]>([]);

  const [preview, setPreview] = useState<TransactionDetails | null>();

  useEffect(() => {
    const tr = getPreviousTransaction() as TransactionDetails[];

    if (!tr) return;
    tr.reverse();
    setHistory(tr);
  }, []);

  return (
    <div className="history fade-left-fast">
      {" "}
      <div className="topbar" onClick={() => navigate("/")}>
        <i className="fa-light fa-arrow-left"></i>
        <p>History</p>
      </div>
      <div className="history__main">
        {history.map((data, index) => (
          <div
            className="history__card"
            key={index}
            onClick={() => setPreview(data)}
          >
            <div className="icon__wrapper">
              <i className="fa-solid fa-arrow-down-arrow-up"></i>
            </div>
            <div className="transaction__name">
              <div className="name__wrapper">
                <p className="name">{data.receiverAccountName}</p>
                <p className="rec__status">Successful</p>
              </div>
              <div className="amount__wrapper">
                <p>{formatNaira(data.amountTransferred)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {preview && (
        <Status transactionDetails={preview} onHide={() => setPreview(null)} />
      )}
    </div>
  );
}
