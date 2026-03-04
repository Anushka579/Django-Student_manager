import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Dashboard(){

const [totalCourses,setTotalCourses] = useState(0);
const [totalAssignments,setTotalAssignments] = useState(0);
const [completedTasks,setCompletedTasks] = useState(0);

const token = localStorage.getItem("token");

const navigate = useNavigate();

useEffect(()=>{
fetchStats();
},[]);

const fetchStats = async()=>{

try{

const courses = await axios.get(
"http://127.0.0.1:8000/api/courses/",
{
headers:{ Authorization:`Bearer ${token}` }
}
);

const assignments = await axios.get(
"http://127.0.0.1:8000/api/assignments/",
{
headers:{ Authorization:`Bearer ${token}` }
}
);

setTotalCourses(courses.data.length);

setTotalAssignments(assignments.data.length);

const completed = assignments.data.filter(a => a.completed === true);

setCompletedTasks(completed.length);

}catch(error){

console.log(error);

}

};

return(

<>
<Navbar/>

<div className="container mt-4">

<h2 className="text-center mb-4">
Student Dashboard
</h2>

<div className="row text-center mb-4">

<div className="col-md-4">

<div className="card bg-primary text-white p-3 shadow">

<h4>Total Courses</h4>

<h2>{totalCourses}</h2>

</div>

</div>

<div className="col-md-4">

<div className="card bg-warning text-white p-3 shadow">

<h4>Total Assignments</h4>

<h2>{totalAssignments}</h2>

</div>

</div>

<div className="col-md-4">

<div className="card bg-success text-white p-3 shadow">

<h4>Completed Tasks</h4>

<h2>{completedTasks}</h2>

</div>

</div>

</div>

<div className="text-center">

<button
className="btn btn-primary me-3"
onClick={()=>navigate("/courses")}
>
Manage Courses
</button>

<button
className="btn btn-success"
onClick={()=>navigate("/courses")}
>
View Assignments
</button>

</div>

</div>

</>

);

}

export default Dashboard;