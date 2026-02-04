import circleIcon from "../../assets/icons/Ellipse 81.png";
import { Checkbox } from "../index";
import Table from "../table/Table";

const AllGroups = () => {
  const allGroupTableBody = [
    {
      groupDetail: {
        icon: circleIcon,
        name: "My Family",
        createdOn: "7 February",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      lastActivity: {
        paidBy: "Sandara",
        paidTo: "Samran",
        amount: "$850",
        date: "8 Feb 23",
      },
      totalExpensesnGroup: "$850",
    },
    {
      groupDetail: {
        icon: circleIcon,
        name: "My Family",
        createdOn: "7 February",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      lastActivity: {
        paidBy: "Sandara",
        paidTo: "Samran",
        amount: "$850",
        date: "8 Feb 23",
      },
      totalExpensesnGroup: "$850",
    },
    {
      groupDetail: {
        icon: circleIcon,
        name: "Co-Workers",
        createdOn: "7 February",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      lastActivity: {
        paidBy: "Sandara",
        paidTo: "Samran",
        amount: "$850",
        date: "8 Feb 23",
      },
      totalExpensesnGroup: "$850",
    },
  ];

  const allGroupTableHeaders = [
    <Checkbox />,
    "Group Name",
    "Category",
    "Tags",
    "Last Activity",
    "Total Expenses in Group",
  ];

  return (
    <>
      <div className="col-12">
        <div className="p-3 px-4 rounded-3 border mt-3">
          <Table
            tableBody={allGroupTableBody}
            tableHeaders={allGroupTableHeaders}
            AllGroupsTable={true}
            keyNumber1={1}
            condition1={"col-2"}
            condition2={""}
            className={"w-100"}
          />
        </div>
      </div>
    </>
  );
};

export default AllGroups;
