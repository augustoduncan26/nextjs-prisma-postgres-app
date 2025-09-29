import React from 'react'
//import { prisma } from '../../../../library-prisma/prisma';
import { getUsers } from '../../components/user-actions';
import Link from 'next/link';
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

const DataTable = async () => {

  const users = await getUsers();

  return (
    <>
    <table className="table table-striped table-bordered table-hover">
        <thead>
            <tr>
            <th scope="col">#</th>
            <th scope="col">Email</th>
            <th scope="col">Name</th>
            <th scope="col">Created</th>
            <th scope="col">options</th>
            </tr>
        </thead>
        <tbody>
          {
            users && users.map((item, index) => (
              <tr key={index+1}>
                <td>{index+1}</td>
                <td>{item.email}</td>
                <td>{item.name}</td>
                <td>{item.created_at.toLocaleDateString()}</td>
                <td className='items-center'>
                  <div className='row'>
                    <div className='col-md-3'></div>
                    <div className='col-md-3'><Link href={`/user/${item.id}`} ><FaEdit /></Link></div>
                    <div className='col-md-3'><Link href={`/user-delete/${item.id}`} ><MdDeleteForever /></Link></div>
                    <div className='col-md-3'></div>
                  </div>
                </td>
              </tr>
            ))
          }
        </tbody>
    </table>
    </>
  )
}

export default DataTable;
