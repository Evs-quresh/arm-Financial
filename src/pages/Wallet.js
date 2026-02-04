import React, { useEffect, useState } from "react";
import MainLayout from "../layout/MainLayout";
import { Navbar, Select } from "../Components";
import ViewCurrency from "../Components/wallet/view-by-currency/ViewCurrency";
import ViewAccount from "../Components/wallet/view-by-account/ViewAccount";

const Wallet = () => {
  const [selectedValue, setSelectedValue] = useState("");

  const [currencyToggleValue, setCurrencyToggleValue] = useState(true);
  const options = [
    { name: "View by : Currency", value: "currency" },
    { name: "View by : Account", value: "account" },
  ];

  const onValueSelect = (e) => {
    setSelectedValue(e.target.value);
  };

  const getValue = (value) => {
    setCurrencyToggleValue(value);
  };
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Wallet"}>
            {currencyToggleValue && (
              <Select
                defaultValue="View by :"
                className="rounded-5"
                options={options}
                onChange={(e) => onValueSelect(e)}
              />
            )}
          </Navbar>

          <div className="container mt-5">
            {selectedValue === "account" ? (
              <ViewAccount />
            ) : (
              <ViewCurrency table={selectedValue} getValue={getValue} />
            )}
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default Wallet;
