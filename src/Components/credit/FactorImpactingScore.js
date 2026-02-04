import { Select } from "../index";
import PieChart from "../piechart/Piechart";
import RangeBar from "../range-bar/RangeBar";
import Table from "../table/Table";

const FactorImpactingScore = () => {
  const creditScoreData = [
    {
      name: "Account Information",
      percent: 48,
      text: "This includes repayment status history, payment terms, credit limit, account type, and account open and close date.",
      color: "#1bbb6b",
    },
    {
      name: "Adverse Information",
      percent: 26,
      text: "This includes defaults, relationships with specialty finance providers, and serious credit infrigements.",
      color: "#F2E103",
    },
    {
      name: "Enquiry Information",
      percent: 18,
      text: "This includes account type, requested limit, enquiry date, and industry.",
      color: "#F69A37",
    },
    {
      name: "Public Information",
      percent: 8,
      text: "This includes court actions, bankruptcy orders, debt agreements, and personal insolvency agreements.",
      color: "#FC3C42",
    },
  ];

  const factorinfluencingCreditScoreTable = [
    {
      category: "Application",
      impactOnScore: "Decrease",
      whatInfluencesYourScore:
        "You've made a number of application for credit products",
      whatCanYouDo:
        "Limiting the number of credit applications where possible can help improve your score. Review your credit report to check your inquiries - you can query the entry if it doesn't look right",
    },
    {
      category: "Profile",
      impactOnScore: "Decrease",
      whatInfluencesYourScore: "Your age can impact your score",
      whatCanYouDo: "",
    },
    {
      category: "Application",
      impactOnScore: "Decrease",
      whatInfluencesYourScore:
        "You've applied for multiple high-risk credit products within the past 2 years",
      whatCanYouDo:
        "Avoiding high-risk credit products where possible can help improve your score. Review your credit report to check your enquiries for the past 2 years - you can query the entry if it doesn't look right",
    },
  ];

  const factorinfluencingCreditScoreHeader = [
    "Category",
    "Impact on score",
    "What influences your score",
    "What can you do",
  ];
  return (
    <>
      <div className="row ">
        <div className="col-12 mt-3">
          <div className="d-flex flex-column p-3 px-4 border rounded-3 gap-3">
            <div className="d-flex justify-content-between align-items-center">
              <span className="fs-5 fw-medium">
                See how your score stacks up
              </span>
              <Select className="rounded-pill w-auto" defaultValue="Country" />
            </div>

            <div className="d-flex justify-content-center align-items-center mt-4 ">
              <RangeBar
                dataset={[
                  {
                    label: "You",
                    score: 725,
                    labelColor: "#1bbb6b",
                    pointerScore: "",
                  },

                  {
                    label: "Average Credit Member",
                    score: 765,
                    labelColor: "#303030",
                    pointerScore: "",
                  },
                ]}
              />
            </div>
          </div>
        </div>

        <div className="col-12 mt-3">
          <div className="d-flex flex-column gap-4 p-3 px-4 border rounded-3">
            <div className="d-flex flex-column gap-1">
              <span className="fs-5 fw-medium">
                How is your credit score calculated?
              </span>
              <span className="fs12px" style={{ color: "#7d7d7d" }}>
                The information presented in the graph below shows the relative
                impact of Experian credit data on your credit score.
              </span>
            </div>

            <div className="d-flex align-items-center justify-content-between ps-5  flex-wrap flex-md-nowrap gap-3 gap-md-0">
              <div className="factor-impacting-pie-chart">
                <PieChart textOffset={-30} pieData={creditScoreData} />
              </div>

              <div className="d-flex flex-column gap-3  ">
                {creditScoreData.map(({ name, color, text }, key) => (
                  <div
                    key={key}
                    className="d-flex flex-column gap-1 "
                    style={{ width: "88%" }}
                  >
                    <span className="fs-6 fw-semibold" style={{ color: color }}>
                      {name}
                    </span>
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 mt-3">
          <div className="d-flex flex-column gap-3 border rounded-3">
            <div className="d-flex flex-column p-3 px-4 border-bottom ">
              <span className="fs-5 fw-medium">
                Top factors influencing your Credit Score
              </span>
              <span className="fs12px" style={{ color: "#7D7D7D" }}>
                See what factors have impacted your credit score and what you
                can do to improve your score
              </span>
            </div>

            <div className="p-3 px-4">
              <Table
                CreditScoreInfoTable={true}
                tableBody={factorinfluencingCreditScoreTable}
                keyNumber1={1}
                condition1={"col-2"}
                condition2={""}
                tableHeaders={factorinfluencingCreditScoreHeader}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FactorImpactingScore;
