import { CiCirclePlus } from "react-icons/ci";
import { TfiDownload } from "react-icons/tfi";
import { Button2, Checkbox, Select } from "../../index";
import Table from "../../table/Table";
import icon1 from "../../../assets/Austrailia.png";
import icon2 from "../../../assets/USA.png";
import icon3 from "../../../assets/Euro.png";
import icon4 from "../../../assets/China.png";
import icon5 from "../../../assets/images/canadaflag.png";

const Summary = () => {
  const tableHeaders = [
    <Checkbox />,
    "Name",
    "Bank Location",
    "Account Number",
    "Status",
    "Currency",
    "Action",
  ];

  const tableBody = [
    {
      currencyData: {
        icon: icon1,
        currencyName: "AUD",
        currencyType: "Austrailian Dollar",
      },
      name: { n1: "North Atlantic-USD", n2: "NORTH ATLANTIC TECHNOLOGY" },
      bankLocation: "Australia",
      accountNumber: "8455582664",
      status: "ACTIVE",
    },
    {
      currencyData: {
        icon: icon2,
        currencyName: "USD",
        currencyType: "United State Dollar",
      },
      name: { n1: "North Atlantic-USD", n2: "NORTH ATLANTIC TECHNOLOGY" },
      bankLocation: "United States",
      accountNumber: "8455582664",
      status: "ACTIVE",
    },
    {
      currencyData: {
        icon: icon3,
        currencyName: "EUR",
        currencyType: "EURO",
      },
      name: { n1: "North Atlantic-USD", n2: "NORTH ATLANTIC TECHNOLOGY" },
      bankLocation: "Europe",
      accountNumber: "8455582664",
      status: "ACTIVE",
    },
    {
      currencyData: {
        icon: icon4,
        currencyName: "CNY",
        currencyType: "Chinese Yuan",
      },
      name: { n1: "North Atlantic-USD", n2: "NORTH ATLANTIC TECHNOLOGY" },
      bankLocation: "China",
      accountNumber: "8455582664",
      status: "ACTIVE",
    },
    {
      currencyData: {
        icon: icon5,
        currencyName: "CAD",
        currencyType: "Canadian Dollar",
      },
      name: { n1: "North Atlantic-USD", n2: "NORTH ATLANTIC TECHNOLOGY" },
      bankLocation: "Canada",
      accountNumber: "8455582664",
      status: "IN USE",
    },
  ];
  return (
    <>
      <div className="border rounded-4 mt-4  ">
        <div className="d-flex justify-content-md-between p-3 align-items-center gap-2 flex-wrap">
          <span className="fw-bold fs-5">Global Account</span>

          <div className="d-flex gap-3 align-items-center flex-wrap justify-content-center justify-content-md-start">
            <Select
              defaultValue="Currency"
              className="rounded-5"
              selectStyle={{ width: "120px" }}
            />
            <Select
              defaultValue="Bank Location"
              className="rounded-5"
              selectStyle={{ width: "150px" }}
            />
            <Select
              defaultValue="Status"
              className="rounded-5"
              selectStyle={{ width: "100px" }}
            />

            <Button2
              className={" btn-outline-success"}
              divClassName={"gap-2"}
              icon={<TfiDownload className="fs-5" color="#1bbb6b" />}
              buttonName={"Export"}
            />
            <Button2
              icon={<CiCirclePlus className="fs-5" />}
              style={{ background: "#000", fontSize: "14px" }}
              divClassName={"gap-2"}
              buttonName={"Create Global Account"}
              className={" text-white "}
            />
          </div>
        </div>

        <hr className="opacity-25"></hr>
        <div className="p-4 pt-1">
          <Table
            tableBody={tableBody}
            tableHeaders={tableHeaders}
            className={"w-100"}
            keyNumber1={1}
            condition1={"col-3"}
            condition2={""}
            WalletTable3={true}
          />
        </div>
      </div>
    </>
  );
};

export default Summary;
