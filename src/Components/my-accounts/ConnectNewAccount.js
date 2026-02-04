import { Button1, Checkbox, Navbar, Select } from "../index";
import MainLayout from "../../layout/MainLayout";
import searchIcon from "../../assets/icons/search-icon.png";
import americanExpressLogo from "../../assets/images/american-express-icon.png";
import anzLogo from "../../assets/images/anz-logo.png";
import queenslandLogo from "../../assets/images/queenslandbank-logo.png";
import bankwestLogo from "../../assets/images/bankwest-logo.png";
import ingLogo from "../../assets/images/ing-logo.png";
import georgebankLogo from "../../assets/images/georgebank-logo.png";
import westpacLogo from "../../assets/images/westpac-logo.png";
import ampLogo from "../../assets/images/amp-logo.png";
import melbournebankLogo from "../../assets/images/melbournebank-logo.png";
import sabankLogo from "../../assets/images/sabank-logo.png";
import commonwealthbankLogo from "../../assets/images/commonwealthbank-logo.png";
import nabinternetLogo from "../../assets/images/nabInternet-logo.png";
import suncorpLogo from "../../assets/images/suncorp-logo.png";
import plusIcon from "../../assets/icons/plus-icon.png";
import minusIcon from "../../assets/icons/minus-icon.png";
import { Input } from "antd";
import { useState } from "react";

