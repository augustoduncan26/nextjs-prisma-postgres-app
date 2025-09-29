"use client"

import Link from 'next/link'
import React, { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { addUser } from '../../components/user-actions'

const AddUser = () => {

    const [name, setName]           = useState('');
    const [email, setEmail]          = useState('');
    const [password, setPassword]   = useState('');
    const [message, setMessage]     = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router                    = useRouter();

    const handleAddUser = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const data = {
            name: formData.get("name") as string,
            email: formData.get("email") as string,
            password: formData.get("password") as string,
        }

         setIsLoading(true);

         try {
            await addUser(data);
            setMessage("User added successfully, redirecting to the main page");
            setTimeout(()=> {
                setIsLoading(false);
                router.push('/');
            },2000)

         } catch (error) {
            setIsLoading(false);
            setMessage(String(error));
         }
    }
    
  return (
    <div className='container'>
      <h3>Add New User</h3>
      <div className='col-md-6'>
        {
            message && (
                <div className='alert alert-success bg-green-200 shadow-md text-green 800 max-w-xl'>
                    { message }
                </div>
            )
        }
        <form method='post' onSubmit={handleAddUser} className='bg-white shadow rounded-lg p-6 max-w-xl'>
            <input required name='name' id='name' type="text" className='form-control mt-2 mb-3' value={name} onChange={(e) => setName(e.target.value)} placeholder='Name' />
            <input required name='email' id='email' type="email" className='form-control mt-2 mb-3' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' />
            <input required name='password' id='password' type="password" className='form-control mt-2 mb-3' value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password' />
            <small className='text-red-800'>Password must be between 8 and 20 characters</small>
            <div className='mt-5 text-center'>
                <button className='col-md-3 btn btn-primary' type='submit' disabled={isLoading}>
                    {isLoading ? 'Adding User...' : 'Add User'}
                </button>
                <Link href={'/'} className='col-md-3 ml-6 btn btn-secondary'> Return </Link>
            </div>
        </form>
      </div>
    </div>
  )
}

export default AddUser
