import { Navbar, Select } from "../Components";
import MainLayout from "../layout/MainLayout";

const NewCard = ({ children }) => {
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Cards"} />

          <div className="container mt-5">
            <div className="d-flex justify-content-between  p-0">
              <span className="fs-5 fw-semibold">Create New Cards</span>

              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>

            {children}
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default NewCard;
