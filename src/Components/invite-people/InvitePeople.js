import { useState } from "react";
import MainLayout from "../../layout/MainLayout";
import { Navbar, Select, ToggleButton } from "../index";
import ReferralCenter from "./ReferralCenter";
import MyInvites from "./MyInvites";

const InvitePeople = () => {
  const [selectedComponent, setSelectedComponent] = useState(
    <ReferralCenter />
  );

  const onToggle = (value) => {
    switch (value) {
      case "Referral Center":
        setSelectedComponent(<ReferralCenter />);
        break;

      case "My Invites":
        setSelectedComponent(<MyInvites />);
        break;

      default:
        setSelectedComponent(<ReferralCenter />);
    }
  };
  return (
    <MainLayout expand={false}>
      <div>
        <Navbar NavName={"Invite People"} />

        <div className="container mt-5">
          <div className="d-flex justify-content-between align-items-center">
            <ToggleButton
              options={["Referral Center", "My Invites"]}
              onChange={(value) => onToggle(value)}
            />
            <Select
              defaultValue="Quick Actions"
              className="bg-black text-white rounded-5 change-down-icon-white"
              popupClassName="bg-white text-black"
              selectStyle={{ width: "150px" }}
            />
          </div>

          <div className="row border rounded-3 justify-content-between p-3 mx-1 mt-3">
            {selectedComponent}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default InvitePeople;
