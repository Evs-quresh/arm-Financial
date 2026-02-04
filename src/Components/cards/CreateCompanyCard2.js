import { Input, Switch } from "antd";
import NewCard from "../../pages/NewCard";
import { Select, Button1 } from "../index";

import searchIcon from "../../assets/icons/search-icon.png";
import profilePic from "../../assets/images/image.jpg";
import crossIcon from "../../assets/icons/cross-Icon.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateCompanyCard2 = () => {
  const searchResult = [1, 2];
  const [isChecked, setIsChecked] = useState(true);
  const navigate = useNavigate();

  return (
    <NewCard>
      <div className="row mt-3 border rounded-2 justify-content-between  p-3  ">
        <div className="col-lg-5 p-3 ">
          <div className="d-flex flex-column gap-3">
            <div className="d-flex flex-column gap-1">
              <span className="fs-5 fw-medium">
                Who will be responsible for purchase on this card?
              </span>
              <span className="fs14px fw-medium" style={{ color: "#7D7D7D" }}>
                You can select up to 3 people who will be able to view and use
                this card. Their contact information may be used to athorise
                certain transactions. Only admins are able to edit card
                configurations.{" "}
                <span className="cursor-pointer" style={{ color: "#1bbb6b" }}>
                  Learn More
                </span>
              </span>
            </div>

            <div className="d-flex flex-column gap-3">
              <Input
                placeholder="Search by name or username"
                className="p-3"
                style={{ borderColor: "#1bbb6b" }}
                prefix={<img src={searchIcon} alt="search" width={18} />}
              />
              <div
                className="d-flex flex-column gap-3 overflow-auto"
                style={{ height: "150px" }}
              >
                {searchResult.map(() => (
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex gap-2 ">
                      <div className="rounded-circle">
                        <img
                          className="rounded-circle"
                          src={profilePic}
                          alt="user-img"
                          width={40}
                          height={40}
                        />
                      </div>
                      <div className="d-flex flex-column ">
                        <span className="fs14px fw-medium">
                          Savannah Nguyen
                        </span>
                        <span className="fs12px" style={{ color: "#7D7D7D" }}>
                          savannah@gmail.com
                        </span>
                      </div>
                    </div>
                    <div>
                      <img
                        src={crossIcon}
                        alt="cross"
                        className="cursor-pointer"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6 p-3 ">
          <div className="d-flex flex-column gap-3">
            <div className="d-flex justify-content-between">
              <span className="fs-5 fw-medium">Invite User</span>
              <Switch checked={isChecked} onClick={setIsChecked} />
            </div>

            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Email</label>
              <Input
                placeholder="Please enter user's email"
                className="p-3"
                disabled={!isChecked}
              />
            </div>

            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Nickname</label>
              <Input
                placeholder="Please enter user's nickname"
                className="p-3"
                disabled={!isChecked}
              />
            </div>

            <div className="d-flex flex-column gap-2">
              <label className="fs12px">
                Manager <span style={{ color: "#7D7D7D" }}>(Optional)</span>
              </label>
              <Select
                defaultValue="Search or select manager"
                className="p-3"
                disabled={!isChecked}
              />
              <span className="fs12px fw-medium" style={{ color: "#7D7D7D" }}>
                Managers can be assigned to approve expenses
              </span>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-end p-2 gap-3 mt-4">
          <Button1
            buttonName={"Previous"}
            className={"border text-black f14px"}
            onClick={() => navigate("/create-company-card")}
          />

          <Button1
            buttonName={"Save as Draft"}
            className={"btn-outline-success fs14px"}
          />
          <Button1 buttonName={"Create Cards"} className="btn-dark fs14px " />
        </div>
      </div>
    </NewCard>
  );
};

export default CreateCompanyCard2;
