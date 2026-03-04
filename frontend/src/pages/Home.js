import { Link } from "react-router-dom";

function Home(){

return(

<div className="container text-center mt-5">

<h1 className="mb-4">
Welcome to Student Management System
</h1>

<p className="mb-4">
Manage your courses and assignments easily.
</p>

<div>

<Link
to="/login"
className="btn btn-primary me-3"
>
Login
</Link>

<Link
to="/register"
className="btn btn-success"
>
Register
</Link>

</div>

</div>

);

}

export default Home;