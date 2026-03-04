import { useState } from "react";

function ForgotPassword(){

const [email,setEmail] = useState("");

const handleReset = () => {

alert("Password reset link sent to email (Demo)");

};

return(

<div className="container">

<div className="row justify-content-center align-items-center vh-100">

<div className="col-md-4">

<div className="card shadow p-4">

<h3 className="text-center mb-4">
Forgot Password
</h3>

<input
className="form-control mb-3"
placeholder="Enter your email"
onChange={(e)=>setEmail(e.target.value)}
/>

<button
className="btn btn-warning w-100"
onClick={handleReset}
>
Send Reset Link
</button>

</div>

</div>

</div>

</div>

);

}

export default ForgotPassword;