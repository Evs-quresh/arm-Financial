import { ToggleButton, Select, Button2, Checkbox, SuccessTag } from "../index";
import { DatePicker } from "antd";
import sortIcon from "../../assets/icons/sort-icon.png";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import progressIcon from "../../assets/icons/down arrowIcon.png";
import Table from "../table/Table";

const TransactionHistorySection = () => {
  const options = ["Today", "This Week", "This month"];
  const transactionTableHeader = [
    <Checkbox />,
    "Activity",
    "Date and Time",
    "Amount",
    "Status",
    "Action",
  ];

  const transactionTableBody = [
    {
      activityDetails: {
        name: "Receive Money",
        from: "Savannah Nguyen",
        icon: progressIcon,
      },
      date: "August 21, 2022 at 12:00",
      amount: 200,
      status: <SuccessTag tagName={"SUCCEED"} className={"rounded-2"} />,
    },
    {
      activityDetails: {
        name: "Receive Money",
        from: "Savannah Nguyen",
        icon: progressIcon,
      },
      date: "August 21, 2022 at 12:00",
      amount: 200,
      status: <SuccessTag tagName={"SUCCEED"} className={"rounded-2"} />,
    },
  ];

  return (
    <>
      <div className="p-3">
        <div className="d-flex justify-content-between align-items-center ">
          <h4>Transaction History</h4>
          <h5 className="fw-medium cursor-pointer" style={{ color: "#1BBB6B" }}>
            See all
          </h5>
        </div>

        <div className="d-flex justify-content-between mt-2 flex-wrap gap-3">
          <ToggleButton options={options} />

          <div className="d-flex gap-2 flex-wrap justify-content-center justify-content-md-start">
            <Select
              defaultValue="Wallet Action"
              className="bg-white border  rounded-pill"
              selectStyle={{ width: "26%" }}
            />
            <DatePicker
              className="rounded-4 d-flex .flex-row-reverse"
              placeholder="Custom Date"
            />

            <Button2
              icon={<img src={sortIcon} alt="sort" />}
              buttonName={"Sort"}
              className={"border"}
              divClassName={"gap-2"}
            />

            <Button2
              icon={<img src={plusIcon} alt="add" />}
              buttonName={"New Transaction"}
              divClassName={"gap-2"}
              className={"btn-dark"}
            />
          </div>
        </div>

        {/* Transaction History Table */}
        <div className="mt-3">
          <Table
            tableBody={transactionTableBody}
            tableHeaders={transactionTableHeader}
            className={"w-100"}
            keyNumber1={1}
            TransactionTable={true}
            condition1={"col-5"}
          />
        </div>
      </div>
    </>
  );
};

export default TransactionHistorySection;
