import { DatePicker } from "antd";
import { BsSend } from "react-icons/bs";
import { Button2, Select, Checkbox } from "../../index";
import { useNavigate } from "react-router-dom";
import Table from "../../table/Table";

const AccountActivity = () => {
  const navigate = useNavigate();

  const tableHeaders = [
    <Checkbox />,
    "Date and time",
    "Status",
    "Type",
    "Counterparty",
    "Acc Nickname",
    "Account Number",
    "Amount",
  ];

  const tableBody = [
    {
      date_time: "August 21,2022 at 12:00",
      status: "ACTIVE",
      type: "Deposit",
      counterparty: "From NORTH A...",
      accNickName: "NORTH ATLANT...",
      accountNumber: "612614717",
      amount: "22.65 AUD",
    },
    {
      date_time: "August 21,2022 at 12:00",
      status: "ACTIVE",
      type: "Deposit",
      counterparty: "From NORTH A...",
      accNickName: "NORTH ATLANT...",
      accountNumber: "612614717",
      amount: "145.00 AUD",
    },
    {
      date_time: "August 21,2022 at 12:00",
      status: "ACTIVE",
      type: "Deposit",
      counterparty: "From NORTH A...",
      accNickName: "NORTH ATLANT...",
      accountNumber: "612614717",
      amount: "0.00 AUD",
    },
    {
      date_time: "August 21,2022 at 12:00",
      status: "ACTIVE",
      type: "Deposit",
      counterparty: "From NORTH A...",
      accNickName: "NORTH ATLANT...",
      accountNumber: "612614717",
      amount: "45.60 AUD",
    },
    {
      date_time: "August 21,2022 at 12:00",
      status: "IN USE",
      type: "Deposit",
      counterparty: "From NORTH A...",
      accNickName: "NORTH ATLANT...",
      accountNumber: "612614717",
      amount: "145.00 AUD",
    },
  ];
  return (
    <>
      <div className="border rounded-4 mt-4  ">
        <div className="d-flex justify-content-between p-3 align-items-center gap-2 flex-wrap">
          <span className="fw-bold fs-5">Account Activity</span>

          <div className="d-flex gap-2 align-items-center flex-wrap justify-content-md-start justify-content-center">
            <DatePicker className="rounded-4" placeholder="Date from" />

            <DatePicker className="rounded-4" placeholder="Date To" />
            <Select
              defaultValue="Type"
              className="rounded-5"
              selectStyle={{ width: "120px" }}
            />
            <Select
              defaultValue="Status"
              className="rounded-5"
              selectStyle={{ width: "120px" }}
            />

            <Button2
              icon={<BsSend className="fs-6" />}
              style={{ background: "#000", fontSize: "14px" }}
              divClassName={"gap-2"}
              buttonName={"Send Money"}
              className={" text-white "}
              onClick={() => navigate("/new-transfer")}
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
            condition1={"col-2"}
            condition2={""}
            WalletTable4={true}
          />
        </div>
      </div>
    </>
  );
};

export default AccountActivity;
