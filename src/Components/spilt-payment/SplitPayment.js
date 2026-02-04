import { useState } from "react";
import MainLayout from "../../layout/MainLayout";
import { Button2, Navbar, Select, ToggleButton } from "../index";
import plusIcon from "../../assets/icons/plus.png";
import { DatePicker } from "antd";
import recieptCheckIcon from "../../assets/icons/reciept-check.png";
import AllGroups from "./AllGroups";
import ExpensesDetails from "./ExpensesDetails";
import AllExpenses from "./AllExpenses";
import { useNavigate } from "react-router-dom";
import plusWhiteIcon from "../../assets/icons/plus-circle-white.png";

const SplitPayment = () => {
  const [selectedComponent, setSelectedComponent] = useState({
    value: "All Groups",
    component: <AllGroups />,
  });

  const navigate = useNavigate();

  const onToggle = (value) => {
    switch (value) {
      case "All Groups":
        setSelectedComponent({ value: value, component: <AllGroups /> });
        break;
      case "All Expenses":
        setSelectedComponent({ value: value, component: <AllExpenses /> });
        break;
      case "Expenses Details":
        setSelectedComponent({
          value: value,
          component: <ExpensesDetails />,
        });
        break;
      default:
        setSelectedComponent({ value: "All Groups", component: <AllGroups /> });
    }
  };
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
            <div className="row">
              <div className="d-flex align-items-center justify-content-md-between justify-content-center flex-wrap flex-md-nowrap gap-md-0 gap-3">
                <ToggleButton
                  options={["All Groups", "All Expenses", "Expenses Details"]}
                  onChange={(value) => onToggle(value)}
                />

                <div className="d-flex gap-2 align-items-center flex-md-wrap flex-wrap justify-content-center">
                  {selectedComponent.value === "All Expenses" && (
                    <DatePicker
                      className="rounded-pill"
                      placeholder="Custom Date"
                    />
                  )}

                  {!(selectedComponent.value === "Expenses Details") && (
                    <Button2
                      buttonName={"Add Expenses"}
                      icon={
                        <img
                          src={
                            selectedComponent.value === "All Groups"
                              ? plusIcon
                              : plusWhiteIcon
                          }
                          alt="add"
                        />
                      }
                      onClick={() => navigate("/add-expenses")}
                      className={
                        selectedComponent.value === "All Groups"
                          ? "btn-outline-success"
                          : "btn-dark"
                      }
                      divClassName={"gap-2"}
                    />
                  )}

                  {!(selectedComponent.value === "All Expenses") && (
                    <Button2
                      buttonName={"New Group"}
                      icon={<img src={plusWhiteIcon} alt="add" />}
                      className={"btn-dark "}
                      divClassName={"gap-2"}
                      onClick={() => navigate("/create-group")}
                    />
                  )}

                  {selectedComponent.value === "All Expenses" && (
                    <Button2
                      buttonName={"Settle Up"}
                      icon={<img src={recieptCheckIcon} alt="" />}
                      className={"btn-outline-success "}
                      divClassName={"gap-2"}
                      onClick={() => navigate("/settleup")}
                    />
                  )}
                </div>
              </div>

              {selectedComponent.component}
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default SplitPayment;
