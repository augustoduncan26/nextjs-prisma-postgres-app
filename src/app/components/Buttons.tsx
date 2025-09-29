"use client"

import React from "react"
import { useRouter } from "next/navigation"

const Buttons = () => {
  const router = useRouter();

  return (
    <div>
        <button className="btn-primary btn mb-3" onClick={()=> { router.push('/user') }}> Add New User </button>
    </div>
  )
}

export default Buttons