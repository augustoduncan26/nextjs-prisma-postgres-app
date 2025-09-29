import { notFound } from 'next/navigation';
import { getUser } from '../../../components/user-actions';
import React from 'react'
import UserForm from './UserForm';

interface PageProps {
  params: {
    id: string
  }
}

const DeleteUser = async ( { params } : PageProps) => {

  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    notFound();
  }
  return (
    <div className='container'>
      <div className='container mx-auto-p6'>
        <h3>Delete Users: {user.name}</h3>
        <UserForm user={user} />
      </div>
    </div>
  )
}

export default DeleteUser
