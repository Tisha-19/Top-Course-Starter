import Card from './Card';
import { useState } from 'react';
const Cards=(props)=>{
    
    let courses=props.courses;
    let category=props.category;

    const [likedCourses,setLikedCourses]=useState([]);
    // returns you a list of all courses received from the api response
    const getCourses=()=>{
        if (!courses) return [];

        if(category==="All"){
            let allCourses=[];
            Object.values(courses).forEach((array)=>{
                array.forEach((course)=>{
                    allCourses.push(course);
                })
            })

            return allCourses;
        }
        else{
            //main sirf specific category ka data pass karungi
            return courses[category] || [];
        }
        
    }
    return(
        <div className='flex flex-wrap justify-center gap-4 mb-4'>
            {
                getCourses().length === 0
                ? <p className='text-white text-lg font-semibold'>No Data Found</p>
                : 
                getCourses().map((course)=>{
                    
                   return  <Card key={course.id}course={course} likedCourses={likedCourses} setLikedCourses={setLikedCourses}/>
                })
            }
        </div>
    )
  }
    

export default Cards;