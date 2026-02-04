import { Checkbox, Select } from "../index";
import Table from "../table/Table";
import { DatePicker } from "antd";
import { SuccessTag, PendingTag, FailedTag } from "../index";

const CardTransaction = ({
  tableName = "Transaction History",
  row = false,
}) => {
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
    },
  ];
  return (
    <>
      <div className={`${!row && "border rounded-3  mt-3"}`}>
        <div className="border-bottom p-4 d-flex justify-content-md-between flex-wrap gap-2 justify-content-center">
          <span className="fs-5 fw-medium">{tableName}</span>

          <div className="d-flex gap-2 align-items-center flex-wrap justify-content-md-start justify-content-center">
            <DatePicker
              placeholder="Date From"
              className="rounded-pill p-2 px-3"
            />
            <DatePicker
              placeholder="Date To"
              className="rounded-pill p-2 px-3"
            />

            <Select
              defaultValue="Status"
              className="rounded-5 py-2"
              selectStyle={{ width: "150px" }}
            />

            <Select
              defaultValue="Currency"
              className="rounded-5 py-2"
              selectStyle={{ width: "150px" }}
            />
          </div>
        </div>

        {/* Table */}
        <div className="p-4 px-5">
          <Table
            className={"w-100"}
            CardTransactionTable={true}
            tableBody={tableBody}
            tableHeaders={tableHeaders}
            keyNumber1={1}
            keyNumber2={4}
            condition1={"col-2"}
            condition2={""}
          />
        </div>
      </div>
    </>
  );
};

export default CardTransaction;
