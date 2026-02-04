import MainLayout from "../../layout/MainLayout";
import { Navbar, Select, Button1 } from "../index";
import refreshIcon from "../../assets/icons/refresh-icon.png";
import downIcon from "../../assets/icons/chevron-down.png";
import australiaFlag from "../../assets/Austrailia.png";
import circle from "../../assets/icons/Ellipse 81.png";
import editIcon from "../../assets/icons/edit-icon.png";
import { Link } from "react-router-dom";

const ReviewScheduleTransfer = () => {
  const details = [
    {
      name: "Bank Name",
      info: "CTC BANK CO.LTD",
    },
    {
      name: "Swift Code",
      info: "CTCBTWTF045",
    },
    {
      name: "Account Number",
      info: "12345678",
    },
    {
      name: "Reference",
      info: "invoice number 345678",
    },
    {
      name: "Purpose",
      info: "Freight",
    },
    {
      name: "Transfer date",
      info: "January 26,2022",
    },
  ];

  const scheduleDetails = [
    {
      name: "Bank Name",
      info: "February 28,2023",
    },
    {
      name: "Should arrive",
      info: "in 2 hours",
    },
    {
      name: "Repeats",
      info: "Monthly",
    },
    {
      name: "End Date",
      info: "June 30,2023",
    },
  ];

  const additionalDetails = [
    {
      name: "Category",
      info: "February 28,2023",
    },
    {
      name: "Tags",
      tags: ["Tag1", "Tag2", "Tag3"],
    },
  ];
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Schedule Transfer"} />

          <div className="container mt-5">
            <div className="d-flex  justify-content-between ">
              <span className="fs-5  fw-medium">New Schedule Transfer</span>

              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>

            <div className="row p-3 mt-3 mx-2 justify-content-between rounded-3 border">
              <div className="d-flex align-items-center justify-content-end">
                <div className="d-flex flex-column gap-1">
                  <div className="d-flex align-items-center gap-1">
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      Exchange rate
                    </span>
                    {/* Vertical Line */}
                    <span
                      style={{ color: "#7D7D7D" }}
                      className="d-flex fs12px align-items-center justify-content-center"
                    >
                      |
                    </span>
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      Today at 1.56 Pm
                    </span>
                    <img
                      src={refreshIcon}
                      alt="refresh"
                      className="cursor-pointer"
                    />
                  </div>
                  <div className="d-flex align-items-center gap-1 justify-content-end">
                    <span className="fs14px fw-semibold">
                      1 AUD ={" "}
                      <span style={{ color: "#1bbb6b" }}>0.690124 USD</span>
                    </span>
                    <img src={downIcon} alt="down" className="cursor-pointer" />
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column gap-3 mt-2">
                <span className="fs-5 fw-medium">Review Your Transfer </span>
                <div
                  className="d-flex   justify-content-between flex-wrap  gap-3 "
                  style={{ width: "72%" }}
                >
                  <div className="d-flex flex-column gap-3">
                    <div className="d-flex flex-column gap-2">
                      <span className="fs12px" style={{ color: "#7D7D7D" }}>
                        Amount you want to send
                      </span>
                      <div className="d-flex gap-2 align-items-center">
                        <span className="fs14px fw-medium">22 AUD</span>
                        <img
                          src={australiaFlag}
                          alt="flag"
                          width={22}
                          height={22}
                        />
                      </div>
                    </div>

                    <div className="d-flex flex-column gap-2">
                      <span className="fs12px" style={{ color: "#7D7D7D" }}>
                        Transaction fees
                      </span>
                      <div className="d-flex gap-2 align-items-center">
                        <span className="fs14px fw-medium">10.00 AUD</span>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      From account
                    </span>
                    <div className="d-flex gap-2 align-items-center">
                      <img src={circle} alt="circle" width={22} height={22} />
                      <span className="fs14px fw-medium">
                        Samran Habib-AUD-******45
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-5 p-3 ">
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex flex-column gap-3 border rounded-3 p-3  ">
                    <div className="d-flex flex-column gap-2">
                      <span className="fs12px" style={{ color: "#7D7D7D" }}>
                        Amount you want to send
                      </span>
                      <div className="d-flex gap-2 align-items-center">
                        <span className="fs14px fw-medium">8.28 USD</span>
                        <img
                          src={australiaFlag}
                          alt="flag"
                          width={22}
                          height={22}
                        />
                      </div>
                    </div>

                    <div className="d-flex flex-column gap-2">
                      <span className="fs12px" style={{ color: "#7D7D7D" }}>
                        Recipients
                      </span>
                      <div className="d-flex gap-2 align-items-center">
                        <img src={circle} alt="flag" />
                        <div className="d-flex flex-column ">
                          <span className="fw-medium fs14px">
                            LNB Accounting
                          </span>
                          <span
                            className="fw-medium fs12px"
                            style={{ color: "#7D7D7D" }}
                          >
                            Australia
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex flex-column  mt-3 ">
                      <hr className="opacity-25"></hr>
                      <div className="d-flex flex-column gap-3  ">
                        {details.map(({ name, info }) => (
                          <div className="d-flex align-items-center justify-content-between">
                            <span
                              className="fs12px fw-medium"
                              style={{ color: "#7D7D7D" }}
                            >
                              {name}
                            </span>
                            <span className="fs12px fw-medium">{info}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-6 p-3 ">
                <div className="d-flex flex-column gap-4">
                  {/*Schedule  */}
                  <div className="d-flex flex-column gap-1 border rounded-3 p-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fs12px" style={{ color: "#7D7D7D" }}>
                        Schedule
                      </span>
                      <img
                        src={editIcon}
                        alt="edit"
                        className="cursor-pointer"
                      />
                    </div>
                    <div className="d-flex flex-column   ">
                      <hr className="opacity-25"></hr>
                      <div className="d-flex flex-column gap-3  ">
                        {scheduleDetails.map(({ name, info }) => (
                          <div className="d-flex align-items-center justify-content-between">
                            <span
                              className="fs12px fw-medium"
                              style={{ color: "#7D7D7D" }}
                            >
                              {name}
                            </span>
                            <span className="fs12px fw-medium">{info}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/*Additional Details  */}
                  <div className="d-flex flex-column gap-1 border rounded-3 p-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fs12px" style={{ color: "#7D7D7D" }}>
                        Additional Details
                      </span>
                    </div>
                    <div className="d-flex flex-column   ">
                      <hr className="opacity-25"></hr>
                      <div className="d-flex flex-column gap-3  ">
                        {additionalDetails.map(({ name, info, tags }) => (
                          <div className="d-flex align-items-center justify-content-between">
                            <span
                              className="fs12px fw-medium"
                              style={{ color: "#7D7D7D" }}
                            >
                              {name}
                            </span>
                            {info && (
                              <span className="fs12px fw-medium">{info}</span>
                            )}
                            {tags && (
                              <div className="d-flex gap-1">
                                {tags.map((info) => (
                                  <span className="fs12px fw-medium">
                                    {info},
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-md-end justify-content-center align-items-center flex-wrap  p-2 gap-3">
                <Link to={"/schedule-transfer"}>
                  {" "}
                  <Button1
                    buttonName={"Previous"}
                    className={"border text-black fs14px"}
                  />
                </Link>
                <Button1
                  buttonName={"Save as Draft"}
                  className={"btn-outline-success fs14px"}
                />
                <Button1
                  buttonName={"Schedule Transfer"}
                  className="btn-dark fs14px "
                />
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default ReviewScheduleTransfer;
