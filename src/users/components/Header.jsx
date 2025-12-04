import React, { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { Link } from "react-router-dom";



function Header() {

  //to hold user details
  const [userData , setUserData ] = useState({})

  //to get user details
  // let userDetails = JSON.parse(sessionStorage.getItem('userDetails'))
  console.log(userData);

  useEffect(()=>{
    setUserData(JSON.parse(sessionStorage.getItem('userDetails')) )
  },[])
  

  return (



    
 <div>
    <Navbar>
      <NavbarBrand href="https://flowbite-react.com">
        <img src="../public/download.png" className="mr-3 h-6 sm:h-15 w-15" alt="Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">BOOK STORE</span>
      </NavbarBrand>
      <div className="flex md:order-2">
       {
        userData?
        <Dropdown 
          arrowIcon={false}
          inline
          label={
            <Avatar alt="User settings" img={userData.profile} rounded/>
          }
        >
          <img src="https://cdn-icons-png.flaticon.com/512/6522/6522516.png" alt="" />
          <DropdownHeader>
            <span className="block text-sm">{userData.name}</span>
            <span className="block truncate text-sm font-medium">{userData.email}</span>
          </DropdownHeader>
          <Link to={"/profile"}><DropdownItem>Profile</DropdownItem></Link>
          <DropdownDivider />
          <DropdownItem>Logout</DropdownItem>
        </Dropdown> : 
        <Link to={'/login'}>
        <Button href="/login" color="dark">Login</Button></Link>}
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        <Link to={"/"} className="text-amber-50">Home</Link>
        <Link to={"/allbooks"} className="text-amber-50">Book</Link>
        <Link to={"/careers"} className="text-amber-50">Carrier</Link>
        <Link to={"/contact"} className="text-amber-50">Contact</Link>
      </NavbarCollapse>
    </Navbar> 

    
  </div>

  )
 
}

export default Header;
