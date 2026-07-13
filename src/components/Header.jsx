import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <>
      <Link to='/'>Home</Link>
      <Link to='/products'>Products</Link>
      <Link to='/cart'>Cart</Link>
    </>
  )
}

export default Header
