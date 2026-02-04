import { Select, SmallCircle, SuccessTag } from "../index";
import RangeBar from "../range-bar/RangeBar";
import { VerticalBar } from "../vertical-bar/VerticalBar";
import infoIcon from "../../assets/icons/inforound-icon.png";
import circleIcon from "../../assets/icons/Ellipse 81.png";

const CreditDetails = () => {
  const infoBannerDetail = [
    {
      infoName: "Good 661 - 734",
      info: "If your credit score is between 661 - 734, your credit score range is Good. Your credit score would suggest it’s LESS LIKELY you will incur an adverse event that could harm your credit report in the next 12 months. Your odds of keeping a clean credit report over this period are better than Equifax’s average credit-active population.",
    },
    {
      infoName: "Credit score history update",
      info: "With the introduction of our new comprehensive score, your score history has been reset and your old score has been removed.",
    },
  ];

  const ratingInfo = [
    {
      category: "Excellent",
      range: "853 - 1200",
      color: "#1BBB6B",
      info: "If your credit score is between 853 and 1200, your credit score range is Excellent. Your credit score would suggest it's HIGHLY UNLIKELY that an adverse event could harm your credit report in the next 12 months. Your odds of keeping a clean file are 5 times better than Equifax's average population.",
    },
    {
      category: "Very Good",
      range: "735 - 852",
      color: "#7EBB1B",
      info: "If your credit score between 735 and 852, your credit score range is Very Good. Your credit score would suggest it's UNLIKELY that you will incur an adverse event in the next 12 months that could harm your credit report. Your odds of keeping a clean credit report are 2 times better than Equifax's average credit active population.",
    },
    {
      category: "Good",
      range: "661 - 734",
      color: "#F2E103",
      info: "If your credit score between 661 and 734, your credit score range is Very Good. Your credit score would suggest it's LESS LIKELY that you will incur an adverse event in the next 12 months that could harm your credit report. Your odds of keeping a clean credit report are 2 times better than Equifax's average credit active population.",
    },
    {
      category: "Average",
      range: "460 - 660",
      color: "#F69A37",
      info: "If your credit score between 460 and 660, your credit score range is Very Good. Your credit score would suggest it's LIKELY that you will incur an adverse event in the next 12 months that could harm your credit report. Your odds of keeping a clean credit report are 2 times better than Equifax's average credit active population.",
    },
  ];

  const paymentHistory = [
    {
      history: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      year: "2020",
    },
    {
      history: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      year: "2021",
    },
    {
      history: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      year: "2022",
    },
  ];

  const indications = [
    {
      name: "On Time",
      color: "#1BBB6B",
    },
    {
      name: "Missed Payment",
      color: "#F2E103",
    },
    {
      name: "Temporary Hardship Arrangement",
      color: "#F69A37",
    },
    {
      name: "Variation Hardship Arrangement",
      color: "#FC3C42",
    },
    {
      name: "No Data",
      color: "#F0F1F5",
    },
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
          <div className="d-flex flex-column  border rounded-3 gap-3">
            <div className="d-flex justify-content-between align-items-center p-3 px-4 border-bottom">
              <span className="fs-5 fw-medium">Score History</span>
              <div className="d-flex align-items-center gap-4 justify-content-end">
                <span className="fs14px">
                  My Score:{" "}
                  <span className="fw-medium" style={{ color: "#1bbb6b" }}>
                    686
                  </span>
                </span>

                <span className="fs14px">
                  Status:{" "}
                  <SuccessTag tagName={"SUCCEED"} className={"rounded-2"} />
                </span>

                <Select defaultValue="ALL" className="rounded-pill w-25" />
              </div>
            </div>

            <div className="p-3 px-4">
              <VerticalBar
                label={[
                  "JAN-23",
                  "FEB-23",
                  "MAR-23",
                  "APR-23",
                  "MAY-23",
                  "JUN-23",
                  "JUL-23",
                  "AUG-23",
                  "SEP-23",
                  "OCT-23",
                  "NOV-23",
                  "DEC-23",
                ]}
                legendSize={12}
                barChartData={[
                  {
                    label: "You",
                    data: [
                      "Jan",
                      "Feb",
                      "Mar",
                      "Apr",
                      "May",
                      "Jun",
                      "Jul",
                      "Aug",
                      "Sep",
                      "Oct",

                      "Nov",
                      "Dec",
                    ].map(() => Math.floor(Math.random() * 1000)),

                    backgroundColor: "#1BBB6B",
                    borderRadius: 4,
                    borderSkipped: false,
                  },
                ]}
                displayLegends={false}
                stepSize={200}
              />
            </div>
          </div>
        </div>

        <div className="col-12 mt-3 d-flex flex-column gap-3">
          {infoBannerDetail.map(({ infoName, info }, key) => (
            <div
              key={key}
              className="d-flex gap-3 align-item-center p-3  rounded-3"
              style={{ backgroundColor: "#F7F7F7" }}
            >
              <div className="d-flex align-items-center ">
                <img src={infoIcon} alt="info" />
              </div>

              <div className="d-flex flex-column gap-1">
                <span className="fw-semibold fs-6">{infoName}</span>
                <span className="fs12px" style={{ color: "#1E344E" }}>
                  {info}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="col-12 mt-3">
          <div className="d-flex flex-column gap-3 border rounded-3 p-3 px-4">
            {ratingInfo.map(({ category, info, range, color }, key) => (
              <div key={key} className="d-flex flex-column gap-1">
                <span className="fw-semibold">
                  {category} : <span style={{ color: color }}>{range}</span>
                </span>
                <span className="fs12px" style={{ color: "#7d7d7d" }}>
                  {info}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-12 mt-3">
          <div className="d-flex flex-column gap-4 p-3 px-4 rounded-3 border">
            <div className="d-flex flex-column gap-1">
              <span className="fs-5 fw-medium">Payment History</span>
              <span className="fs12px" style={{ color: "#7d7d7d" }}>
                Missed payments have a high impact on your credit score and stay
                on your report for 2 years.
              </span>
            </div>

            <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-md-5 gap-3 flex-wrap">
              {paymentHistory.map(({ history, year }, key) => (
                <div
                  key={key}
                  className="d-flex  flex-column gap-2 "
                  style={{ width: "212px" }}
                >
                  <div className="d-flex align-items-center gap-1 flex-wrap ">
                    {history.map((key) => (
                      <img
                        key={key}
                        src={circleIcon}
                        alt="icon"
                        width={32}
                        height={32}
                      />
                    ))}
                  </div>
                  <span className="fs14px fw-medium  text-center ">{year}</span>
                </div>
              ))}
            </div>

            <div className="d-flex align-items-center gap-5 justify-content-center flex-wrap">
              {indications.map(({ name, color }, key) => (
                <div key={key} className="d-flex gap-2 align-items-center">
                  <SmallCircle color={color} size="11px" />
                  <span
                    className="fs14px fw-medium"
                    style={{ color: "#7D7D7D" }}
                  >
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreditDetails;
