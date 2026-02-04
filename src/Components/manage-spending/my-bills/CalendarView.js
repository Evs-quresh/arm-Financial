import MainLayout from "../../../layout/MainLayout";
import { Button1, Navbar, Select, ToggleButton } from "../../index";
import listIcon from "../../../assets/icons/list-icon.png";
import calendarIcon from "../../../assets/icons/calendar-icon.png";
import rightArrow from "../../../assets/icons/chevron-right.png";
import doubleRightArrow from "../../../assets/icons/chevron-right-double.png";
import leftArrow from "../../../assets/icons/chevron-left.png";
import doubleLeftArrow from "../../../assets/icons/chevron-left-double.png";
import { useState } from "react";
import { Link } from "react-router-dom";

const CalendarView = () => {
  const [selectedCalendar, setSelectedCalendar] =
    useState("All Bills Calendar");
  const onToggle = (value) => {
    switch (value) {
      case "All Bills":
        setSelectedCalendar(`${value} Calendar`);
        break;
      case "Today":
        setSelectedCalendar(`${value} Calendar`);
        break;
      case "Weekly":
        setSelectedCalendar(`${value} Calendar`);
        break;
      case "Fortnightly":
        setSelectedCalendar(`${value} Calendar`);
        break;
      case "Montly":
        setSelectedCalendar(`${value} Calendar`);
        break;
      case "Quarterly":
        setSelectedCalendar(`${value} Calendar`);
        break;
      case "Annually":
        setSelectedCalendar(`${value} Calendar`);
        break;
      default:
        setSelectedCalendar("All Bills Calendar");
    }
  };
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Manage My Spending"} />

          <div className="container mt-5">
            <div className="d-flex flex-column gap-3">
              <div className="d-flex justify-content-between align-items-center">
                <span className="fs-5 fw-semibold">My Bills</span>
                <div className="d-flex align-items-center gap-2 ">
                  <Select
                    defaultValue="Quick Actions"
                    className="bg-black text-white rounded-5 change-down-icon-white"
                    popupClassName="bg-white text-black"
                    selectStyle={{ width: "150px" }}
                  />
                  <ToggleButton
                    defaultValue={"Calendar"}
                    options={[
                      {
                        value: "List",
                        icon: (
                          <Link to={"/biller"}>
                            <img src={listIcon} alt="list" />
                          </Link>
                        ),
                      },
                      {
                        value: "Calendar",
                        icon: <img src={calendarIcon} alt="calendar" />,
                      },
                    ]}
                  />
                </div>
              </div>

              <div className="d-flex flex-column gap-3 border rounded-3">
                <div className="d-flex justify-content-between p-3 px-5 border-bottom align-items-center flex-wrap gap-2">
                  <div className="d-flex gap-3 align-items-center">
                    <span className="fs-5 fw-semibold ">All Bills</span>

                    <div className="d-flex gap-2 align-items-center align-self-end">
                      <img
                        src={doubleRightArrow}
                        alt="doubleRight"
                        className="cursor-pointer"
                      />
                      <img
                        src={rightArrow}
                        alt="right"
                        className="cursor-pointer"
                      />
                      <img
                        src={leftArrow}
                        alt="left"
                        className="cursor-pointer"
                      />
                      <img
                        src={doubleLeftArrow}
                        alt="double"
                        className="cursor-pointer"
                      />
                    </div>
                  </div>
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
                      onChange={(value) => onToggle(value)}
                      block={true}
                    />
                  </div>
                </div>

                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{ height: "50vh" }}
                >
                  <span className="fs-3">{selectedCalendar}</span>
                </div>

                {selectedCalendar === "All Bills Calendar" && (
                  <div className="d-flex justify-content-end align-items-center gap-2 p-3 px-5">
                    <Button1
                      buttonName={"Back to My Bills"}
                      className={"border"}
                    />
                    <Button1
                      buttonName={"Add Billers"}
                      className={"btn-dark"}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default CalendarView;
