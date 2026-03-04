import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Courses(){


const [courses,setCourses] = useState([]);
const [search,setSearch] = useState("");
const [name,setName] = useState("");
const [description,setDescription] = useState("");
const [totalCourses,setTotalCourses] = useState(0);
const [totalAssignments,setTotalAssignments] = useState(0);
const [completedTasks,setCompletedTasks] = useState(0);

const token = localStorage.getItem("token");

const fetchCourses = async () => {

const res = await axios.get(
"http://127.0.0.1:8000/api/courses/",
{
headers:{ Authorization:`Bearer ${token}` }
}
);

setCourses(res.data);

setTotalCourses(res.data.length);

};
const fetchAssignments = async () => {

const res = await axios.get(
"http://127.0.0.1:8000/api/assignments/",
{
headers:{ Authorization:`Bearer ${token}` }
}
);

setTotalAssignments(res.data.length);

const completed = res.data.filter(a => a.completed === true);

setCompletedTasks(completed.length);

};

useEffect(()=>{
fetchCourses();
fetchAssignments();
},[]);

const addCourse = async () => {

try{

await axios.post(
"http://127.0.0.1:8000/api/courses/",
{
name:name,
description:description
},
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

fetchCourses();
setName("");
setDescription("");

}catch(error){

console.log(error.response.data);   // ⭐ shows Django error
alert("Error adding course");

}

};
const deleteCourse = async(id)=>{

await axios.delete(
`http://127.0.0.1:8000/api/courses/${id}/`,
{ headers:{ Authorization:`Bearer ${token}` } }
);

fetchCourses();

};

const filteredCourses = courses.filter(course =>
course.name.toLowerCase().includes(search.toLowerCase())
);

return(

<>
<Navbar/>

<div className="container mt-4">

<h2 className="text-center mb-4">Course Dashboard</h2>

<input
className="form-control mb-3"
placeholder="Search Courses..."
onChange={(e)=>setSearch(e.target.value)}
/>

<div className="card p-3 mb-4">

<h4>Add Course</h4>

<input
className="form-control mb-2"
placeholder="Course Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
className="form-control mb-2"
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
/>

<button
className="btn btn-primary"
onClick={addCourse}
>
Add Course
</button>

</div>

<div className="row">

{filteredCourses.map(course => (

<div className="col-md-4 mb-3" key={course.id}>

<div className="card shadow">

<div className="card-body">

<h5>{course.name}</h5>

<p>{course.description}</p>

<Link
to={`/assignments/${course.id}`}
className="btn btn-success me-2"
>
Assignments
</Link>

<button
className="btn btn-danger"
onClick={()=>deleteCourse(course.id)}
>
Delete
</button>

</div>

</div>

</div>

))}

</div>

</div>
</>

);

}

export default Courses;