import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login(){

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");
const [role,setRole] = useState("student");

const navigate = useNavigate();

const loginUser = async () => {

try{

const res = await axios.post(
"http://127.0.0.1:8000/api/login/",
{
username,
password
}
);

localStorage.setItem("token",res.data.access);

const user = await axios.get(
"http://127.0.0.1:8000/api/me/",
{
headers:{ Authorization:`Bearer ${res.data.access}` }
}
);

if(user.data.role === "admin"){

navigate("/admin-dashboard");

}else{

navigate("/dashboard");

}

}catch(error){

alert("Invalid login credentials");

}

};

return(

<div className="container">

<div className="row justify-content-center align-items-center vh-100">

<div className="col-md-4">

<div className="card shadow p-4">

<h3 className="text-center mb-4">
Login
</h3>

<input
className="form-control mb-3"
placeholder="Username"
onChange={(e)=>setUsername(e.target.value)}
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
Login as Student
</option>

<option value="admin">
Login as Admin
</option>

</select>

<button
className="btn btn-primary w-100"
onClick={loginUser}
>
Login
</button>

<div className="text-center mt-3">

<Link to="/forgot-password">
Forgot Password?
</Link>

</div>

<div className="text-center mt-2">

Don't have an account?

<Link to="/register"> Register</Link>

</div>

</div>

</div>

</div>

</div>

);

}

export default Login;