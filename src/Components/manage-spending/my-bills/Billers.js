import MainLayout from "../../../layout/MainLayout";
import {
  Button1,
  Button2,
  Navbar,
  Select,
  Checkbox,
  ToggleButton,
} from "../../index";
import plusIcon from "../../../assets/icons/plus.png";
import Table from "../../table/Table";
import calendarIcon from "../../../assets/icons/calendar-icon.png";
import sortIcon from "../../../assets/icons/sort-icon.png";
import listIcon from "../../../assets/icons/list-icon.png";
import { DatePicker } from "antd";
import { Link } from "react-router-dom";

const Billers = () => {
  const billerTableHeader = [
    <Checkbox />,
    "Bills",
    "Category",
    "Tags",
    "Payment Method",
    "Frequency",
    "Date",
    "Paid",
    "Amount",
  ];

  const billerTableBody = [
    {
      bill: "Pay Any...",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      paymentMethod: "Manual Payment",
      frequency: "Monthly",
      date: "05/07/2020",
      paid: true,
      amount: "1,214 AUD",
    },
    {
      bill: "Lebara",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      paymentMethod: "Direct Credit",
      frequency: "Monthly",
      date: "05/07/2020",
      paid: false,
      amount: "1,214 AUD",
    },
    {
      bill: "Pay Any...",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      paymentMethod: "Direct Debit",
      frequency: "Monthly",
      date: "05/07/2020",
      paid: true,
      amount: "1,214 AUD",
    },
    {
      bill: "Pay Any...",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      paymentMethod: "Manual Payment",
      frequency: "Monthly",
      date: "05/07/2020",
      paid: true,
      amount: "1,214 AUD",
    },
    {
      bill: "Lebara",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      paymentMethod: "Direct Debit",
      frequency: "Monthly",
      date: "05/07/2020",
      paid: false,
      amount: "1,214 AUD",
    },
  ];

  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Manage My Spending"} />
          <div className="container mt-5">
            <div className="d-flex flex-column gap-3">
              <div>
                <Select
                  defaultValue="Samran Habib-AUD_****45"
                  className="bg-light rounded-5 w-auto"
                  popupClassName="bg-White"
                />
              </div>

              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                <span className="fs-5 fw-semibold">My Bills</span>
                <div className="d-flex align-items-center gap-2 flex-wrap ">
                  <Button1
                    className="border"
                    buttonName={"Request New Biller"}
                  />
                  <Button1
                    className="border"
                    buttonName={"Configure Reminder"}
                  />
                  <Button1 className="border" buttonName={"View All Billers"} />
                  <Button2
                    className={"btn-outline-success"}
                    icon={<img src={plusIcon} alt="add" />}
                    buttonName={"Add New Biller"}
                    divClassName={"gap-2"}
                  />
                  <Select
                    defaultValue="Quick Actions"
                    className="bg-black text-white rounded-5 change-down-icon-white"
                    popupClassName="bg-white text-black"
                    selectStyle={{ width: "150px" }}
                  />
                </div>
              </div>

              <div className="d-flex flex-column gap-3 border rounded-3">
                <div className="d-flex justify-content-md-between p-3 gap-2 px-5 border-bottom align-items-center flex-wrap justify-content-center">
                  <div style={{ width: "60%" }}>
                    <ToggleButton
                      options={[
                        "All Bills",
                        "Today",
                        "Weekly",
                        "Fortnightly",
                        "Montly",
                        "Quarterly",
                        "Annually",
                      ]}
                      block={true}
                    />
                  </div>
                  <div className="d-flex gap-2 align-items-center">
                    <Button2
                      buttonName={"Sort"}
                      icon={<img src={sortIcon} alt="sort" />}
                      className={"border"}
                      divClassName={"gap-2"}
                    />
                    <DatePicker
                      suffixIcon={<img src={calendarIcon} alt="sort" />}
                      className="rounded-pill"
                      placeholder="March 2023"
                    />
                    <ToggleButton
                      defaultValue={"List"}
                      options={[
                        {
                          value: "List",
                          icon: <img src={listIcon} alt="list" />,
                        },
                        {
                          value: "Calendar",
                          icon: (
                            <Link to={"/biller-calendarview"}>
                              <img src={calendarIcon} alt="calendar" />
                            </Link>
                          ),
                        },
                      ]}
                    />
                  </div>
                </div>

                <div className="px-4 p-3">
                  <Table
                    BillersTable={true}
                    tableHeaders={billerTableHeader}
                    tableBody={billerTableBody}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default Billers;
