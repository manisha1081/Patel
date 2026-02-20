import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Create = () => {
    const [values,setValues]=useState({
        name:"",
        email:"",
        password:"",
        des:"",
        hobby:"",
    })
    const navigate=useNavigate();
    const submitHandler=(e)=>{
        e.preventDefault();

        const formData=new FormData();

        formData.append("name", values.name);
        formData.append("email", values.email);
        formData.append("password", values.password);
        formData.append("des", values.des);
        formData.append("hobby", values.hobby);
        formData.append("image", values.image);



        axios.post('http://localhost:8001/student', formData,{
          Headers:{
            "content-type":"multipart/form-data"
          }
        })
        .then(res=>{
            console.log(res);
            navigate('/');
        })
        .catch(err=>console.log(err))
    }
  return (
    <div className='flex h-[100vh] bg-emerald-300 justify-center items-center'>

      <div className='w-[700px] bg-amber-50 rounded-2xl p-4'>

        <form onSubmit={submitHandler}>
            <h1>Add Students</h1>
            <div className='mb-2'>
                <level>Name</level>
               <input type="text" placeholder="enter your name" className="input input-warning w-full" 
               onChange={e=>setValues({...values,name: e.target.value})}
               />

            </div>
             <div className='mb-2'>
                <level>Email</level>
                <input type="email" placeholder="enter your email" className="input input-warning w-full" 
                onChange={e=>setValues({...values,email: e.target.value})}
                />
            </div>
             <div className='mb-2'>
                <level>Password</level>
                <input type="text" placeholder="enter your password" className="input input-warning w-full" 
                onChange={e=>setValues({...values,password: e.target.value})}
                />
            </div>
              <div className='mb-2'>
                <level>Des</level>
                <input type="text" placeholder="enter @fdgukld" className="input input-warning w-full" 
                onChange={e=>setValues({...values,des: e.target.value})}
                />
            </div>

            <div className='mb-2'>
                <level>Hobby</level>
                <input type="hobby" placeholder="enter your hobby"
                className="input input-warning w-full" 
                onChange={e=>setValues({...values,hobby: e.target.value})}
                />
            </div>

            <div className='mb-2'>
              <label>Image</label>
              <input
                   type="file"
                   className="file-input file-input-bordered w-full"
                   onChange={e=> setImage(e.target.files[0])}
                   required
                   />
            </div>
            <button className='btn btn-secondary m-2'>SUBMIT</button>
        </form>
      </div>
    </div>
  )
}

export default Create