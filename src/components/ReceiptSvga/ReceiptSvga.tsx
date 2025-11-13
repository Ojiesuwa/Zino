import React, { useEffect, useState } from "react";
import type { TransactionDetails } from "../../controllers/transaction";

export default function ReceiptSvga({
  transaction,
}: {
  transaction: TransactionDetails;
}) {
  const [svgText, setSvgText] = useState("");
  const [svgBase64, setSvgBase64] = useState("");

  console.log(svgText, svgBase64);

  useEffect(() => {
    fetch("/rec2.svg")
      .then((res) => res.text())
      .then((data) => {
        setSvgText(data);

        setSvgBase64(
          `data:image/svg+xml;base64,${btoa(
            unescape(encodeURIComponent(data))
          )}`
        );
      });
  }, []);
  return <img src={svgBase64} alt="" />;
}
