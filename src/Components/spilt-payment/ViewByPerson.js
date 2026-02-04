import MainLayout from "../../layout/MainLayout";
import { Button2, Checkbox, Navbar, Select } from "../index";
import sortIcon from "../../assets/icons/sort-icon.png";
import { DatePicker } from "antd";
import calendarIcon from "../../assets/icons/calendar-icon.png";
import { BellIcon } from "../svg-organizer/SvgOrganizer";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import circleIcon from "../../assets/icons/Ellipse 81.png";
import Table from "../table/Table";
import { useNavigate } from "react-router-dom";

const ViewByPerson = () => {
  const navigate = useNavigate();

  const viewByPersonTableHeader = [
    <Checkbox />,
    "Group Name",
    "Expenses",
    "Date",
    "Category",
    "Tags",
    "Total",
    "You Paid",
    "You Share",
    "Received",
    "Remaining",
    "",
  ];

  const viewByPersonTableBody = [
    {
      groupdetails: {
        icon: circleIcon,
        name: "My Family",
      },
      expense: "Trip",
      date: "01/01/23",
      category: "Travel",
      tags: "Personal",
      total: 1000,
      youPaid: 1000,
      youShare: 250,
      received: 500,
      remaining: 250,
    },
    {
      groupdetails: {
        icon: circleIcon,
        name: "My Family",
      },
      expense: "Dinner",
      date: "01/01/23",
      category: "Foods",
      tags: "Friend",
      total: 100,
      youPaid: 100,
      youShare: 20,
      received: 60,
      remaining: 20,
    },
    {
      groupdetails: {
        icon: circleIcon,
        name: "Co-Wor...",
      },
      expense: "Party",
      date: "01/01/23",
      category: "Job",
      tags: "Office",
      total: 200,
      youPaid: 200,
      youShare: 50,
      received: 150,
      remaining: 0,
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
              <div className="d-flex justify-content-between align-items-center flex-wrap  flex-md-nowrap gap-2 gap-md-0">
                <span className="fs-5 fw-semibold">View by Person</span>
                <div className="d-flex gap-2 align-items-center flex-wrap flex-md-nowrap gap-2 gap-md-0">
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
                <div className="border rounded-3 p-3 px-5">
                  <Table
                    className={"w-100"}
                    tableBody={viewByPersonTableBody}
                    tableHeaders={viewByPersonTableHeader}
                    ViewByPersonTable={true}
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

export default ViewByPerson;
