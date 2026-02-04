import { useState } from "react";
import downIcon from "../../assets/icons/chevron-down.png";
import { Button1, Select } from "../index";

const CreditReportOverview = () => {
  const [showField, setShowField] = useState({});

  const creditOverViewReportDetails = [
    {
      name: "About Your Credit Overview",
    },

    {
      name: "Accounts (1)",
    },
    {
      name: "Credit Enquiries (5)",
    },
    {
      name: "Defaults (0)",
    },
    {
      name: "Court Actions (0)",
    },
    {
      name: "Company Directorships (1)",
    },
    {
      name: "Other Public Records (0)",
    },
  ];

  const onDownClick = (key) => {
    if (showField[key]) {
      setShowField({ ...showField, [key]: false });
    } else {
      setShowField({ ...showField, [key]: true });
    }
  };
  return (
    <>
      <div className="d-flex flex-column gap-3 mt-3 border rounded-3 p-3 px-4">
        <span className="fs-5 fw-medium">Credit Report Overview</span>

        {creditOverViewReportDetails.map(({ name }, key) => (
          <div
            key={key}
            className="d-flex flex-column gap-3 rounded-3 border p-3 px-4"
          >
            <div className="d-flex justify-content-between align-items-center ">
              <span
                className="fs-6 fw-medium"
                style={{ color: showField[key] ? "#161616" : "#7D7D7D" }}
              >
                {name}
              </span>
              <img
                src={downIcon}
                alt="down"
                className="cursor-pointer"
                width={24}
                style={{
                  transform: `${
                    showField[key] ? "rotate(180deg)" : "rotate(0deg)"
                  }`,
                }}
                height={24}
                onClick={() => onDownClick(key)}
              />
            </div>

            {showField[key] && (
              <div className="d-flex flex-column gap-2 gap-md-1">
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-md-0 gap-2 ">
                  <span className="fs-6" style={{ color: "#1BBB6B" }}>
                    OPTUS FINANCIAL SERVICES
                  </span>
                  <Select
                    defaultValue="08/12/2022"
                    className="rounded-pill w-auto"
                  />
                </div>

                <div className="text-center text-md-start  ">
                  <span style={{ fontSize: "18px" }}>
                    Telecommunications Services 62311166441
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}

        <span className="fs12px fw-medium" style={{ color: "#7D7D7D" }}>
          The Credit Report Overview only relates to your personal credit
          information. It does not include any commercial related credit
          enquiries or any other information that may apply to you. If you
          require your full credit report please visit{" "}
          <span style={{ color: "#1bbb6b" }}>Equifax</span>.
        </span>

        <Button1
          buttonName={"Something doesn't look right?"}
          className={"btn-dark align-self-end my-3"}
        />
      </div>
    </>
  );
};

export default CreditReportOverview;
