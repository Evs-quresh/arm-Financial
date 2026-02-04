import { useState } from "react";
import MainLayout from "../../layout/MainLayout";
import { Button2, Navbar, Select, ToggleButton } from "../index";

import RequestMoneyCreate from "./RequestMoneyCreate";
import RequestMoneyActive from "./RequestMoneyActive";

const RequestMoney = () => {
  const [selectedComponent, setSelectedComponent] = useState({
    component: <RequestMoneyActive />,
    key: 0,
  });

  const onToggle = (value) => {
    switch (value) {
      case "Active":
        setSelectedComponent({ component: <RequestMoneyActive />, key: 0 });
        break;
      case "Inactive":
        setSelectedComponent(<></>);
        break;
      case "Create":
        setSelectedComponent({ component: <RequestMoneyCreate />, key: 2 });
        break;
      default:
        setSelectedComponent({ component: <RequestMoneyActive />, key: 0 });
    }
  };
  return (
    <MainLayout expand={false}>
      <div>
        <Navbar
          NavName={"Request Money"}
          alignMd="end"
          divClassName={"w-100"}
          align="start"
        >
          {selectedComponent.key === 0 && (
            <Select
              defaultValue="Quick Actions"
              className="bg-black text-white rounded-5 change-down-icon-white"
              popupClassName="bg-white text-black"
              selectStyle={{ width: "150px" }}
            />
          )}
        </Navbar>

        <div className="container mt-5">
          <div className="d-flex flex-column gap-3">
            {selectedComponent.key === 2 && (
              <Select
                defaultValue="Samran Habib-AUD_****45"
                selectStyle={{ width: "22%" }}
                className="bg-light rounded-5"
                popupClassName="bg-White"
              />
            )}
            <div className="d-flex justify-content-between align-items-center">
              <ToggleButton
                options={["Active", "Inactive", "Create"]}
                onChange={(value) => onToggle(value)}
              />
              {selectedComponent.key === 0 ? (
                <Button2
                  buttonName={"Request Payment"}
                  className={"btn-dark"}
                />
              ) : (
                <Select
                  defaultValue="Quick Actions"
                  className="bg-black text-white rounded-5 change-down-icon-white"
                  popupClassName="bg-white text-black"
                  selectStyle={{ width: "150px" }}
                />
              )}
            </div>
          </div>

          {selectedComponent.component}
        </div>
      </div>
    </MainLayout>
  );
};

export default RequestMoney;
