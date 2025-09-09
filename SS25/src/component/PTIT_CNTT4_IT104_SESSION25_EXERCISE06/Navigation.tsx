import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
export default function Navigation() {
  return (
    <div>
      Trang quản lí
      <NavLink to="/navigation/home"></NavLink>
      <NavLink to="/navigation/detail"></NavLink>
      <NavLink to="/navigation/product"></NavLink>
      <div className='header'>
        phần đầu trang
      </div> <hr/>
        <Outlet></Outlet> <hr/>
      <div className='footer'>
        phần chân trang
      </div>
    </div>
  )
}
