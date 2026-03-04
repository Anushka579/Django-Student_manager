import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDetail from "./pages/StudentDetail";

function App(){

return(

<Router>

<Routes>

<Route path="/" element={<Home/>} />

<Route path="/login" element={<Login/>} />

<Route path="/register" element={<Register/>} />

<Route path="/courses" element={<Courses/>} />

<Route path="/assignments/:courseId" element={<Assignments/>} />

<Route path="/forgot-password" element={<ForgotPassword />} />

<Route path="/dashboard" element={<Dashboard />} />

<Route path="/admin-dashboard" element={<AdminDashboard />} />

<Route path="/admin/student/:id" element={<StudentDetail />} />

<Route path="/dashboard" element={<Dashboard />} />

<Route path="/admin-dashboard" element={<AdminDashboard />} />

</Routes>

</Router>

);

}

export default App;