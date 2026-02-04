import TotalAvailableBalanceSection from "../Components/dashboard-sections/TotalAvailableBalanceSection";
import QuickActionSection from "../Components/dashboard-sections/QuickActionSection";
import SectionNameSection from "../Components/dashboard-sections/SectionNameSection";
import TransactionHistorySection from "../Components/dashboard-sections/TransactionHistorySection";
import MainLayout from "../layout/MainLayout";
import { Navbar, ToggleButton, Select } from "../Components";

const Dashboard = () => {
  const options = ["Account Overview", "Reporting dashboard"];
  return (
    <>
      <MainLayout>
        <div className="">
          <Navbar NavName={"Dashboard"} divClassName={"w-100"}>
            <ToggleButton options={options} />
            <Select
              defaultValue="Quick Actions"
              className="bg-black text-white rounded-5 change-down-icon-white"
              popupClassName="bg-white text-black"
              selectStyle={{ width: "150px" }}
            />
          </Navbar>

          <div>
            {/* Total Available Balance */}
            <TotalAvailableBalanceSection />

            <div className="row overflow-x-scroll g-0">
              {/* Quick Action */}
              <div className="col-lg-6 ">
                <QuickActionSection />
              </div>
              <div className="col-lg-6 ">
                {/* Section Name */}
                <SectionNameSection />
              </div>
            </div>

            {/* Transaction History */}
            <TransactionHistorySection />
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default Dashboard;
