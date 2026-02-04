import MainLayout from "../../layout/MainLayout";
import { Button1, Button2, Navbar, Select, TagInput } from "../index";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import { DatePicker, Input } from "antd";
import dateIcon from "../../assets/icons/calendar-icon.png";
import { useNavigate } from "react-router-dom";

const SettleUp = () => {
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
                <span className="fs-5 fw-semibold">Settle Up</span>
                <Button2
                  buttonName={"New Group"}
                  divClassName={"gap-2"}
                  className={"btn-dark"}
                  icon={<img src={plusIcon} alt="add" />}
                  onClick={() => navigate("/create-group")}
                />
              </div>

              <div className="col-12 px-4 mt-3">
                <div className="row border rounded-3 p-3 ">
                  <div className="col-lg-6">
                    <div className="d-flex flex-column gap-3 pe-3">
                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Payer</label>
                        <Select
                          className="p-3"
                          options={[
                            { name: "Alexandra", value: "alexandra" },
                            { name: "Sandra", value: "sandra" },
                            { name: "Maleachi", value: "maleachi" },
                            { name: "Anders", value: "anders" },
                          ]}
                        />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Pay to</label>
                        <Select
                          className="p-3"
                          defaultValue="Samran (You)"
                          options={[
                            { name: "Alexandra", value: "alexandra" },
                            { name: "Sandra", value: "sandra" },
                            { name: "Maleachi", value: "maleachi" },
                            { name: "Anders", value: "anders" },
                            { name: "Samran (You)", value: "samran" },
                          ]}
                        />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <div className="d-flex gap-3 ">
                          <div className=" d-flex flex-column gap-2 w-75">
                            <label className="fs12px">Amount</label>
                            <Input
                              className="p-3 w-100"
                              placeholder="5000"
                              value={"$2000"}
                            />
                          </div>
                          <div className="d-flex flex-column gap-2">
                            <label className="fs12px">Currency</label>
                            <Select
                              defaultValue="AUD"
                              className="p-3 "
                              selectStyle={{ width: "100%" }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="d-flex flex-column gap-3">
                        <span className="fs-5 fw-semibold">
                          Additionals Details
                        </span>

                        <div className="d-flex flex-column gap-2">
                          <label className="fs12px">Category</label>
                          <Select
                            className="p-3"
                            defaultValue="Choose Category"
                          />
                        </div>

                        <div className="d-flex flex-column gap-2">
                          <label className="fs12px">Tags</label>
                          <TagInput
                            className="border py-3"
                            inputBgColor="transparent"
                            tagColor="#1bbb6b"
                            tagTextColor="#000"
                            limit={10}
                            placeholder="Add up to 10 Tags"
                          />
                        </div>

                        <div className="d-flex flex-column gap-2">
                          <label className="fs12px">Post Comment</label>
                          <Input
                            placeholder="Write your comment here"
                            className="p-3"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <div className="d-flex flex-column gap-3 ps-3">
                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Account</label>
                        <Select className="p-3" defaultValue="Select account" />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Transaction Line</label>
                        <Select
                          className="p-3"
                          defaultValue="Select transaction line"
                        />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Date</label>
                        <DatePicker
                          className="p-3"
                          placeholder="Select date"
                          suffixIcon={<img src={dateIcon} alt="date" />}
                        />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">From group</label>
                        <Select className="p-3" defaultValue="Select group" />
                      </div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-end align-items-center gap-3 mt-5">
                    <Button1
                      buttonName={"Save as Draft"}
                      className={"btn-outline-success"}
                    />
                    <Button1 buttonName={"Settle"} className={"btn-dark"} />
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

export default SettleUp;
