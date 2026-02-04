import MainLayout from "../../layout/MainLayout";
import { Navbar, Select, ToggleButton } from "../index";
import rightArrow from "../../assets/icons/chevron-right.png";
import doubleRightArrow from "../../assets/icons/chevron-right-double.png";
import leftArrow from "../../assets/icons/chevron-left.png";
import doubleLeftArrow from "../../assets/icons/chevron-left-double.png";

const ManageMySpending = ({ navName, children, showQuickAction = false }) => {
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={navName} divClassName={"w-100"} alignMd="end">
            {showQuickAction && (
              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            )}
          </Navbar>

          <div className="container mt-5">
            <div className="d-flex justify-content-md-between justify-content-center align-items-center flex-wrap flex-md-nowrap ">
              <div className="d-flex gap-3 align-items-center">
                <span className="fs-5 fw-semibold ">February</span>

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
                  <img src={leftArrow} alt="left" className="cursor-pointer" />
                  <img
                    src={doubleLeftArrow}
                    alt="double"
                    className="cursor-pointer"
                  />
                </div>
              </div>

              <div className="d-flex justify-content-md-end justify-content-between gap-2 align-items-center ">
                <Select defaultValue="Start by" className="rounded-pill " />
                <Select defaultValue="End by" className="rounded-pill " />
              </div>
            </div>

            <div className="mt-3">
              <ToggleButton
                block={true}
                options={[
                  "FEB-23",
                  "MAR-23",
                  "APR-23",
                  "MAY-23",
                  "JUN-23",
                  "JUl-23",
                  "AUG-23",
                  "SEP-23",
                  "OCT-23",
                  "NOV-23",
                  "DEC-23",
                  "JAN-24",
                ]}
              />
            </div>

            {children}
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default ManageMySpending;
