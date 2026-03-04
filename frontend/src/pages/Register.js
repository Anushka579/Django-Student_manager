import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register(){

const [username,setUsername] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [role,setRole] = useState("student");

const navigate = useNavigate();

const registerUser = async () => {

try{

await axios.post(
"http://127.0.0.1:8000/api/register/",
{
username,
email,
password,
role
}
);

alert("Registration Successful");

navigate("/login");

}catch(error){

alert("Registration Failed");

}

};

return(

<div className="container">

<div className="row justify-content-center align-items-center vh-100">

<div className="col-md-4">

<div className="card shadow p-4">

<h3 className="text-center mb-4">
Register
</h3>

<input
className="form-control mb-3"
placeholder="Username"
onChange={(e)=>setUsername(e.target.value)}
/>

<input
className="form-control mb-3"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
className="form-control mb-3"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<select
className="form-control mb-3"
onChange={(e)=>setRole(e.target.value)}
>

<option value="student">
Register as Student
</option>

<option value="admin">
Register as Admin
</option>

</select>

<button
className="btn btn-success w-100"
onClick={registerUser}
>
Register
</button>

<div className="text-center mt-3">

Already have an account?

<Link to="/login"> Login</Link>

</div>

</div>

</div>

</div>

</div>

);

}

export default Register;