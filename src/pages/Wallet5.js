import { Input } from "antd";
import { TfiDownload } from "react-icons/tfi";
import { Select, Button2, Checkbox } from "../Components";
import { IoIosSearch } from "react-icons/io";
import { CiCirclePlus } from "react-icons/ci";
import { SuccessTag, PendingTag, FailedTag } from "../Components";

import Table from "../Components/table/Table";

const Wallet5 = () => {
  const tableHeaders = [
    <Checkbox />,
    "Date and time",
    "Status",
    "Type",
    "Details",
    "Amount",
    "Currency",
    "Category",
    "Tags",
    "Spill",
  ];

  const tableBody = [
    {
      date_time: "August 21,2022 at 12:00",
      status: <SuccessTag tagName={"SUCCEED"} className={"rounded-1"} />,
      type: "Payout",
      details: "Pay 7,600 USD to Pixel Web USD Account",
      amount: "100",
      currency: "AUD",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      spill: "Lorem",
    },
    {
      date_time: "August 21,2022 at 12:00",
      status: <PendingTag tagName={"PENDING"} className={"rounded-1"} />,
      type: "Deposit",
      details: "Pay 7,600 USD to Pixel Web USD Account",
      amount: "100",
      currency: "AUD",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      spill: "Lorem",
    },
    {
      date_time: "August 21,2022 at 12:00",
      status: <SuccessTag tagName={"SUCCEED"} className={"rounded-1"} />,
      type: "Deposit",
      details: "Pay 7,600 USD to Pixel Web USD Account",
      amount: "100",
      currency: "AUD",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      spill: "Lorem",
    },
    {
      date_time: "August 21,2022 at 12:00",
      status: <SuccessTag tagName={"SUCCEED"} className={"rounded-1"} />,
      type: "Payout",
      details: "Pay 7,600 USD to Pixel Web USD Account",
      amount: "100",
      currency: "AUD",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      spill: "Lorem",
    },
    {
      date_time: "August 21,2022 at 12:00",
      status: <FailedTag tagName={"FAILED"} className={"rounded-1"} />,
      type: "Payout",
      details: "Pay 7,600 USD to Pixel Web USD Account",
      amount: "100",
      currency: "AUD",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      spill: "Lorem",
    },
  ];

  return (
    <>
      <div className="border rounded-4 mt-4  ">
        <div className="d-flex justify-content-between p-3 align-items-center gap-2 flex-wrap">
          <span className="fw-bold fs-5">Transaction History</span>

          <div className="d-flex gap-2 align-items-center flex-wrap justify-content-center justify-content-md-start">
            <Input
              placeholder="Search"
              value={"Search"}
              className="rounded-5 w-25 py-2"
              prefix={<IoIosSearch />}
            />

            <Select
              defaultValue="Currency"
              className="rounded-5 py-2"
              selectStyle={{ width: "150px" }}
            />

            <Select
              defaultValue="Type"
              className="rounded-5 py-2"
              selectStyle={{ width: "120px" }}
            />

            <Button2
              buttonName={"New Transaction"}
              className={"bg-black text-white"}
              divClassName={"gap-1"}
              icon={<CiCirclePlus className="fs-5" />}
            />

            <Button2
              buttonName={"Export"}
              className={"btn-outline-success"}
              divClassName={"gap-1"}
              icon={<TfiDownload className="fs-6" />}
            />
          </div>
        </div>

        <hr className="opacity-25"></hr>
        <div className="p-4 pt-1">
          <Table
            className={"w-100"}
            tableBody={tableBody}
            tableHeaders={tableHeaders}
            WalletTable5={true}
            keyNumber1={4}
            condition1={"col-3"}
            condition2={""}
          />
        </div>
      </div>
    </>
  );
};

export default Wallet5;
