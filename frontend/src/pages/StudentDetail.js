import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from"../components/Navbar";

function StudentDetail(){

const {id} = useParams();
const navigate = useNavigate();

const [student,setStudent] = useState({});
const [courses,setCourses] = useState([]);
const [assignments,setAssignments] = useState([]);

const token = localStorage.getItem("token");

useEffect(()=>{
fetchStudent();
},[]);

const fetchStudent = async ()=>{

const res = await axios.get(
`http://127.0.0.1:8000/api/students/${id}/`,
{
headers:{ Authorization:`Bearer ${token}` }
}
);

setStudent(res.data);
setCourses(res.data.courses);
setAssignments(res.data.assignments);

};

const completed = assignments.filter(a => a.completed === true);

return(

<>
<Navbar/>

<div className="container mt-4">

<button
className="btn btn-secondary mb-3"
onClick={()=>navigate("/admin-dashboard")}
>
⬅ Back to Admin Dashboard
</button>

<h2 className="text-center mb-4">
Student: {student.username}
</h2>

<div className="row text-center mb-4">

<div className="col-md-4">

<div className="card bg-primary text-white p-3">

<h5>Total Courses</h5>

<h3>{courses.length}</h3>

</div>

</div>

<div className="col-md-4">

<div className="card bg-warning text-white p-3">

<h5>Total Assignments</h5>

<h3>{assignments.length}</h3>

</div>

</div>

<div className="col-md-4">

<div className="card bg-success text-white p-3">

<h5>Completed</h5>

<h3>{completed.length}</h3>

</div>

</div>

</div>

<h4>Courses</h4>

<div className="row mb-4">

{courses.map(course => (

<div key={course.id} className="col-md-4">

<div className="card p-3 shadow">

<h5>{course.name}</h5>

<p>{course.description}</p>

</div>

</div>

))}

</div>

<h4>Assignments</h4>

<ul className="list-group">

{assignments.map(a => (

<li
key={a.id}
className="list-group-item d-flex justify-content-between"
>

{a.title}

<span
className={
a.completed
? "badge bg-success"
: "badge bg-warning"
}
>
{a.completed ? "Completed" : "Pending"}
</span>

</li>

))}

</ul>

</div>

</>

);

}

export default StudentDetail;