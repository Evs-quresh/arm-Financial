import { Route, Routes } from "react-router-dom";
import "./App.css";

import Wallet from "./pages/Wallet";

import Dashboard from "./pages/Dashboard";
import AddFunds from "./pages/AddFunds";
import AddRecipient from "./Components/recipients/AddRecipient";
import Recipient from "./Components/recipients/Recipient";
import QrPayment from "./pages/QrPayment";
import Card from "./pages/Card";
import CreateNewCard from "./Components/cards/CreateNewCard";
import NewConversion from "./Components/convert/NewConversion";
import CreateCompanyCard from "./Components/cards/CreateCompanyCard";
import CreateCompanyCard2 from "./Components/cards/CreateCompanyCard2";
import SummaryDetailsCards from "./Components/cards/SummaryDetailsCards";
import ScheduleYourTransfer from "./Components/schedule-transfer/ScheduleYourTransfer";

import { NewTransfer } from "./Components";
import ReviewScheduleTransfer from "./Components/schedule-transfer/ReviewScheduleTransfer";
import RequestMoney from "./Components/request-money/RequestMoney";
import RequestMoneySummary from "./Components/request-money/RequestMoneySummary";
import Invoice from "./Components/invoice-generator/Invoice";
import InvoiceCreated from "./Components/invoice-generator/InvoiceCreated";
import Statement from "./Components/statement/Statement";
import InvitePeople from "./Components/invite-people/InvitePeople";
import ConnectNewAccount from "./Components/my-accounts/ConnectNewAccount";
import MyAccounts from "./Components/my-accounts/MyAccounts";
import BudgetReport from "./Components/manage-spending/BudgetReport";
import SpendingReport from "./Components/manage-spending/SpendingReport";
import MyBills from "./Components/manage-spending/my-bills/MyBills";
import AddBillers from "./Components/manage-spending/my-bills/AddBillers";
import Billers from "./Components/manage-spending/my-bills/Billers";
import CalendarView from "./Components/manage-spending/my-bills/CalendarView";
import MyTransaction from "./Components/my-transactions/MyTransaction";
import BudgetTracker from "./Components/manage-spending/budget/BudgetTracker";
import BudgetSetup from "./Components/manage-spending/budget/BudgetSetup";
import CreateBudget from "./Components/manage-spending/budget/CreateBudget";
import RetirementPlan from "./Components/plan-for-retirement/RetirementPlan";
import SaveAndInvest from "./Components/save-and-invest/SaveAndInvest";
import Credit from "./Components/credit/Credit";
import Overview from "./Components/overview/Overview";
import OverviewDetail from "./Components/overview/OverviewDetail";
import SplitPayment from "./Components/spilt-payment/SplitPayment";
import Reminder from "./Components/spilt-payment/Reminder";
import SettleUp from "./Components/spilt-payment/SettleUp";
import CreateGroup from "./Components/spilt-payment/CreateGroup";
import AddExpenses from "./Components/spilt-payment/AddExpenses";
import ViewByPerson from "./Components/spilt-payment/ViewByPerson";
import SplitSummary from "./Components/spilt-payment/SplitSummary";

function App() {
  return (
    <Routes>
      <Route>
        {/* Dashboard Route */}
        <Route path="/" element={<Dashboard />} />
        {/* Wallet Routes */}
        <Route path="/wallet" element={<Wallet />} />
        {/* Send-Money Routes */}
        <Route path="/new-transfer" element={<NewTransfer />} />

        {/*Card Routes  */}
        <Route path="/card" element={<Card />} />
        <Route path="/create-new-card" element={<CreateNewCard />} />
        <Route path="/create-company-card" element={<CreateCompanyCard />} />
        <Route path="/create-company-card2" element={<CreateCompanyCard2 />} />
        <Route path="/card-summary" element={<SummaryDetailsCards />} />

        {/* Schedule Transfer */}
        <Route
          path="/schedule-transfer-review"
          element={<ReviewScheduleTransfer />}
        />
        <Route path="/schedule-transfer" element={<ScheduleYourTransfer />} />

        {/* Convert Routes */}
        <Route path="/convert" element={<NewConversion />} />
        {/* Add Funds Routes */}
        <Route path="/add-funds" element={<AddFunds />} />

        {/* Recipient Route */}
        <Route path="/add-recipient" element={<AddRecipient />} />
        <Route path="/recipient" element={<Recipient />} />

        {/* Request Money */}
        <Route path="/request-money" element={<RequestMoney />} />
        <Route
          path="/request-money-summary"
          element={<RequestMoneySummary />}
        />

        {/* QR Payment   */}
        <Route path="/qr-payment" element={<QrPayment />} />

        {/* Statement  */}
        <Route path="/statement" element={<Statement />} />

        {/* Invoice Created */}
        <Route path="/invoice-generator" element={<Invoice />} />
        <Route path="/invoice-created" element={<InvoiceCreated />} />

        {/* Invite People */}
        <Route path="/invite-people" element={<InvitePeople />} />

        {/* My Account */}
        <Route path="/connect-new-account" element={<ConnectNewAccount />} />
        <Route path="/my-account" element={<MyAccounts />} />

        {/* My Spending */}
        <Route path="/budget-report" element={<BudgetReport />} />
        <Route path="/spending-report" element={<SpendingReport />} />

        {/* My Bills */}
        <Route path="/my-bills" element={<MyBills />} />
        <Route path="/addbiller" element={<AddBillers />} />
        <Route path="/biller" element={<Billers />} />
        <Route path="/biller-calendarview" element={<CalendarView />} />

        {/* My Transaction */}
        <Route path="/my-transaction" element={<MyTransaction />} />

        {/*Budget */}
        <Route path="/budget-tracking" element={<BudgetTracker />} />
        <Route path="/budget-setup" element={<BudgetSetup />} />
        <Route path="/create-budget" element={<CreateBudget />} />

        {/* Retirement */}
        <Route path="/retirement-plan" element={<RetirementPlan />} />

        {/* Save and Invest */}
        <Route path="/save&invest" element={<SaveAndInvest />} />

        {/* Credit */}
        <Route path="/credit" element={<Credit />} />

        {/* Overview */}
        <Route path="/overview" element={<Overview />} />
        <Route path={`/overview-details`} element={<OverviewDetail />} />

        {/* Split Payment */}
        <Route path="/split-payment" element={<SplitPayment />} />
        <Route path="/reminder" element={<Reminder />} />
        <Route path="/settleup" element={<SettleUp />} />
        <Route path="/create-group" element={<CreateGroup />} />
        <Route path="/add-expenses" element={<AddExpenses />} />
        <Route path="/viewbyperson" element={<ViewByPerson />} />
        <Route path="/split-summary" element={<SplitSummary />} />
      </Route>
    </Routes>
  );
}

export default App;
