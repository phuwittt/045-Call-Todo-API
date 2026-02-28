import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <> 
    <div className="flex justify-between items-center p-2 shadow-md ">
        <div className="flex space-x-14">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        </div>

        <div className="flex space-x-14">
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
        </div>

    </div>
    </>
  )
}

export default Navbar