const ConnectNewAccount = () => {
  const [showSelectedFAQ, setShowSelectedFAQ] = useState({});
  const choicesDetails = [
    {
      name: "American Express",
      icon: americanExpressLogo,
    },
    {
      name: "ANZ",
      icon: anzLogo,
    },
    {
      name: "Bank of Queensland",
      icon: queenslandLogo,
    },
    {
      name: "BankWest",
      icon: bankwestLogo,
    },
    {
      name: "ING",
      icon: ingLogo,
    },
    {
      name: "St. George Bank",
      icon: georgebankLogo,
    },
    {
      name: "Westpac",
      icon: westpacLogo,
    },
    {
      name: "AMP",
      icon: ampLogo,
    },
    {
      name: "Bank of Melbourne",
      icon: melbournebankLogo,
    },
    {
      name: "BankSA",
      icon: sabankLogo,
    },
    {
      name: "Commonwealth Bank",
      icon: commonwealthbankLogo,
    },
    {
      name: "NAB Internet",
      icon: nabinternetLogo,
    },
    {
      name: "Suncorp",
      icon: suncorpLogo,
    },
  ];
  const faqs = [
    {
      question: "FAQS related to connecting a new Account",
      answer: (
        <>
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ac
            dignissim odio. Aliquam convallis, urna quis fringilla facilisis,
            quam sem molestie augue, in venenatis urna leo scelerisque erat. Sed
            in ligula in nisl consectetur ornare id sed sem. Curabitur fermentum
            orci mattis ipsum rutrum, nec viverra lorem dictum. Duis cursus sed
            felis ac consectetur.
          </span>
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ac
            dignissim odio. Aliquam convallis, urna quis fringilla facilisis,
            quam sem molestie augue, in venenatis urna leo scelerisque erat. Sed
            in ligula in nisl consectetur ornare id sed sem. Curabitur fermentum
            orci mattis ipsum rutrum, nec viverra lorem dictum. Duis cursus sed
            felis ac consectetur.
          </span>
        </>
      ),
    },
    {
      question: "Why I need to give my credentials",
      answer: (
        <>
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ac
            dignissim odio. Aliquam convallis, urna quis fringilla facilisis,
            quam sem molestie augue, in venenatis urna leo scelerisque erat. Sed
            in ligula in nisl consectetur ornare id sed sem. Curabitur fermentum
            orci mattis ipsum rutrum, nec viverra lorem dictum. Duis cursus sed
            felis ac consectetur.
          </span>
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ac
            dignissim odio. Aliquam convallis, urna quis fringilla facilisis,
            quam sem molestie augue, in venenatis urna leo scelerisque erat. Sed
            in ligula in nisl consectetur ornare id sed sem. Curabitur fermentum
            orci mattis ipsum rutrum, nec viverra lorem dictum. Duis cursus sed
            felis ac consectetur.
          </span>
        </>
      ),
    },
    {
      question:
        "How can I remove the authority I have given to connect the accounts",
      answer: (
        <>
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ac
            dignissim odio. Aliquam convallis, urna quis fringilla facilisis,
            quam sem molestie augue, in venenatis urna leo scelerisque erat. Sed
            in ligula in nisl consectetur ornare id sed sem. Curabitur fermentum
            orci mattis ipsum rutrum, nec viverra lorem dictum. Duis cursus sed
            felis ac consectetur.
          </span>
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ac
            dignissim odio. Aliquam convallis, urna quis fringilla facilisis,
            quam sem molestie augue, in venenatis urna leo scelerisque erat. Sed
            in ligula in nisl consectetur ornare id sed sem. Curabitur fermentum
            orci mattis ipsum rutrum, nec viverra lorem dictum. Duis cursus sed
            felis ac consectetur.
          </span>
        </>
      ),
    },
    {
      question: "How long the connection or autority lasts ",
      answer: (
        <>
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ac
            dignissim odio. Aliquam convallis, urna quis fringilla facilisis,
            quam sem molestie augue, in venenatis urna leo scelerisque erat. Sed
            in ligula in nisl consectetur ornare id sed sem. Curabitur fermentum
            orci mattis ipsum rutrum, nec viverra lorem dictum. Duis cursus sed
            felis ac consectetur.
          </span>
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ac
            dignissim odio. Aliquam convallis, urna quis fringilla facilisis,
            quam sem molestie augue, in venenatis urna leo scelerisque erat. Sed
            in ligula in nisl consectetur ornare id sed sem. Curabitur fermentum
            orci mattis ipsum rutrum, nec viverra lorem dictum. Duis cursus sed
            felis ac consectetur.
          </span>
        </>
      ),
    },
  ];

  const onShow = (key) => {
    if (showSelectedFAQ[key]) {
      setShowSelectedFAQ({ ...showSelectedFAQ, [key]: false });
    } else {
      setShowSelectedFAQ({ ...showSelectedFAQ, [key]: true });
    }
  };
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"My Accounts"} />

          <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center">
              <span className="fs-5 fw-semibold">Connect New Account</span>
              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>

            <div className="row border rounded-3 justify-content-between p-3 mx-1 mt-3">
              <div className="col-lg-5">
                <div className="d-flex flex-column gap-3">
                  <span className="fs-5 fw-medium">Search Institution</span>

                  <div className="d-flex flex-column gap-2">
                    <Input
                      className="p-3 "
                      placeholder="Search recipients"
                      prefix={
                        <img
                          src={searchIcon}
                          alt="search"
                          width={16}
                          height={16}
                        />
                      }
                    />
                    <span
                      className="fs12px fw-medium"
                      style={{ color: "#7D7D7D" }}
                    >
                      Or choose form the following popular choices
                    </span>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    {choicesDetails.map(({ name, icon }, key) => (
                      <div
                        key={key}
                        className="d-flex align-items-center gap-2"
                      >
                        <img src={icon} alt={name.toLowerCase()} />
                        <span>{name}</span>
                      </div>
                    ))}
                    <Checkbox>Include international services</Checkbox>
                  </div>

                  <div className="d-flex flex-column gap-2 mt-3">
                    <span className="fs14 fw-semibold">Enter Credentials</span>
                    <div className="d-flex align-items-center gap-3">
                      <img src={ampLogo} alt="amp" width={25} height={25} />
                      <div className="d-flex flex-column ">
                        <span>AMP</span>
                        <span className="fs12px" style={{ color: "#7D7D7D" }}>
                          Australia
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px ">Username</label>
                    <Input className="p-3" placeholder="Type your username" />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px ">Password</label>
                    <Input className="p-3" placeholder="Type your password" />
                  </div>

                  <div>
                    <span
                      className="fs12px fw-semibold "
                      style={{ color: "#7D7D7D" }}
                    >
                      We protect your information using 356-bit encryption,
                      equivalent to that used by banks.{" "}
                      <span
                        style={{ color: "#1bbb6b" }}
                        className="cursor-pointer"
                      >
                        Read More
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="d-flex flex-column gap-3">
                  <span className="fs-5 fw-medium">Notes Information</span>
                  {faqs.map(({ question, answer }, key) => (
                    <div key={key} className="d-flex flex-column gap-3">
                      <div className="d-flex justify-content-between align-items-center gap-4">
                        <span className=" fw-medium">{question}</span>
                        <img
                          src={showSelectedFAQ[key] ? minusIcon : plusIcon}
                          alt={showSelectedFAQ[key] ? "See less" : "See more"}
                          className="cursor-pointer"
                          onClick={() => onShow(key)}
                        />
                      </div>

                      {showSelectedFAQ[key] && (
                        <div
                          className="fs14px fw-medium d-flex gap-3 flex-column"
                          style={{ color: "#7d7d7d" }}
                        >
                          {answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="d-flex justify-content-md-end aliign-items-center mt-4 justify-content-center">
                <Button1 buttonName={"Continue"} className={"btn-dark"} />
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default ConnectNewAccount;
