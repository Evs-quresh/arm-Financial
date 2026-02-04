import { Navbar, ToggleButton, Select, Button2 } from "../Components";
import { CiCirclePlus } from "react-icons/ci";
import { Input } from "antd";
import { IoIosSearch } from "react-icons/io";
import MainLayout from "../layout/MainLayout";

import { useState } from "react";
import CardsCompanyEmployes from "../Components/cards/CardsCompanyEmployes";
import CardSetting from "../Components/cards/CardSetting";

import CardTransaction from "../Components/cards/CardTransaction";

const Card = () => {
  const [selectedComponent, setSelectedComponent] = useState([
    <CardsCompanyEmployes />,
    "Summary",
  ]);

  const onToggle = (value) => {
    switch (value) {
      case "Summary":
        setSelectedComponent([<CardsCompanyEmployes />, "Summary"]);
        break;
      case "Transactions":
        setSelectedComponent([<CardTransaction />, "Transactions"]);
        break;
      case "Settings":
        setSelectedComponent([<CardSetting />, "Settings"]);
        break;
      default:
        setSelectedComponent([<CardsCompanyEmployes />, "Summary"]);
    }
  };

  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Cards"} />

          <div className="container mt-5">
            <div className="d-flex justify-content-md-between gap-2 p-0 flex-wrap justify-content-center">
              <ToggleButton
                options={["Summary", "Transactions", "Settings"]}
                onChange={(value) => onToggle(value)}
              />

              <div className="d-flex gap-3">
                {selectedComponent[1] !== "Summary" && (
                  <Select
                    defaultValue="Select Card"
                    className="rounded-pill "
                  />
                )}
                <Select
                  defaultValue="Quick Actions"
                  className="bg-black text-white rounded-5 change-down-icon-white"
                  popupClassName="bg-white text-black"
                  selectStyle={{ width: "150px" }}
                />
              </div>
            </div>

            {selectedComponent[0]}
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default Card;
