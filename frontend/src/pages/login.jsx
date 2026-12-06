
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const location=useLocation();

  const [logindata, setlogindata] = useState({
    email: "",
    password: ""
  });

function handlesubmit(e) {
    e.preventDefault();

    const registerdata = location.state;

    console.log("Login Data", logindata);
    console.log("Registered data:", registerdata);

    if (!registerdata) {
        alert("Please register first!");
        navigate("/register");
        return;
    }

    if (
        logindata.email === registerdata.email &&
        logindata.password === registerdata.password
    ) {
        alert("Successful Login");
        navigate("/dashboard");
    } else {
        alert("Invalid Credentials");
    }
}
  function handlechange(e) {
    setlogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-green-300 p-3">
      <form onSubmit={handlesubmit} className="w-full max-w-md border border-red-700 bg-white p-4 rounded-xl shadow-md space-y-3">
        <h2 className="text-xl font-bold text-center text-green-600">LOGIN PAGE</h2>

        <input type="email" required placeholder="Enter your email" name="email" onChange={handlechange} className="w-full border border-red-700 rounded-md px-3 py-2" />

        <input type="password" required placeholder="Enter your password" name="password" onChange={handlechange} className="w-full border border-red-700 rounded-md px-3 py-2" />

        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md">Submit</button>
      </form>
    </div>
  );
}

export default Login;
