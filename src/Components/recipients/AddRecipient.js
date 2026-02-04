import { Input } from "antd";
import MainLayout from "../../layout/MainLayout";
import uploadIcon from "../../assets/icons/upload-icon.png";
import swiftIcon from "../../assets/temp-icons/swift-icon.png";
import fedwireIcon from "../../assets/temp-icons/fedwire.png";
import {
  Navbar,
  ToggleButton,
  Button1,
  Select,
  Radio,
  TagInput,
} from "../index";
import searchIcon from "../../assets/icons/search-icon.png";
import { useState } from "react";

const AddRecipient = () => {
  const [selectedCard, setSelectedCard] = useState({
    cardInfo: {},
  });
  const tranferMethodOptions = [
    {
      icon: swiftIcon,
      name: "SWIFT",
    },
    {
      icon: fedwireIcon,
      name: "Fedwire",
    },
    {
      icon: fedwireIcon,
      name: "Fedwire",
    },
    {
      icon: fedwireIcon,
      name: "Fedwire",
    },
  ];
  // Temporary Functionality
  const onCardSelect = (key) => {
    setSelectedCard({ key: key, cardInfo: tranferMethodOptions[key] });
  };
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Recipients"} />
          <div className="container mt-5 px-3">
            <div className="d-flex justify-content-between ">
              <span className="fw-bold fs-5">Add Recipients</span>
              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>

            <div className="row mt-3 border rounded-2 justify-content-between p-3 ">
              <div className="d-flex justify-content-center align-items-center">
                <ToggleButton
                  options={[
                    "Local Payment",
                    "Bills Payment",
                    "International Payment",
                  ]}
                  defaultValue={"Bills Payment"}
                />
              </div>

              <div className="col-lg-6 mb-5  p-3">
                <span className="fs-5 fw-bold">Recipient's Account</span>
                <div className="d-flex flex-column mt-4 gap-2">
                  <Input
                    placeholder="Search recipients"
                    prefix={<img src={searchIcon} alt="search" width={18} />}
                    className="p-3"
                  />

                  <div className="mt-1">
                    <label className="fs12px mb-2">Email/Phone Number</label>
                    <Input
                      placeholder="Recipient's email/phone number"
                      className="p-3"
                    />
                  </div>

                  <div className="mt-1 d-flex flex-column gap-2">
                    <span className="fs12px">Recipients account type</span>
                    <div className="d-flex justify-content-between  ">
                      <div className="d-flex gap-2 align-items-center w-50 ">
                        <Radio
                          name={"account-type"}
                          accentColor={"green"}
                          height={"20px"}
                          width={"20px"}
                        />
                        <span className="fs14px">Business</span>
                      </div>
                      <div className="d-flex gap-2 align-items-center w-50 justify-content-end justify-content-md-start">
                        <Radio
                          name={"account-type"}
                          accentColor={"green"}
                          height={"20px"}
                          width={"20px"}
                        />
                        <span className="fs14px">Individual</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-1">
                    <label className="fs12px mb-2">Bank location</label>
                    <Select
                      defaultValue="Select bank location"
                      className="p-3"
                    />
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      The recipient’s bank location
                    </span>
                  </div>

                  <div className="mt-1">
                    <label className="fs12px mb-2">Account currency</label>
                    <Select
                      defaultValue="Select account currency"
                      className="p-3"
                    />
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      The recipient’s bank account currency
                    </span>
                  </div>

                  <div className="d-flex flex-column gap-2 mt-1">
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      Transfer method
                    </span>
                    <div className="d-flex flex-wrap gap-2">
                      {tranferMethodOptions.map(({ name, icon }, key) => (
                        <div
                          className={`d-flex justify-content-between  rounded-3 transfer-method-card ${
                            key === selectedCard.key
                              ? "selected-card"
                              : "border"
                          }  p-3`}
                        >
                          <div className="d-flex gap-2 align-items-center">
                            <img src={icon} alt="icon" width={25} />
                            <span className="fs14px fw-medium">{name}</span>
                          </div>
                          <Radio
                            height={"px"}
                            width={"24px"}
                            accentColor={"green"}
                            name={"transfer-method"}
                            onClick={() => onCardSelect(key)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-3 mt-4">
                    <span className="fs-5 fw-medium">Additional Details</span>
                    <div className="d-flex flex-column gap-2">
                      <label className="fs12px">Avatar</label>
                      <Input
                        className="p-3"
                        placeholder="Upload or drag files here"
                        suffix={
                          <img
                            src={uploadIcon}
                            alt="upload"
                            className="cursor-pointer"
                          />
                        }
                      />
                    </div>
                    <div className="d-flex flex-column gap-2">
                      <label className="fs12px">Category</label>

                      <Select defaultValue="Choose Category" className="p-3" />
                    </div>
                    <div className="d-flex flex-column gap-2 ">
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
                    <div className="d-flex flex-column gap-2">
                      <label className="fs12px">Purpose</label>

                      <Select defaultValue="Choose Purpose" className="p-3" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-5 mb-5  p-3">
                <span className="fs-5 fw-bold">Recipient’s Information</span>
                <div className="d-flex flex-column mt-4 gap-3">
                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Business name</label>
                    <Input className="p-3" placeholder="Business name" />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">BSB/Routing/Sort Code</label>
                    <Input
                      className="p-3"
                      placeholder="Fedwire routing number"
                    />
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      9-digitnumber to identify a bank in the US
                    </span>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">SWIFT/BIC code</label>
                    <Input className="p-3" placeholder="SWIFT/BIC code" />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Bank name</label>
                    <Input className="p-3" placeholder="Bank name" />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">IBAN/Account Number</label>
                    <Input className="p-3" placeholder="Account number" />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Country or region</label>
                    <Select className="p-3" defaultValue="Select country" />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Address</label>
                    <Input className="p-3" placeholder="Your address" />
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      Recipient's address (should not be a PO or GPO box
                      address)
                    </span>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">City</label>
                    <Input className="p-3" placeholder="City" />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">State</label>
                    <Input className="p-3" placeholder="State" />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Zipcode</label>
                    <Input className="p-3" placeholder="Zipcode" />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">
                      Nickname{" "}
                      <span className="fs12px" style={{ color: "#7D7D7D" }}>
                        (Optional)
                      </span>
                    </label>
                    <Input className="p-3" placeholder="Your nickname" />
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      For your reference only. Nickname are only visible to you
                      and will not be sent to the recipient
                    </span>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">
                      Email{" "}
                      <span className="fs12px" style={{ color: "#7D7D7D" }}>
                        (Optional)
                      </span>
                    </label>
                    <Input className="p-3" placeholder="example@gmail.com" />
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-md-end justify-content-between p-2 gap-3">
                <Button1
                  buttonName={"Save as Draft"}
                  className={"btn-outline-success"}
                />
                <Button1 buttonName={"Continue"} className="btn-dark " />
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default AddRecipient;
