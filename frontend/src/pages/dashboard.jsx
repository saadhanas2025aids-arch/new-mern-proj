import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function Dashboard() {
    const location = useLocation();
    const[userdata, setUserdata] = useState("");
    
    function displaydata(){
       setUserdata(location.state);
       console.log(userdata)
    }  
    const [count,setCount]=useState(0);
    useEffect(()=>{
        setUserdata(count+1);
    },[])
    console.log(count)

   
    return ( 
        <>
           
            <div>
            <h1>DASHBOARD</h1>
            </div>
        </>
     );
}

export default  Dashboard;