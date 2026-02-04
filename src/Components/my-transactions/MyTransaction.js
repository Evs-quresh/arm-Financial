import { Select, Checkbox } from "../index";
import ManageMySpending from "../manage-spending/ManageMySpending";
import plusIcon from "../../assets/icons/plus-icon.png";
import {
  BuildingIcon,
  HeartHandIcon,
  PlaneIcon,
  ShoppingCartIcon,
} from "../svg-organizer/SvgOrganizer";
import circleIcon from "../../assets/icons/Ellipse 81.png";
import { DatePicker } from "antd";
import calendarIcon from "../../assets/icons/calendar-icon.png";
import Table from "../table/Table";

const MyTransaction = () => {
  const cashFlow = [
    {
      name: "Credits",
      color: "#1bbb6b",
      amount: "0",
    },
    {
      name: "Debits",
      color: "#FC555B",
      amount: "-$4,626",
    },
    {
      name: "Net",
      color: "#161616",
      amount: "-$4,626",
    },
  ];

  const bankAccountsDetails = [
    {
      icon: circleIcon,
      name: "Personal Account",
    },
    {
      icon: circleIcon,
      name: "Saving Account",
    },
    {
      icon: circleIcon,
      name: "Standard Checking",
    },
    {
      icon: circleIcon,
      name: "Transactional Account",
    },
  ];

  const creditCardDetails = [
    {
      icon: circleIcon,
      name: "American Express Platinum Edge",
    },
  ];

  const loansDetails = [
    {
      icon: circleIcon,
      name: "Personal loans",
    },
  ];
  const investmentDetails = [
    {
      icon: circleIcon,
      name: "AMP Flexible Super - Super Account",
    },
    {
      icon: circleIcon,
      name: "ANZ Account",
    },
  ];

  const categoryFilter = [
    {
      name: "Rent",
      selected: true,
      icon: <BuildingIcon color="#1bbb6b" />,
    },
    {
      name: "Shopping",
      selected: false,
      icon: <ShoppingCartIcon color="#1bbb6b" />,
    },
    {
      name: "Personal Care",
      selected: false,
      icon: <HeartHandIcon color="#1bbb6b" />,
    },
    {
      name: "Travel",
      selected: false,
      icon: <PlaneIcon color="#1bbb6b" />,
    },
  ];

  const tags = [
    {
      name: "Office Supplies",
      selected: true,
    },
    {
      name: "Reimbursable",
      selected: true,
    },
    {
      name: "Tax Related",
      selected: true,
    },
    {
      name: "Tax Related",
      selected: true,
    },
    {
      name: "Office Supplies",
      selected: true,
    },
    {
      name: "Vacation",
      selected: true,
    },
    {
      name: "Vacation",
      selected: false,
    },
    {
      name: "Tax Related",
      selected: false,
    },
    {
      name: "Office Supplies",
      selected: false,
    },
  ];

  const myTransactionTableHeader = [
    <Checkbox />,
    "Due Date",
    "Bills",
    "Subcategory",
    "As Bill",
    "Amount",
  ];

  const myTransactionTableBody = [
    {
      dueDate: "August 21,2022",
      bill: "Rent With Lov...",
      subCategory: "Rent",
      asBill: "Yes",
      amount: "1,214 AUD",
    },
    {
      dueDate: "August 21,2022",
      bill: "Rent With Lov...",
      subCategory: "Rent",
      asBill: "Yes",
      amount: "1,214 AUD",
    },
    {
      dueDate: "August 21,2022",
      bill: "Rent With Lov...",
      subCategory: "Rent",
      asBill: "No",
      amount: "1,214 AUD",
    },
    {
      dueDate: "August 21,2022",
      bill: "Rent With Lov...",
      subCategory: "Rent",
      asBill: "Yes",
      amount: "1,214 AUD",
    },
    {
      dueDate: "August 21,2022",
      bill: "Rent With Lov...",
      subCategory: "Rent",
      asBill: "No",
      amount: "1,214 AUD",
    },
  ];
  return (
    <>
      <ManageMySpending navName={"My Transaction"}>
        <div className="row mt-3 ">
          <div className="d-flex justify-content-between align-items-center ">
            <span className="fs-5 fw-semibold">Spending Report</span>
            <Select
              defaultValue="Quick Actions"
              className="bg-black text-white rounded-5 change-down-icon-white"
              popupClassName="bg-white text-black"
              selectStyle={{ width: "150px" }}
            />
          </div>

          <div className="col-lg-8 mt-3">
            <div
              className="d-flex flex-column gap-3  border rounded-3"
              style={{ padding: "1rem 2.3rem " }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-semibold fs-5">CashFlow</span>
                <span
                  className="cursor-pointer  fw-semibold"
                  style={{ color: "#1bbb6b" }}
                >
                  Go to my account
                </span>
              </div>

              <div className="d-flex justify-content-md-between align-items-center flex-wrap flex-md-nowrap gap-md-0 gap-3 ">
                <div className="d-flex flex-column  gap-1">
                  <span className="fw-semibold fs-4">2 Account</span>
                  <span
                    className="fs12px fw-medium"
                    style={{ color: "#7d7d7d" }}
                  >
                    6 transaction
                  </span>
                </div>

                <div className="d-flex justify-content-around align-items-center p-3 rounded-3 tag-box-width-control ">
                  {cashFlow.map(({ color, amount, name }) => (
                    <div className="d-flex flex-column gap-1 align-items-center">
                      <span
                        className="fs14px fw-medium"
                        style={{ color: color }}
                      >
                        {amount}
                      </span>
                      <span
                        className="fs12px fw-medium"
                        style={{ color: "#7D7D7D" }}
                      >
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="d-flex flex-column border rounded-3 gap-3 mt-4">
              <div className="d-flex justify-content-between align-items-center p-3 px-4 border-bottom">
                <span className="fs-5 fw-semibold">My Transaction</span>
                <div className="d-flex align-items-center justify-content-end gap-2 w-50">
                  <DatePicker
                    className="rounded-pill w-auto"
                    placeholder="Date From"
                    suffixIcon={<img src={calendarIcon} alt="icon" />}
                  />
                  <DatePicker
                    className="rounded-pill w-auto"
                    placeholder="Date To"
                    suffixIcon={<img src={calendarIcon} alt="icon" />}
                  />
                </div>
              </div>

              <div className="px-4 p-3">
                <Table
                  MyTransactionTable={true}
                  tableBody={myTransactionTableBody}
                  tableHeaders={myTransactionTableHeader}
                  MyTransactionTags={tags}
                  className={"w-100"}
                />
              </div>
            </div>
          </div>

          <div className="col-lg-4 mt-3">
            <div className="d-flex flex-column justify-content-between rounded-3 border  h-100">
              <div className="d-flex flex-column ">
                <div className="d-flex justify-content-between align-items-center p-3">
                  <span className="fs-5 fw-semibold">Filter</span>
                  <span
                    className="fw-medium fs14px cursor-pointer"
                    style={{ color: "#1bbb6b" }}
                  >
                    Reset
                  </span>
                </div>

                {/* Category */}
                <div className="d-flex flex-column gap-2 p-3 border-bottom">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">Category</span>
                    <div className="d-flex gap-2 align-items-center">
                      <span className="fs14px" style={{ color: "#7D7D7D" }}>
                        1 Selected
                      </span>
                      <img
                        src={plusIcon}
                        alt="add"
                        className="cursor-pointer"
                        width={18}
                        height={18}
                      />
                    </div>
                  </div>
                  <div className="d-flex flex-column gap-2">
                    {categoryFilter.map(({ selected, name, icon }) => (
                      <div className="d-flex align-items-center gap-2">
                        <Checkbox defaultChecked={selected} />
                        {icon}
                        <span className="fs12px fw-medium">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SubCategory */}
                <div className="d-flex flex-column gap-2 p-3 border-bottom">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">Subcategory</span>
                    <div className="d-flex gap-2 align-items-center">
                      <span className="fs14px" style={{ color: "#7D7D7D" }}>
                        0 Selected
                      </span>
                      <img
                        src={plusIcon}
                        alt="add"
                        className="cursor-pointer"
                        width={18}
                        height={18}
                      />
                    </div>
                  </div>
                  {/* <div className="d-flex flex-column gap-2">
                    {categoryFilter.map(({ selected, name, icon }) => (
                      <div className="d-flex align-items-center gap-2">
                        <Checkbox defaultChecked={selected} />
                        {icon}
                        <span className="fs12px fw-medium">{name}</span>
                      </div>
                    ))}
                  </div> */}
                </div>

                {/* Description */}
                <div className="d-flex flex-column gap-2 p-3 border-bottom">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">Description</span>

                    <img
                      src={plusIcon}
                      alt="add"
                      className="cursor-pointer"
                      width={18}
                      height={18}
                    />
                  </div>
                </div>

                {/* Tags */}
                <div className="d-flex justify-content-between align-items-center border-bottom p-3">
                  <span className="fw-medium">Tags</span>
                  <div className="d-flex gap-2 align-items-center">
                    <span className="fs14px" style={{ color: "#7D7D7D" }}>
                      0 Selected
                    </span>
                    <img
                      src={plusIcon}
                      alt="add"
                      className="cursor-pointer"
                      width={18}
                      height={18}
                    />
                  </div>
                </div>

                {/* Amount */}
                <div className="d-flex flex-column gap-2 p-3 border-bottom">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">Amount</span>

                    <img
                      src={plusIcon}
                      alt="add"
                      className="cursor-pointer"
                      width={18}
                      height={18}
                    />
                  </div>
                </div>

                {/* Transaction Type */}
                <div className="d-flex flex-column gap-2 p-3 border-bottom">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">Transaction Type</span>

                    <img
                      src={plusIcon}
                      alt="add"
                      className="cursor-pointer"
                      width={18}
                      height={18}
                    />
                  </div>
                </div>

                {/* Accounts */}
                <div className="d-flex flex-column gap-2 p-3 ">
                  <div className="d-flex justify-content-between align-items-center ">
                    <span className="fw-medium">Accounts</span>
                    <div className="d-flex gap-2 align-items-center">
                      <span className="fs14px" style={{ color: "#7D7D7D" }}>
                        7 Selected
                      </span>
                      <img
                        src={plusIcon}
                        alt="add"
                        className="cursor-pointer"
                        width={18}
                        height={18}
                      />
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs14px" style={{ color: "#7d7d7d" }}>
                      Bank Accounts
                    </span>
                    {bankAccountsDetails.map(({ name, icon }, key) => (
                      <div
                        key={key}
                        className="d-flex gap-2 align-items-center"
                      >
                        <Checkbox />
                        <img src={icon} width={20} height={20} alt="icon" />
                        <span className="fs12px fw-medium">{name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs14px" style={{ color: "#7d7d7d" }}>
                      Credit Card
                    </span>
                    {creditCardDetails.map(({ name, icon }, key) => (
                      <div
                        key={key}
                        className="d-flex gap-2 align-items-center"
                      >
                        <Checkbox />
                        <img src={icon} width={20} height={20} alt="icon" />
                        <span className="fs12px fw-medium">{name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs14px" style={{ color: "#7d7d7d" }}>
                      Loans
                    </span>
                    {loansDetails.map(({ name, icon }, key) => (
                      <div
                        key={key}
                        className="d-flex gap-2 align-items-center"
                      >
                        <Checkbox />
                        <img src={icon} width={20} height={20} alt="icon" />
                        <span className="fs12px fw-medium">{name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs14px" style={{ color: "#7d7d7d" }}>
                      Investment
                    </span>
                    {investmentDetails.map(({ name, icon }, key) => (
                      <div
                        key={key}
                        className="d-flex gap-2 align-items-center"
                      >
                        <Checkbox />
                        <img src={icon} width={20} height={20} alt="icon" />
                        <span className="fs12px fw-medium">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ManageMySpending>
    </>
  );
};

export default MyTransaction;
