import { useEffect, useState } from "react";
import "./SelectBank.css";
import { toast } from "react-toastify";

export default function SelectBank({onSelectBank, onHide}:{onSelectBank: any, onHide:any}) {
  interface BankType {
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

  const [banks, setBanks] = useState<BankType[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch banks only once when the component mounts
  useEffect(() => {
    fetch("https://api.paystack.co/bank")
      .then((res) => res.json())
      .then((data) => setBanks(data.data))
      .catch((err) => {
        toast.error("Error fetching banks");
        console.error(err);
      });
  }, []);

  // Filter banks based on search term
  const filteredBanks = banks.filter((bank) =>
    bank.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="select__bank fade-fast">
      <div className="topbar" onClick={onHide}>
        <i className="fa-light fa-arrow-left"></i>
        <p>Select bank</p>
      </div>

      <div className="search__bar">
        <i className="fa-light fa-search"></i>
        <input
          type="text"
          placeholder="Search for bank"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bank__list">
        {filteredBanks.length > 0 ? (
          filteredBanks.map((data) => (
            <div className="bank__item" key={data.id} onClick={()=>onSelectBank(data)}>
              <div className="icon__wrapper">
                <i className="fa-solid fa-building-columns"></i>
              </div>
              <p>{data.name}</p>
            </div>
          ))
        ) : (
          <p className="no__result">No banks found</p>
        )}
      </div>
    </div>
  );
}
