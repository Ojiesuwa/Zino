import { useRef, useState } from "react";
import "./Transfer.css";
import { useNavigate } from "react-router-dom";
import Status from "../../components/Status/Status";
import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";
import SelectBank from "../../components/SelectBank/SelectBank";
import { toast } from "react-toastify";
import {
  performTransaction,
  type TransactionDetails,
} from "../../controllers/transaction";

export interface BankType {
  id: number;
  name: string;
  slug: string;
  code: string;
  longcode: string;
  gateway: any;
  pay_with_bank: boolean;
  supports_transfer: boolean;
  available_for_direct_debit: boolean;
  active: boolean;
  country: string;
  currency: string;
  type: string;
  is_deleted: false;
  createdAt: string;
  updatedAt: string;
}

export default function Transfer() {
  const navigate = useNavigate();
  const [selectedBank, setSelectedBank] = useState<BankType | null>(null);
  const [canSelectBank, setCanSelectBank] = useState(false);
  const [resolvingName, setResolvingName] = useState<
    "no-name" | "resolving" | null
  >(null);
  const [resolvedName, setResolvedName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [processedTransaction, setProcessedTransaction] =
    useState<TransactionDetails | null>();

  const canProceed = resolvedName && selectedBank && amount;

  const setAccoutNumberBuffer = (char: string) => {
    setResolvedName("");
    const charLength = accountNumber.length;
    console.log(char, accountNumber);

    if (charLength === 9 && selectedBank) {
      resolveAccount(char, selectedBank as any);
    }
    setAccountNumber(char);
  };

  const resolveAccount = async (
    accountNumber: string,
    selectedBank: BankType
  ) => {
    const url = `http://podiumpal.vercel.app/api/paystack-resolve?bankCode=${selectedBank.code}&accountNumber=${accountNumber}`;

    console.log(selectedBank, accountNumber);

    try {
      setResolvingName("resolving");
      setResolvedName("");
      const res = await fetch(url, { method: "GET" });
      const response = await res.json();
      console.log(response);

      setResolvedName(response.data.account_name);
      setResolvingName(null);
    } catch (error) {
      console.error(error);
      // toast.error("Error resolving name");
      setResolvingName("no-name");
    }
  };

  const handleSelectBank = async (data: any) => {
    setSelectedBank(data);
    setCanSelectBank(false);
    console.log(accountNumber);

    if (accountNumber.length === 10) {
      resolveAccount(accountNumber, data);
    }
  };

  const handleProcessPayment = async () => {
    const transactionDetails = (await performTransaction(
      amount,
      selectedBank as any,
      accountNumber,
      resolvedName
    )) as TransactionDetails;

    setProcessedTransaction(transactionDetails);
  };
  return (
    <div className="transfer fade-left-fast">
      <div className="topbar" onClick={() => navigate("/")}>
        <i className="fa-light fa-arrow-left"></i>
        <p>Transfer</p>
      </div>
      <div className="transfer__main">
        <p className="label">Make a transfer</p>
        <div className="input__wrapper">
          <div className="input__item">
            <i className="fa-solid fa-user"></i>
            <input
              type="text"
              placeholder="Enter account number"
              onChange={(e) => setAccoutNumberBuffer(e.target.value)}
              value={accountNumber}
            />
          </div>
          <div className="input__item" onClick={() => setCanSelectBank(true)}>
            <i className="fa-light fa-building"></i>
            <p>{selectedBank ? selectedBank.name : "Select Bank"}</p>
          </div>
          {resolvedName ? (
            <div className="name__verification">
              <i className="fa-solid fa-circle-check"></i>
              <p>{resolvedName}</p>
            </div>
          ) : resolvingName === "resolving" ? (
            <div className="name__verification loading">
              <Ring
                size="18"
                stroke="2"
                bgOpacity="0"
                speed="2"
                color="black"
              />
              <p>Loading...</p>
            </div>
          ) : resolvingName === "no-name" ? (
            <div className="name__verification error">
              <i className="fa-solid fa-circle-xmark"></i>
              <p>Account non-existent</p>
            </div>
          ) : (
            <></>
          )}
          {/*  */}
          {/*  */}
          {/*  */}
          <div className="line"></div>
          <div className="input__item">
            <i className="fa-solid fa-naira-sign"></i>
            <input
              type="number"
              placeholder="Enter amount"
              onChange={(e) => setAmount(parseInt(e.target.value))}
              value={amount}
            />
          </div>
          <button
            className="pay__btn"
            disabled={!canProceed}
            onClick={handleProcessPayment}
          >
            Proceed to pay <i className="fa-light fa-arrow-right"></i>
          </button>
        </div>
      </div>
      {/* <PinDrawer /> */}
      {processedTransaction && (
        <Status
          transactionDetails={processedTransaction}
          onHide={() => setProcessedTransaction(null)}
        />
      )}
      {canSelectBank && (
        <SelectBank
          onSelectBank={handleSelectBank}
          onHide={() => {
            setCanSelectBank(false);
            setSelectedBank(null);
            setResolvedName("");
          }}
        />
      )}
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
