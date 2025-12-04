import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

//function to call API end points
//1 register user
export const registerUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}

//2 login user
export const loginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}

//  3 google login user
export const GoogleloginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}

//  4 addbook
export const addBookAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addBook`,reqBody,reqHeader)
}

//5 gethome books
export const HomeBookAPI = async()=>{
    return await commonAPI('GET',`${serverURL}/api/homeBooks`,{},{})
}

//6 get all books
export const AllBookAPI = async(searchKey,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getBook?search=${searchKey}`,{},reqHeader)
}

//7 view a particular book
export const ViewBookAPI = async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/veiwbook/${id}`,{},reqHeader)
}

//8 get book for admin
export const GetBookAdminAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/admin-books`,{},reqHeader)
}

//9 get user details-admin
export const GetUserAdminAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/admin-users`,{},reqHeader)
}