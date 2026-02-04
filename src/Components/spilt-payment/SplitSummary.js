import MainLayout from "../../layout/MainLayout";
import { Button2, Navbar, Select } from "../index";
import sortIcon from "../../assets/icons/sort-icon.png";
import { DatePicker } from "antd";
import calendarIcon from "../../assets/icons/calendar-icon.png";
import { BellIcon } from "../svg-organizer/SvgOrganizer";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import Table from "../table/Table";
import { useNavigate } from "react-router-dom";

const SplitSummary = () => {
  const navigate = useNavigate();
  const splitSummaryTableHeader = [
    "Date",
    "Category",
    "Tags",
    "Group",
    "Name",
    "People",
    "Paid By",
    "Total",
    "Your...",
    "Group...",
    "Recei...",
    "Paid",
    "Remai...",
    "",
  ];

  const splitSummaryTableBody = [
    {
      date: "01/01/23",
      category: "Travel",
      tags: "Split",
      group: "Family",
      name: "Sam,Samu...",
      people: "4",
      paidBy: "Samran",
      total: 100,
      your: 20,
      groupAmount: 80,
      received: -60,
      remaining: 20,
      paid: 0,
    },
    {
      date: "01/01/23",
      category: "Foods",
      tags: "Split",
      group: "Friend",
      name: "Sam,Samu...",
      people: "3",
      paidBy: "Samran",
      total: 300,
      your: 100,
      groupAmount: 200,
      received: 0,
      remaining: 200,
      paid: 0,
    },
    {
      date: "01/01/23",
      category: "Job",
      tags: "Split",
      group: "Office",
      name: "Sam,Samu...",
      people: "5",
      paidBy: "Samuel",
      total: 3000,
      your: 500,
      groupAmount: 2500,
      received: 0,
      remaining: 0,
      paid: 500,
    },
  ];
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar
            NavName={"Split Payment"}
            divClassName={"w-100"}
            alignMd="end"
          >
            <Select
              defaultValue="Quick Actions"
              className="bg-black text-white rounded-5 change-down-icon-white"
              popupClassName="bg-white text-black"
              selectStyle={{ width: "150px" }}
            />
          </Navbar>

          <div className="container mt-5">
            <div className="row gap-3">
              <div className="d-flex justify-content-between align-items-center flex-wrap flex-md-nowrap gap-2 gap-md-0">
                <span className="fs-5 fw-semibold">Split Summary</span>
                <div className="d-flex gap-2 align-items-center flex-wrap flex-md-nowrap gap-w gap-md-0">
                  <Button2
                    buttonName={"Sort"}
                    className={"border"}
                    divClassName={"gap-2"}
                    icon={<img src={sortIcon} alt="sort" />}
                  />
                  <DatePicker
                    className="rounded-pill w-auto"
                    suffixIcon={<img src={calendarIcon} alt="" />}
                    placeholder="Custom Date"
                  />
                  <Button2
                    buttonName={"Send Reminder"}
                    className={"btn-outline-success"}
                    icon={<BellIcon />}
                    divClassName={"gap-2"}
                    onClick={() => navigate("/reminder")}
                  />
                  <Button2
                    buttonName={"New Group"}
                    className={"btn-dark"}
                    divClassName={"gap-2"}
                    icon={<img src={plusIcon} alt="add" />}
                    onClick={() => navigate("/create-group")}
                  />
                </div>
              </div>

              <div className="col-12">
                <div className="border rounded-3 p-3 px-4">
                  <Table
                    className={"w-100"}
                    tableBody={splitSummaryTableBody}
                    tableHeaders={splitSummaryTableHeader}
                    SplitSummaryTable={true}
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

export default SplitSummary;
