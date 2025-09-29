"use client"

import { updateUser } from '../../components/user-actions'
import Link from 'next/link'
import React, { FormEvent, useState } from 'react'

interface User {
    id : number
    name : string | null
    email :  string
    password: string
}

interface UserFormProps {
    user: User
}

const UserForm = ({ user } : UserFormProps) => {
    const [name, setName] = useState(user.name || '');
    const [email, setEmail] = useState(user.email || '');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');


    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);

        const data = {
           id : user.id,
           name: name,
           email: email,
           password: password 
        }

        try {
            await updateUser(data);
            setMessage('User updated successfully');

            setTimeout(()=>{
                setMessage('');
                setIsLoading(false);
            } , 2000);

        } catch (error) {
            setMessage(`Error when updating: ${error}`) 
            setIsLoading(false);
        }
    }

  return (
    <form onSubmit={handleSubmit} className='bg-white shadow rounded-lg p-6 max-w-xl'>
      <div className='mb-4'>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Name
        </label>
        <input 
        type='text'
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
        required
        />

        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input 
        type='text'
        id="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
        required
        disabled
        />

        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Password
        </label>
        <input 
        type='password'
        id="password"
        value={password}
        minLength={8}
        maxLength={20}
        onChange={(e) => setPassword(e.target.value)}
        className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
        
        />
        <small className="text-red-800">If you do not want to change your current password, leave this field blank.</small>
        </div>
        {
        message && (
          <div className="alert alert-success bg-green-200 shadow-md text-green-800 max-w-xl">{message}</div>
        )
      }

      <div className='mt-5 text-center'>
        <button
        type='submit'
        disabled={isLoading}
        className='btn btn-primary text-white py-2 px-4 rounded-mdhover:bg-blue-600 disabled:opacity-50'
        >
            {isLoading ? 'Updating...' : 'Update User' }
        </button>
    
      <Link className='col-md-5 ml-6 btn btn-secondary' href={'/'}> Return </Link>
      </div>
    </form>
  )
}

export default UserForm
