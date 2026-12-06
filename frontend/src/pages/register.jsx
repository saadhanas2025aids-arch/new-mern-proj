

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { registerschema } from "../components/FormSchema/registerschema";


function Register(){
    const navigate=useNavigate();
    const{register,handleSubmit,formState:{errors}}= useForm({
        resolver: zodResolver(registerschema)
    })

const onSubmit2 = async (data) => {
    console.log(data);
    alert("Registered Successfully");
    navigate("/login",{
      state: data
    });
};



  return (
    <div>
<form onSubmit={handleSubmit(onSubmit2)} className="w-96 bg-white p-8 rounded-xl shadow-lg flex flex-col gap-5">        <h1 className="text-2xl font-bold text-center text-blue-600">Registration Form</h1>
        <input type="text" required placeholder="Enter your name: " {...register("name")}className="border border-blue-300 p-2 rounded text-gray-800"/><br></br>
        {errors.name && <p className="text-red-500 text- sm">{errors.name.message}</p>}
        <input type="email" required placeholder="Enter your email: "{...register("email")} className="border border-blue-300 p-2 rounded text-gray-800"/><br></br>
        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
        <input type="password" required placeholder="Enter your password: " {...register("password")} className="border border-blue-300 p-2 rounded text-gray-800"/><br></br>
        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
      

        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Submit The Form</button>
      </form>
    </div>
  );
}

export default Register;