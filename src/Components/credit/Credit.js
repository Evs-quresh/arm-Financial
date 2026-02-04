import { useState } from "react";
import MainLayout from "../../layout/MainLayout";
import { Navbar, Select, ToggleButton } from "../index";
import CreditDetails from "./CreditDetails";
import CreditReportOverview from "./CreditReportOverview";
import FactorImpactingScore from "./FactorImpactingScore";
const Credit = () => {
  const [selectedComponent, setSelectedComponent] = useState(<CreditDetails />);

  const onToggle = (value) => {
    switch (value) {
      case "Credit Details":
        setSelectedComponent(<CreditDetails />);
        break;
      case "Factors Impacting Score":
        setSelectedComponent(<FactorImpactingScore />);
        break;
      case "Credit report Overview":
        setSelectedComponent(<CreditReportOverview />);
        break;
      default:
        setSelectedComponent(<CreditDetails />);
    }
  };
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Credit"} />

          <div className="container mt-5">
            <div className="d-flex justify-content-md-between align-items-center flex-wrap gap-3 justify-content-center">
              <div className="w-75">
                <ToggleButton
                  options={[
                    "Credit Details",
                    "Factors Impacting Score",
                    "Credit report Overview",
                  ]}
                  onChange={(value) => onToggle(value)}
                  block={true}
                />
              </div>
              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>

            {selectedComponent}
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default Credit;
