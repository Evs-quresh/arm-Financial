import ManageMySpending from "../ManageMySpending";
import { Button1, Checkbox, Select } from "../../index";
import Table from "../../table/Table";
const AddBillers = () => {
  const addBillerTableHeader = [
    <Checkbox />,
    "Biller Name",
    "Category",
    "Tags",
    "Frequency",
    "Next Due Date",
    "Amount",
    "Payment Method",
  ];

  const addBillerTableBody = [
    {
      billerName: "Red Cross...",
      category: "Deposit",
      tags: ["Tag1", "Tag2"],
      frequency: "Semianually",
      nextDueDate: "05/07/2020",
      amount: "AUD 60",
      paymentMethod: "Manual Payment",
    },
    {
      billerName: "Red Cross...",
      category: "Entertainment $ Recreation",
      tags: ["Tag1", "Tag2"],
      frequency: "Semianually",
      nextDueDate: "05/07/2020",
      amount: "AUD 60",
      paymentMethod: "Direct Credit",
    },
    {
      billerName: "Red Cross...",
      category: "Gym & Fitness",
      tags: ["Tag1", "Tag2"],
      frequency: "Semianually",
      nextDueDate: "05/07/2020",
      amount: "AUD 60",
      paymentMethod: "Direct Debit",
    },
    {
      billerName: "Red Cross...",
      category: "Petrol & Car Expense",
      tags: ["Tag1", "Tag2"],
      frequency: "Semianually",
      nextDueDate: "05/07/2020",
      amount: "AUD 60",
      paymentMethod: "Manual Payment",
    },
    {
      billerName: "Red Cross...",
      category: "Income Protection",
      tags: ["Tag1", "Tag2"],
      frequency: "Semianually",
      nextDueDate: "05/07/2020",
      amount: "AUD 60",
      paymentMethod: "Direct Debit",
    },
    {
      billerName: "Red Cross...",
      category: "Petrol & Car Expense",
      tags: ["Tag1", "Tag2"],
      frequency: "Semianually",
      nextDueDate: "05/07/2020",
      amount: "AUD 60",
      paymentMethod: "Manual Payment",
    },
  ];
  return (
    <>
      <ManageMySpending navName={"Manage My Spending"}>
        <div className="d-flex flex-column gap-3 mt-3">
          <div>
            <Select
              defaultValue="Samran Habib-AUD_****45"
              className="bg-light rounded-5 w-auto"
              popupClassName="bg-White"
            />
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <span className="fs-5 fw-semibold">My Bills</span>
            <Select
              defaultValue="Quick Actions"
              className="bg-black text-white rounded-5 change-down-icon-white"
              popupClassName="bg-white text-black"
              selectStyle={{ width: "150px" }}
            />
          </div>

          <div className="d-flex flex-column gap-3 border rounded-3">
            <div className="d-flex justify-content-md-between justify-content-center p-3 border-bottom align-items-center flex-wrap flex-md-nowrap">
              <span className="fs-5 fw-semibold">Add Billers</span>
              <div className="d-flex gap-md-2 align-items-center gap-3  flex-wrap flex-md-nowrap justify-content-center justify-content-md-start">
                <span className="fs14px ">
                  Select the transaction we have found or
                </span>
                <Button1
                  buttonName={"Add Manual Biller"}
                  className={"btn-dark"}
                />
              </div>
            </div>

            <div className="px-4 p-3">
              <Table
                AddBillersTable={true}
                tableHeaders={addBillerTableHeader}
                tableBody={addBillerTableBody}
              />
            </div>

            <div className="d-flex justify-content-md-end align-items-center gap-2 p-3 px-5 justify-content-between">
              <Button1 buttonName={"Cancel"} className={"btn-outline-danger"} />
              <Button1 buttonName={"Add Billers"} className={"btn-dark"} />
            </div>
          </div>
        </div>
      </ManageMySpending>
      ;
    </>
  );
};

export default AddBillers;
