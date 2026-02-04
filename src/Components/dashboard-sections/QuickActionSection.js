import QuickActionCard from "../quickactioncard/QuickActionCard";
import beneficaryIcon from "../../assets/icons/beneficary-Icon.png";
import currencyIcon from "../../assets/icons/currency-icon.png";
import newWalletIcon from "../../assets/icons/wallet-icon.png";
import transferIcon from "../../assets/icons/transfer-icon.png";
import receiveMoneyIcon from "../../assets/icons/receive-money-icon.png";
import sendMoneyIcon from "../../assets/icons/send-money-icon.png";
import splitBillIcon from "../../assets/icons/split-bills-icon.png";
import fundTransferIcon from "../../assets/icons/fund-transfer-icon.png";

const QuickActionSection = () => {
  const quickActionDetails = [
    { name: "New beneficiary", icon: beneficaryIcon },
    { name: "Add new wallet", icon: newWalletIcon },
    { name: "Receive money", icon: receiveMoneyIcon },
    { name: "Split bills", icon: splitBillIcon },
    { name: "New currency conversion", icon: currencyIcon },
    { name: "Local fund transfer", icon: transferIcon },
    { name: "Send money to a phone or email", icon: sendMoneyIcon },
    { name: "International fund transfer", icon: fundTransferIcon },
  ];

  return (
    <div className=" py-3 h-100 d-flex flex-column">
      <h4 className="my-3 px-4">Quick Action</h4>

      <div className="d-flex  flex-md-wrap flex-nowrap justify-content-md-center  overflow-y-scroll px-3 px-md-0 gap-3">
        {quickActionDetails.map(({ name, icon }) => {
          return <QuickActionCard name={name} icon={icon} />;
        })}
      </div>
    </div>
  );
};

export default QuickActionSection;
