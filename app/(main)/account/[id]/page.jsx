import { getAccountWithTransactions } from "@/actions/account";
import { parse } from "date-fns";
import { notFound } from "next/navigation";
import React from "react";

const AccountPage = async ({ params }) => {
  const accountData = await getAccountWithTransactions(params.id);
  if (!accountData) {
    notFound();
  }

  const { transactions, ...account } = accountData;

  return (
    <div>
      <div>
        <h1>{account.name}</h1>
        <p>
          {account.type.charAt(0) + account.type.slice(1).toLowerCase()} Account
        </p>
      </div>
      <div>${parseFloat(account.balance).toFixed(2)}</div>
      <p>{account._count.transactions} Transaction</p>
    </div>
  );
};

export default AccountPage;
