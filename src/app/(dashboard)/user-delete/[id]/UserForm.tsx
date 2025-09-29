"use client"

import { deleteUser } from '../../../components/user-actions'
import Link from 'next/link'
import React, { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation'; 

interface User {
    id : number
}

interface UserFormProps {
    user : User
}

const UserForm = ( {user } : UserFormProps ) => {

    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const route = useRouter();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await deleteUser(user.id);
            if (response.success == true) {
                setMessage("User deleted successfully, redirecting to the main page.");
                setTimeout(()=>{
                    setIsLoading(false);
                    route.push('/');
                },2000);
            }

        } catch (error) {
            setMessage(`Error: There are some errors when trying to eliminate: ${error}`);
            setIsLoading(false);
        }

    }

  return (
    <form onSubmit={handleSubmit} className='bg-white shadow rounded-lg p-6 max-w-xl'>
      {
        message && (
            <div className='alert alert-success bg-green-200 shadow-md text-green-800 max-w-xl'>
                {message}
            </div>
        )
      }
      <div className='text-center'>
        <button
        type='submit'
        disabled={isLoading}
        className='btn btn-primary text-white py-2 px-4 rounded-mdhover:bg-blue-600 disabled:opacity-50"'>
        {isLoading ? 'Deleting...' : 'Delete User'}
        </button>
        <Link className='col-md-5 ml-6 btn btn-secondary' href={'/'}> Return </Link>
      </div>
    </form>
  )
}

export default UserForm
