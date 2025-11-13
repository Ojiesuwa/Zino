import type { BankType } from "../pages/Transfer/Transfer";

export type TransactionDetails = {
  senderAccountNumber: string;
  senderBank: string;
  receiverAccountNumber: string;
  receiverBankName: string;
  receiverAccountName: string;
  amountTransferred: number;
  time: string; // timestamp from Date.now()
  transactionReference: string;
  barCodeBase64?: string;
};

export const getPreviousTransaction = () => {
  const localRead = localStorage.getItem("trtrtr");
  return localRead ? JSON.parse(localRead) : null;
};

export const addNewTransaction = (transaction: TransactionDetails) => {
  const prev = getPreviousTransaction() || [];
  prev.push(transaction);
  localStorage.setItem("trtrtr", JSON.stringify(prev));
  return;
};

export const performTransaction = async (
  amount: number,
  recepientBank: BankType,
  recepientAccountNumber: string,
  recepientName: string
) => {
  const randomId = generateRandomString(22);
  const barCodeRes = await fetch("http://10.10.9.24:8008//fintech/generation", {
    method: "POST",
    body: JSON.stringify({
      api_key: "sgnt-fak-Aw0gBZsHmuaAsYzk0kSrvCliomj8n3YICHQRGn1RANAV5Z6W",
      sender_name: "Oluwarotimi Temidire",
      sender_bank: "Zino limited liabaility",
      receiver_account: recepientAccountNumber,
      receiver_bank: recepientBank,
      receiver_name: recepientName,
      amount: amount,
      time: new Date(Date.now()).toISOString(),
      transaction_reference: randomId,
      format: "png",
    }),
  });

  const binaryFile = barCodeRes.bytes();
  console.log(binaryFile);

  let transactionDetails: TransactionDetails = {
    senderAccountNumber: "10004320952",
    senderBank: "Zino limited liabaility",
    receiverAccountNumber: recepientAccountNumber,
    receiverBankName: recepientBank.name,
    receiverAccountName: recepientName,
    amountTransferred: amount,
    time: new Date(Date.now()).toISOString(),
    transactionReference: randomId,
  };
  console.log(transactionDetails);

  addNewTransaction(transactionDetails);
  console.log("Im done");

  return transactionDetails;
};

export function generateRandomString(length: number): string {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    result += characters[randomIndex];
  }

  return result;
}

const sleep = (dur: number) => {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      resolve;
    }, dur);
  });
};
