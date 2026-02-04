import MainLayout from "../../layout/MainLayout";
import { Button1, Button2, Navbar, Select } from "../index";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import { useNavigate } from "react-router-dom";

const Reminder = () => {
  const navigate = useNavigate();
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
              <div className="d-flex justify-content-between align-items-center">
                <span className="fs-5 fw-semibold">Reminder</span>
                <Button2
                  buttonName={"New Group"}
                  divClassName={"gap-2"}
                  className={"btn-dark"}
                  icon={<img src={plusIcon} alt="add" />}
                  onClick={() => navigate("/create-group")}
                />
              </div>

              <div className="col-12">
                <div className="d-flex flex-column gap-3 rounded-3 border mt-3">
                  <div className="d-flex justify-content-between align-items-center border-bottom p-3 px-4">
                    <span className="fw-semibold fs-5">
                      Send a Balance Reminder
                    </span>

                    <div className="d-flex align-items-center gap-4">
                      <div className="d-flex align-items-center gap-2">
                        <span className="fs14px" style={{ color: "#7D7D7D" }}>
                          Send to:
                        </span>
                        <Select
                          className="rounded-pill w-auto py-1"
                          options={[
                            { name: "Alexandra", value: "alexandra" },
                            { name: "Sandra", value: "sandra" },
                            { name: "Maleachi", value: "maleachi" },
                            { name: "Anders", value: "anders" },
                          ]}
                        />
                      </div>

                      <span className="fs14px" style={{ color: "#7D7D7D" }}>
                        Alexandra currently owes you:{" "}
                        <span style={{ color: "#FC3C42" }}>$250</span>
                      </span>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-4 rounded-3 border mx-4 m-3 px-4 p-3">
                    <span style={{ color: "#7D7D7D" }}>Hey There,</span>
                    <span style={{ color: "#7D7D7D" }}>
                      This is just a note to remind you and get you a
                      notification as you get the chance please our page for
                      details.
                    </span>
                    <a
                      className="text-decoration-underline"
                      style={{ color: "#7D7D7D" }}
                      href="/split-payment"
                    >
                      https://examplelink.com
                    </a>
                    <div>
                      <span style={{ color: "#7D7D7D" }}>Regards,</span>
                      <br />
                      <span style={{ color: "#7D7D7D" }}>Samran</span>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-2 justify-content-end p-3 px-4">
                    <Button1 buttonName={"Share"} className={"border"} />
                    <Button1
                      buttonName={"Save as Draft"}
                      className={"btn-outline-success"}
                    />
                    <Button1 buttonName={"Send Email"} className={"btn-dark"} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default Reminder;
