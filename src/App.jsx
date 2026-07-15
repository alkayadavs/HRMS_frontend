import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Dashboard from "./component/admin/Dashboard";
// import Attendance from "./component/admin/pages/Attendance";
// import Employes from "./component/admin/pages/Employes";
// import LeaveRequests from "./component/admin/pages/LeaveRequests";
import PayRoll from "./component/admin/pages/PayRoll";
import Performance from "./component/admin/pages/Performance";
import Reports from "./component/admin/pages/Reports";
import Settings from "./component/admin/pages/Settings";
import Signup from "./component/SignupPage/Signup";
let Login = lazy(() => import("./component/LoginPage/Login"));
let Panel = lazy(() => import("./component/admin/panel"));
let Dashboard = lazy(() => import("./component/admin/Dashboard"));
let Attendance = lazy(() => import("./component/admin/pages/Attendance"));
let Employes = lazy(() => import("./component/admin/pages/Employes"));
let LeaveRequests = lazy(() => import("./component/admin/pages/LeaveRequests"));
import EmployeePanel from "./component/Employeepanel/EmployeePanel";
import EmployeeDashbord from "./component/Employeepanel/pages/EmployeeDashbord";
import EmpAttendance from "./component/Employeepanel/pages/EmpAttendance";
import EmpProfile from "./component/Employeepanel/pages/EmpProfile";

function App() {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <BrowserRouter>
          <Routes>
            {/* Admin route */}
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route path="/panel" element={<Panel />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="leave" element={<LeaveRequests />} />
              <Route path="payroll" element={<PayRoll />} />
              <Route path="reports" element={<Reports />} />
              <Route path="setting" element={<Settings />} />
              <Route path="performance" element={<Performance />} />
              <Route path="employes" element={<Employes />} />
            </Route>

            {/* employee route */}
            <Route path="employee" element={<EmployeePanel />}>
              <Route index element={<EmployeeDashbord />} />
              <Route path="dashboard" element={<EmployeeDashbord />} />
              <Route path="attendance" element={<EmpAttendance />} />
              <Route path="profile" element={<EmpProfile />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Suspense>
    </>
  );
}

export default App;
