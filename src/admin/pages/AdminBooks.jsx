import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { TabItem, Tabs } from "flowbite-react";
import { Card } from "flowbite-react";
import { useState } from 'react';
import { GetBookAdminAPI,GetUserAdminAPI } from '../../services/allAPI';
import { useEffect } from 'react';



function AdminBooks() {
  const [token, setToken] = useState("");


  const [adminBook,setAdminBook] = useState([])
  const [adminUser,setAdminUser] = useState([])

  const getAllUserAdmin = async(token)=>{
    const updatedToken = token.replace(/"/g, "");
    const reqHeader = {
      Authorization: `Bearer ${updatedToken}`,
    };
    console.log(reqHeader);
    try{
      const response = await GetUserAdminAPI(reqHeader)
      console.log(response);
      setAdminUser(response.data)
      console.log(setAdminUser);
      
      
    }catch(err){
      console.log("error"+err);
      
    }
  }

  const getAllBookAdmin = async(token)=>{
    const updatedToken = token.replace(/"/g, "");
    const reqHeader = {
      Authorization: `Bearer ${updatedToken}`,
    };
    try {
      const response = await GetBookAdminAPI(reqHeader)
      console.log(response);
        setAdminBook(response.data)
      console.log(setAdminBook);

      
    } catch (error) {
      console.log("error"+error);
      
    }
  }

  useEffect(()=>{
     setToken(sessionStorage.getItem("token"));
     if(token){
       getAllBookAdmin(token),
       getAllUserAdmin(token)
     }
   
  },[token])

  return (
    <div>
      <AdminHeader />
      <section>
        <div className="flex">
          <div className="w-64 ...">
            <AdminSidebar />
          </div>

          <section className='text-center p-5'>
            <h3 className='text-3xl fond-bold mb-4'>New Arrivals</h3>


            <Tabs aria-label="Full width tabs" variant="fullWidth">
              <TabItem title="Book List" >
                
                {
                  adminBook.length>0?
                  adminBook.map((item)=>(
                    <div className=' gap-5 flex flex-wrap justify-evenly '>
                  {/* card 1 */}
                  <div className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                    <a href="#">
                      <img className="p-8 rounded-t-lg" src={item.imgUrl} alt="product image" />
                    </a>
                    <div className="px-5 pb-5">
                      <a href="#">
                        <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">{item.title}</h5>
                      </a>
                      <div className="flex items-center mt-2.5 mb-5">
                        <div className="flex items-center space-x-1 rtl:space-x-reverse">
                          <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                          </svg>
                          <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                          </svg>
                          <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                          </svg>
                          <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                          </svg>
                          <svg className="w-4 h-4 text-gray-200 dark:text-gray-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                          </svg>
                        </div>
                        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-sm dark:bg-blue-200 dark:text-blue-800 ms-3">5.0</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold text-gray-900 dark:text-white">${item.price}</span>
                        <a href="#" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Add to cart</a>
                      </div>
                    </div>
                  </div>
                  

                 

                </div>
                  )):"No books found"
                }

                
              </TabItem>

              <TabItem title="Users" >
                
                  {
                  adminUser.length>0?
                  adminUser.map((item)=>(
                    <div class="grid grid-flow-col grid-rows-4 gap-4">
                    <div>
                      <Card href="#" className="max-w-sm w-full max-w-4xl shadow-lg" >
                        <h6 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                          {item._id}
                        </h6>
                        <div className='flex'>
                          <img src="https://media.istockphoto.com/id/1495088043/vector/user-profile-icon-avatar-or-person-icon-profile-picture-portrait-symbol-default-portrait.jpg?s=612x612&w=0&k=20&c=dhV2p1JwmloBTOaGAtaA3AW1KSnjsdMt7-U_3EZElZ0=" alt="" width={"100px"} className='rounded-full mx-3 ' />

                          <div>
                            <h6 className="text-2xl font-semibold text-blue-700 mx-3 ">{item.username}</h6>
                            <p className="text-md text-orange-600 mx-3">{item.email} </p>
                          </div>

                        </div>
                      </Card>
                    </div>
                    
                  </div>
                  )):"no users"
                  }
                
              </TabItem>


            </Tabs>



          </section>

        </div>
      </section>
    </div>
  )
}

export default AdminBooks