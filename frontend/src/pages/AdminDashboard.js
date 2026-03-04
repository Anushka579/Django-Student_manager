import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function AdminDashboard(){

const [students,setStudents] = useState([]);

const token = localStorage.getItem("token");

useEffect(()=>{

fetchStudents();

},[]);

const fetchStudents = async()=>{

const res = await axios.get(
"http://127.0.0.1:8000/api/students/",
{
headers:{ Authorization:`Bearer ${token}` }
}
);

setStudents(res.data);

};

return(

<>
<Navbar/>

<div className="container mt-4">

<h2 className="text-center mb-4">
Admin Dashboard
</h2>

<table className="table">

<thead>

<tr>

<th>Student</th>

<th>Courses</th>

<th>Assignments</th>

<th>Details</th>

</tr>

</thead>

<tbody>

{students.map(student=>(

<tr key={student.id}>

<td>{student.username}</td>

<td>{student.courses}</td>

<td>{student.assignments}</td>

<td>

<Link
to={`/admin/student/${student.id}`}
className="btn btn-primary"
>
View
</Link>

</td>

</tr>

))}

</tbody>

</table>

</div>

</>

);

}

export default AdminDashboard;