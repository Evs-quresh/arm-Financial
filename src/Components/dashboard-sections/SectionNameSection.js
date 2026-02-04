import SectionNameCard from "../sectionnamecard/SectionNameCard";

const SectionNameSection = () => {
  const sectionName = [
    "Connect an account",
    "Reporting dashboard",
    "Accounts summary",
    "Spending summary",
    "Bill calendar",
    "Budget tracking",
    "Budget setup",
    "Net worth goals",
    "Retire savings",
  ];
  return (
    <>
      <div className="px-0 py-3 h-100">
        <h4 className="my-3 mx-4">Section Name</h4>

        <div className="d-flex flex-wrap   justify-content-center pt-1 px-3  gap-2">
          {sectionName.map((name) => {
            return <SectionNameCard sectionName={name} />;
          })}
        </div>
      </div>
    </>
  );
};

export default SectionNameSection;
