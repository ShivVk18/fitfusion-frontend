
import React, { useState } from "react";
import { useToast } from "../../contexts/ToastContext";

export default function SignIn () {
    const { showToast } = useToast();
    const [formData,setFormdata] = useState({
          userName:"",
          email:"",
          password:""
    })

    const [formType,setFormType] = useState(1)

    const handleFormType = () => {
         setFormType((prev) => prev === 1 ? 2:1)
    }

    const handleSubmit  = (e) => { 
        e.preventDefault()
        const formdata = new FormData()

        formdata.append('formtype',formType)
        if(formType === 1){
             if(formData.email.length===0 || formData.password.length === 0 ){
                showToast("Please fill in your email and password carefully", "error")
                return;
             }
             formdata.append('email',formData.email)
             formdata.append('password',formData.password)
        }
        if(formType === 2){
             if(formData.userName.length===0 || formData.password.length === 0 ){
                showToast("Please fill in your username and password carefully", "error")
                return;
             }

             formData.append('userName',formData.userName)
             formdata.append('password',formData.password)
        }

        console.log(formdata)
    } 
    return (

        
        <div>
            <form method="post" onSubmit={handleSubmit}>

               <button onClick={handleFormType}>Toggle FormType</button>
               <div>
                {
                   formType === 1 ? <>  <input type="text" value={formData.email} onChange={(e)=> setFormdata({...formData,email:e.target.value})} placeholder="Enter your email"/>
               </> : <>  <input type="text" value={formData.userName} onChange={(e)=> setFormdata({...formData,userName:e.target.value})}  placeholder="Enter your Username"/>
               </>
                }
              </div> 

              <div>
                <input type="text" value={formData.password} onChange={(e) => setFormdata({...formData,
                    password:e.target.value
                })} />
              </div>

              <button type="submit">Submit</button>
            </form>
        </div>
    )
}