import MainLayout from "../../layout/MainLayout";
import { Button1, Button2, Navbar, Select, TagInput } from "../index";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import { Input } from "antd";
import uploadIcon from "../../assets/icons/upload-icon.png";
import searchIcon from "../../assets/icons/search-icon.png";
import deleteIcon from "../../assets/icons/trashcan-icon.png";
import plusgreenIcon from "../../assets/icons/plus-icon.png";
import copyIcon from "../../assets/icons/copy-07.png";
import infoIcon from "../../assets/icons/info-icon.png";
import { useState } from "react";

const CreateGroup = () => {
  const groupMember = useState(["1", "2", "3", "4"]);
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
                <Select
                  defaultValue="Quick Actions"
                  className="bg-black text-white rounded-5 change-down-icon-white"
                  popupClassName="bg-white text-black"
                  selectStyle={{ width: "150px" }}
                />
              </div>

              <div className="col-12 px-4 mt-3">
                <div className="row border rounded-3 p-3 ">
                  <div className="col-lg-6">
                    <div className="d-flex flex-column gap-3 pe-3">
                      <span className="fs-5 fw-semibold">Group Details</span>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Group Icon</label>
                        <Input
                          placeholder="Upload or drag files here"
                          className="p-3"
                          suffix={<img src={uploadIcon} alt="uplaod" />}
                        />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Group Name</label>
                        <Input placeholder="Your group name" className="p-3" />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <div className="d-flex justify-content-between align-items-center">
                          <label className="fs12px">Group Type</label>
                          <Button2
                            className={"btn-dark py-1 px-3"}
                            icon={<img src={plusIcon} alt="add" />}
                            buttonName={"Add Group Type"}
                            divClassName={"gap-2"}
                          />
                        </div>

                        <Select
                          className="p-3"
                          defaultValue="Select group type"
                        />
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
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <div className="d-flex flex-column gap-3 ps-3">
                      <span className="fs-5 fw-semibold">Group Member</span>

                      <div className="d-flex flex-column gap-2">
                        <div className="d-flex justify-content-between gap-5 align-items-center">
                          <label className="fs12px w-50">Name</label>
                          <label className="fs12px w-100">Email</label>
                        </div>
                        {groupMember.map((key) => (
                          <div
                            key={key}
                            className="d-flex justify-content-between gap-3 align-items-center"
                          >
                            <Input placeholder="Name" className="p-3 w-50" />
                            <Input
                              placeholder="example@gmail.com"
                              className="p-3 w-75"
                              suffix={<img src={searchIcon} alt="search" />}
                            />
                            <div className="align-self-center">
                              <img
                                src={deleteIcon}
                                alt="del"
                                className="cursor-pointer"
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div
                        className="d-flex align-items-center justify-content-center cursor-pointer gap-3 p-3 rounded-3 "
                        style={{ backgroundColor: "#F9F9F9" }}
                      >
                        <img src={plusgreenIcon} alt="add" />
                        <span
                          className="fs14px fw-semibold"
                          style={{ color: "#1bbb6b" }}
                        >
                          Add Member
                        </span>
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Generate link</label>
                        <Input
                          value={"https://armdw.com/pay/aksJPOSawkld"}
                          className="p-3"
                          suffix={<img src={copyIcon} alt="uplaod" />}
                        />
                        <div className="d-flex align-items-center gap-2">
                          <img src={infoIcon} alt="info" />
                          <span
                            className="fs12px fw-medium"
                            style={{ color: "#7D7D7D" }}
                          >
                            Tips:Lots of people to add? Send your friends the
                            invite link
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-end align-items-center gap-3 mt-5">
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

export default CreateGroup;
