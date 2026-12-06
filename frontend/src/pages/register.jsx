import { useState } from "react";
function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully");
    console.log("Form submitted successfully");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);
    
  };

  return (
    <div>
      <form onSubmit={handleSubmit}className="w-96 bg-white p-8 rounded-xl shadow-lg flex flex-col gap-5">
        <h1 className="text-2xl font-bold text-center text-blue-600">Registration Form</h1>
        <input type="text" required placeholder="Enter your name: " vale={name} onChange={(e)=>setName(e.target.value)}className="border border-blue-300 p-2 rounded text-gray-800"/><br></br>
        <input type="email" required placeholder="Enter your email: " value={email} onChange={(e) => setEmail(e.target.value)}className="border border-blue-300 p-2 rounded text-gray-800"/><br></br>
        <input type="password" required placeholder="Enter your password: " value={password} onChange={(e) => setPassword(e.target.value)}className="border border-blue-300 p-2 rounded text-gray-800"/><br></br>

        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Submit The Form</button>
      </form>
    </div>
  );
}

export default App;