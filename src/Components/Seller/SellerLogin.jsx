import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../Context/AppContext';


const SellerLogin = () => {
 const {isSeller,setIsSeller,navigate}= useAppContext()
 const [Email , setEmail]=useState("");
 const [ password , setPassword] = useState("");

 const onSubmitHandler = async (event) => {
    event.preventDefault()
    setIsSeller(true)
 }


 useEffect(()=>{
    if(isSeller){
        navigate("/seller")
    }
 },[isSeller])


  return !isSeller && (
    <form onSubmit={onSubmitHandler} className='min-h-screen flex itens-center text-sm text-gray-600'>
 <div className='m-auto items-start p-8 py-12 min-w-80 sm:min-w-88  flex flex-col gap-5  rounded-lg shadow-xl border border-gray-200 '>
    <p className='text-2xl font-medium '>
        <span className='text-primary  '>Seller </span> Login
    </p>
    <div className='w-full'>
        <p>Email</p>
        <input type="email" className='border border-gray-200 rounded w-full p-2 mt-1 outline-primary'
       onChange={(e) => setEmail (e.target.value)} value={Email}
        required/>

    </div>
    <div className='w-full'>
        <p>password</p>
        <input type="password" placeholder='enter your password' className='border border-gray-200 rounded w-full p-2 mt-1 outline-primary'
        required
        onChange={(e) => setPassword (e.target.value)} value={password}
        />

    </div>
    <button className='bg-primary text-white w-full rounded-md cursor-pointer'>Login</button>
 </div>
</form>
  )
}

export default SellerLogin