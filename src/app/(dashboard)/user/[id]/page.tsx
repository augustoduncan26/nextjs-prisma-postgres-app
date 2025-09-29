import React from 'react'
import { notFound } from 'next/navigation'
import { prisma } from '../../../../../library-prisma/prisma'
import UserForm from '../UserForm';

interface PageProps {
  params: {
    id: string;
  }
}

async function getUser(id: string) {
  try {
    const userId = parseInt(id);
    if (isNaN(userId)) {
      return null
    }

    const user = await prisma.user.findUnique({
      where: {
        id: userId
      },
    })

    return user;

  } catch (error) {
      console.error('Error fetching user:', error);
      return null;
  }
}

const EditUser = async( { params } : PageProps) => {

  const { id } = await params
  const user = await getUser(id);

  if (!user) {
    notFound();
  }

  return (
    <div className='container'>
      <div className='container mx-auto p-6'>
        <h3>Editing user: { user.email}</h3>

        {/** Form to edit */}
        <UserForm user={{
          id : user.id,
          name : user.name,
          email : user.email,
          password: ""
        }} />
      </div>
    </div>
  )
}

export default EditUser
