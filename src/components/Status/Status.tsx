import type { TransactionDetails } from "../../controllers/transaction";
import "./Status.css";
import { useRef } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import ReceiptSvga from "../ReceiptSvga/ReceiptSvga";

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export default function Status({
  transactionDetails,
  onHide,
}: {
  transactionDetails: TransactionDetails;
  onHide: any;
}) {
  const receiptRef = useRef<HTMLDivElement | null>(null);

  const handleDownloadPdf = async () => {
    if (!receiptRef.current) return;

    const canvas = await html2canvas(receiptRef.current, {
      scale: 2,
      useCORS: true,
    });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
    pdf.save("receipt.pdf");
  };

  return (
    <div className="status">
      <div className="topbar" onClick={onHide}>
        <i className="fa-light fa-arrow-left"></i>
      </div>
      <i className="fa-solid fa-circle-check"></i>
      <p className="label">Transfer Successful</p>
      <p className="amount">
        {formatNaira(transactionDetails.amountTransferred)}
      </p>
      <div className="receipt__holder" ref={receiptRef}>
        <ReceiptSvga transaction={transactionDetails} />
      </div>
      <button onClick={handleDownloadPdf}>
        Download Receipt <i className="fa-light fa-arrow-down"></i>
      </button>
    </div>
  );
}
