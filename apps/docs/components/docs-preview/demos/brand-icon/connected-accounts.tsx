"use client";

import { Brand, BrandIcon } from "@cutecode/ui/components/brand-icon";
import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { useState } from "react";
import { brandIconConnectedAccountsStyles } from "./connected-accounts.style";

const accounts = [
  { brand: Brand.X, name: "X", handle: "@priyashah" },
  { brand: Brand.LinkedIn, name: "LinkedIn", handle: "Priya Shah" },
  { brand: Brand.Facebook, name: "Facebook", handle: "Priya Shah" },
];

const styles = brandIconConnectedAccountsStyles();

export function BrandIconConnectedAccounts() {
  const [connectedBrands, setConnectedBrands] = useState([Brand.X]);

  function toggleAccount(brand: Brand) {
    setConnectedBrands((current) =>
      current.includes(brand) ? current.filter((connected) => connected !== brand) : [...current, brand],
    );
  }

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Connected accounts</CardTitle>
        <CardDescription>Sign in with these accounts and post release notes to them.</CardDescription>
      </CardHeader>
      <CardPanel>
        <ul className={styles.list()}>
          {accounts.map((account) => {
            const isConnected = connectedBrands.includes(account.brand);
            return (
              <li className={styles.row()} key={account.brand}>
                <span className={styles.tile()}>
                  <BrandIcon brand={account.brand} className={styles.icon()} />
                </span>
                <span className={styles.body()}>
                  <span className={styles.name()}>{account.name}</span>
                  <span className={styles.status()}>
                    {isConnected ? `Connected as ${account.handle}` : "Not connected"}
                  </span>
                </span>
                <Button
                  aria-label={isConnected ? `Disconnect ${account.name}` : `Connect ${account.name}`}
                  onClick={() => toggleAccount(account.brand)}
                  size="sm"
                  variant={isConnected ? "gray" : "outline"}
                >
                  {isConnected ? "Disconnect" : "Connect"}
                </Button>
              </li>
            );
          })}
        </ul>
      </CardPanel>
    </Card>
  );
}
