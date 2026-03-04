import { useEffect,useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

function Assignments(){

const {courseId} = useParams();

const [assignments,setAssignments] = useState([]);
const [title,setTitle] = useState("");

const token = localStorage.getItem("token");

const fetchAssignments = async()=>{

const res = await axios.get(
"http://127.0.0.1:8000/api/assignments/",
{
headers:{ Authorization:`Bearer ${token}` }
}
);

const filtered = res.data.filter(
a => a.course === parseInt(courseId)
);

setAssignments(filtered);

};

useEffect(()=>{
fetchAssignments();
},[]);

const addAssignment = async()=>{

await axios.post(
"http://127.0.0.1:8000/api/assignments/",
{
title,
course:courseId,
completed:false
},
{
headers:{ Authorization:`Bearer ${token}` }
}
);

setTitle("");
fetchAssignments();

};

const toggleComplete = async(a)=>{

await axios.put(
`http://127.0.0.1:8000/api/assignments/${a.id}/`,
{
...a,
completed:!a.completed
},
{
headers:{ Authorization:`Bearer ${token}` }
}
);

fetchAssignments();

};

return(

<>
<Navbar/>

<div className="container mt-4">

<h2 className="text-center mb-4">Assignments</h2>

<div className="card p-3 mb-3">

<input
className="form-control mb-2"
placeholder="New Assignment"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<button
className="btn btn-primary"
onClick={addAssignment}
>
Add Assignment
</button>

</div>

<ul className="list-group">

{assignments.map(a => (

<li
key={a.id}
className="list-group-item d-flex justify-content-between"
>

<div>

<input
type="checkbox"
checked={a.completed}
onChange={()=>toggleComplete(a)}
className="me-2"
/>

{a.title}

</div>

<span className={
a.completed ?
"badge bg-success":
"badge bg-warning"
}>
{a.completed ? "Done":"Pending"}
</span>

</li>

))}

</ul>

</div>

</>

);

}

export default Assignments;