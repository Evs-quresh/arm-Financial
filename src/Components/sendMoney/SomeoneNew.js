import { ToggleButton } from "../index";
import { useState } from "react";
import EmailPhoneCard from "./someone-new/email-phone-card/EmailPhoneCard";
import DomesticTransfer from "./someone-new/domestic-transfer/DomesticTransfer";
import BillPayment from "./someone-new/bill-payment/BillPayment";
import InternationalFundTransfer from "./someone-new/internationalfund-transfer/InternationalFundTransfer";
const SomeoneNew = () => {
  const [selectedComponent, setSelectedComponent] = useState(
    <EmailPhoneCard />
  );

  const onToggle = (value) => {
    switch (value) {
      case "Email/Phone/Card":
        setSelectedComponent(<EmailPhoneCard />);
        break;
      case "Domestic Transfer":
        setSelectedComponent(<DomesticTransfer />);
        break;
      case "Bill Payment":
        setSelectedComponent(<BillPayment />);
        break;
      case "International Transfer":
        setSelectedComponent(<InternationalFundTransfer />);
        break;
      default:
        setSelectedComponent(<EmailPhoneCard />);
    }
  };
  return (
    <div className="row p-3 border justify-content-between rounded-3 mt-3 mx-1">
      <div className="d-flex align-items-center justify-content-center">
        <div className="someone-new-toggle-options-width-control ">
          <ToggleButton
            options={[
              "Email/Phone/Card",
              "Domestic Transfer",
              "Bill Payment",
              "International Transfer",
            ]}
            onChange={(value) => onToggle(value)}
            block={true}
          />
        </div>
      </div>

      {selectedComponent}
    </div>
  );
};

export default SomeoneNew;
