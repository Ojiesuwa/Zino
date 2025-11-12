import type { BankType } from "../pages/Transfer/Transfer";

export const getPreviousTransaction = () => {
  const localRead = localStorage.getItem("trtrtr");
  return localRead ? JSON.parse(localRead) : null;
};

export const addNewTransaction = (transaction: any) => {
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
  let transactionDetails = {
    senderAccountNumber: "10004320952",
    senderBank: "Zino limited liabaility",
    receiverAccountNumber: recepientAccountNumber,
    receiverBankName: recepientBank.name,
    receiverAccountName: recepientName,
    amountTransferred: amount,
    time: Date.now(),
    transactionReference: generateRandomString(22),
  };
  await sleep(100);
  addNewTransaction(transactionDetails);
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
