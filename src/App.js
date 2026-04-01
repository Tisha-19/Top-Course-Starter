import React, { useEffect, useState } from "react";
import NavBar from "./components/NavBar"
import Filter from "./components/Filter"
import Cards from "./components/Cards"
import Spinner from "./components/Spinner"
import {apiUrl,filterData} from "./data";
import { toast } from "react-toastify";
const App=()=>{
  const [courses,setCourses]=useState(null);
  const[loading,setLoading]=useState(true);
  const[category,setCategory]=useState(filterData[0].title);
  useEffect(
    ()=>{
      const fetchData=async()=>{
        setLoading(true);
        try{
          const response=await fetch(apiUrl);
          const data=await response.json();
          // save data into a variable 
          setCourses(data.data);
        }
        catch(error){
          toast.error("Something went wrong");
        }
        setLoading(false);
      }
      fetchData();
    },[]
  )
  return(
    <div className="flex flex-col min-h-screen bg-bgDark2 ">
      <NavBar/>
      <div className="">
            <Filter filterData={filterData} category={category} setCategory={setCategory}/>
        <div className="w-11/12 max-w-[1200px] mx-auto flex justify-center items-center min-h-[50vh] flex-wrap">
          {
            loading?(<Spinner/>):(<Cards courses={courses} category={category} />)
          }
        </div>
      </div>
    </div>
  )
};

export default App;
