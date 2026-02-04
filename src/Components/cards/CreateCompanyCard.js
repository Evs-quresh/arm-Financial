import { Input } from "antd";
import NewCard from "../../pages/NewCard";
import { Button2, Select, Button1, TagInput } from "../index";
import australiaFlag from "../../assets/Austrailia.png";
import trashCanIcon from "../../assets/icons/trashcan-icon.png";
import { CiCirclePlus } from "react-icons/ci";
import { useNavigate } from "react-router-dom";

const CreateCompanyCard = () => {
  const navigate = useNavigate();
  return (
    <NewCard>
      <div className="row mt-3 border rounded-2 justify-content-between  p-3  ">
        <span className="fs-5 fw-medium">What will the card be used for?</span>
        <div className="col-lg-5 p-3 mt-3">
          <div className="d-flex flex-column gap-3">
            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Purpose</label>
              <Select
                defaultValue="Select a purpose for your card"
                className="p-3"
              />
              <span className="fs12px" style={{ color: "#7D7D7D" }}>
                Seelct a purpose from the list to help you configure your card
              </span>
            </div>

            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Card nickname</label>
              <Input
                placeholder="Create a nickname for the card"
                className="p-3"
              />
              <span className="fs12px" style={{ color: "#7D7D7D" }}>
                A card nickname helps identify your cards. The name on the card
                will be your company name
              </span>
            </div>

            <div className="d-flex flex-column gap-3 mt-4">
              <span className="fs-5 fw-bold">Additional Details</span>
              <div className="d-flex flex-column gap-2 mt-2">
                <label className="fs12px ">Category</label>
                <Select
                  defaultValue="Choose Category"
                  className="rounded-2 p-3"
                />
              </div>
              <div className="d-flex flex-column gap-2 mt-2">
                <label className="fs12px ">Tags</label>
                <TagInput
                  className="border py-3"
                  inputBgColor="transparent"
                  tagColor="#1bbb6b"
                  tagTextColor="#000"
                  limit={10}
                  placeholder="Add up to 10 Tags"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-5 p-3 mt-3">
          <div className="d-flex flex-column gap-3">
            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Card Limit Currency</label>
              {/* Temporary */}
              <div className="d-flex rounded-3 p-3 border gap-3">
                <div className="d-flex gap-2">
                  <img src={australiaFlag} alt="flag" width={24} />
                  <span className="fw-medium">AUD</span>
                </div>

                <Select
                  className="border-0 p-0"
                  defaultValue="Australian Dollar"
                />
              </div>
            </div>

            <div className="d-flex flex-column gap-2">
              <div className="d-flex flex-column gap-1">
                <span className="fs12px">Card limit</span>
                <span className="fs12px fw-medium" style={{ color: "#7D7D7D" }}>
                  Card limit are set in <span className="text-black">AUD</span>,
                  but you can still spend in any currency.
                </span>
              </div>

              <div className="d-flex flex-column gap-3">
                <div className="d-flex justify-content-between ">
                  <span className="fs12px">Amount</span>

                  <span className="fs12px">Time</span>
                  <span className="fs12px text-white">Time</span>
                </div>
                <div className="d-flex gap-5 align-items-center">
                  <Input value={1000} className="p-3 " />

                  <Select defaultValue="Monthly" className="p-3 " />

                  <img
                    src={trashCanIcon}
                    alt="del"
                    className="cursor-pointer"
                    width={18}
                    height={20}
                  />
                </div>
                <div className="d-flex gap-5  align-items-center">
                  <Input value={1000} className="p-3 " />

                  <Select defaultValue="Monthly" className="p-3 " />

                  <img
                    src={trashCanIcon}
                    alt="del"
                    className="cursor-pointer"
                    width={18}
                    height={20}
                  />
                </div>
                <div className="d-flex gap-5 align-items-center">
                  <Input value={1000} className="p-3 " />

                  <Select defaultValue="Monthly" className="p-3 " />

                  <img
                    src={trashCanIcon}
                    alt="del"
                    className="cursor-pointer"
                    width={18}
                    height={20}
                  />
                </div>
                <div>
                  <Button2
                    buttonName={"Add List"}
                    className={"btn-outline-success px-3"}
                    icon={<CiCirclePlus className="fs-5" />}
                    divClassName={"gap-2"}
                  />
                </div>
              </div>
            </div>

            <div className="d-flex  gap-2">
              <span className="fs12px fw-medium" style={{ color: "#7D7D7D" }}>
                A <span className="text-black">75,000 AUD</span> transaction
                limit applies by default. To set a lower limit, click “Add a
                limit”. To increase the limit, contact your account manager or
                submit a request{" "}
                <span className="cursor-pointer" style={{ color: "#1BBB6B" }}>
                  here
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-end p-2 gap-3">
          <Button1
            buttonName={"Previous"}
            className={"border"}
            onClick={() => navigate("/create-new-card")}
          />
          <Button1
            buttonName={"Save as Draft"}
            className={"btn-outline-success"}
          />

          <Button1
            buttonName={"Continue"}
            className="btn-dark "
            onClick={() => navigate("/create-company-card2")}
          />
        </div>
      </div>
    </NewCard>
  );
};

export default CreateCompanyCard;
