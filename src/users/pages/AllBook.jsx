import React, { useContext, useEffect, useState } from "react";
import Header from "../components/Header";
import BookstoreFooter from "../../components/BookstoreFooter";
import { Card } from "flowbite-react";
import { Link } from "react-router-dom";
import { AllBookAPI } from "../../services/allAPI";
import {searchContext} from "../../contextShareAPI/ContextShare";

function AllBooks() {
  //to hold token from localstorge
  const [token, setToken] = useState("");

  const [allbooks, setAllbooks] = useState([]);

  //state for filtering - to hold temp book deatails
  const [tempData , setTempData] = useState([])

  const{searchKey,setSearchKey} = useContext(searchContext)
  console.log(searchKey);
  

  const getAllBooks = async (searchKey ,token) => {
    const updatedToken = token.replace(/"/g, "");
    const reqHeader = {
      Authorization: `Bearer ${updatedToken}`,
    };
    console.log(reqHeader);

    try {
      const response = await AllBookAPI(searchKey,reqHeader);
      console.log(response);
      setAllbooks(response.data);
      setTempData(response.data) //assign values to temp state
      console.log(setTempData);
      
    } catch (err) {
      console.log("Error" + err);
    }
  };

  const handleFilter=(category)=>{
    console.log(category);
    if(category=="All"){
      setAllbooks(tempData)
    }else{
     setAllbooks(tempData.filter(item=>(item.category).toLowerCase().trim()==category.toLowerCase().trim()))

    }
    
  }

  useEffect(() => {
    setToken(sessionStorage.getItem("token"));
    if (token) {
      getAllBooks(searchKey,token);
    }
  }, [searchKey,token]);

  return (
    <>
      <Header />

      {token ? (
        <div>
          <section className="mb-15">
            <div>
              <div className="text-center mt-10 text-3xl">
                <h1>Collections</h1>
              </div>
              <div className="mt-5">
                <form class="max-w-md mx-auto">
                  <label
                    for="default-search"
                    class="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
                  >
                    Search
                  </label>
                  <div class="relative">
                    <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                      <svg
                        class="w-4 h-4 text-gray-500 dark:text-gray-400"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 20 20"
                      >
                        <path
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                        />
                      </svg>
                    </div>
                    <input
                      type="search" value={searchKey}
                      onChange={(e)=>setSearchKey(e.target.value)}
                      id="default-search"
                      class="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      placeholder="Search by Title"
                      required
                    />
                    <button
                      type="submit"
                      class="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    >
                      Search
                    </button>
                  </div>
                </form>
              </div>

              <div className="ml-10 mt-15 text-2xl">
                <h1>Filters</h1>
              </div>
              <div className="flex justify-evenly">
                <ul className="ml-10 mt-2 space-y-2">
                  <li className="flex items-center gap-3">
                    <input type="radio" name="category" id="" onClick={()=>handleFilter("All")} />
                    <label htmlFor="">All</label>
                  </li>
                  <li className="flex items-center gap-3">
                    <input type="radio" name="category" id="" onClick={()=>handleFilter("Literary Fiction")} />
                    <label htmlFor="">Literary Fiction</label>
                  </li>
                  <li className="flex items-center gap-3">
                    <input type="radio" name="category" id="" onClick={()=>handleFilter("Philosophy")}  />
                    <label htmlFor="">Philosophy</label>
                  </li>
                  <li className="flex items-center gap-3">
                    <input type="radio" name="category" id=""  onClick={()=>handleFilter("Thriller")} />
                    <label htmlFor="">Thriller</label>
                  </li>
                  <li className="flex items-center gap-3">
                    <input type="radio" name="category" id="" onClick={()=>handleFilter("Romance")} />
                    <label htmlFor="">Romance</label>
                  </li>
                  <li className="flex items-center gap-3">
                    <input type="radio" name="category" id=""  onClick={()=>handleFilter("Horror")}/>
                    <label htmlFor="">Horror</label>
                  </li>
                  <li className="flex items-center gap-3">
                    <input type="radio" name="category" id="" onClick={()=>handleFilter("Auto/Biography")} />
                    <label htmlFor="">Auto/Biography</label>
                  </li>
                  <li className="flex items-center gap-3">
                    <input type="radio" name="category" id="" onClick={()=>handleFilter("Self-Help")} />
                    <label htmlFor="">Self-Help</label>
                  </li>
                  <li className="flex items-center gap-3">
                    <input type="radio" name="category" id="" onClick={()=>handleFilter("Politics")} />
                    <label htmlFor="">Politics</label>
                  </li>
                  <li className="flex items-center gap-3">
                    <input type="radio" name="category " id="" onClick={()=>handleFilter("No-filter")}/>
                    <label htmlFor="">No-filter</label>
                  </li>
                </ul>

                <div class="flex-1">
                  <div className="flex flex-wrap justify-evenly">
                    {allbooks.length > 0
                      ? allbooks.map((book) => (
                          <Link to={`/veiwbook/${book._id}`}>
                            <Card href="#" className="max-w-sm">
                              <img src={book.imgUrl} alt="" style={{height:"300px",width:"250px"}}/>
                              <h5 className="text-2xl font-bold ">{book.title}</h5>
                              <p className="font-normal text-gray-700 dark:text-gray-400">
                                <span>Price : <strike>{book.price} </strike> {book.discountPrice} </span>
                              </p>
                            </Card>
                          </Link>
                        ))
                      : "No Books Found"}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="p-6">
          <img
            src="https://i.pinimg.com/originals/eb/17/d0/eb17d0925c49ef13af6e84cdfeaad079.gif"
            className="ms-90"
            alt=""
          />
          <p className="text-center">
            Please <Link to={"/login"}>Login </Link>to Continue
          </p>
        </div>
      )}

      <BookstoreFooter />
    </>
  );
}

export default AllBooks;
