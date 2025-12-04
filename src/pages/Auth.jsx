import React from "react";
import { Button } from "flowbite-react";
import { HiUser } from "react-icons/hi";
import { useState } from "react";
import { GoogleloginUserAPI, loginUserAPI, registerUserAPI } from "../services/allAPI";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

function Auth({ register }) {
  console.log(register);

  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: ""
  });
  // console.log(userData);

  const navigate = useNavigate();

  const handleRegister = async () => {
    console.log(userData);
    if (!userData.username || !userData.email || !userData.password) {
      // alert("please fill all the fields")
      toast.warn("please fill all the fields", {
        position: "top-center",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    } else {
      //call register user api
      try {
        const response = await registerUserAPI(userData);
        console.log(response);
        if (response.status === 201) {
          toast.success("Registration Successful!", {
            position: "top-center",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });

          //set empty state values after registration done
          setUserData({ username: "", email: "", password: "" });

          // alert("")
          setTimeout(() => {
            navigate("/login");
          }, 2000);
        } else {
          toast.error("Registration Failed!", {
            position: "top-center",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
          // alert("Registration Failed!")
          console.log(response.response.data.message);
        }
      } catch (err) {
        console.log(err);
      }
    }
  };

  const handleGoogleLogin = async (credentialResponse)=>{
    console.log("Google Login",credentialResponse);
    const decode = jwtDecode(credentialResponse.credential)
    console.log(decode);

    const response = await GoogleloginUserAPI({email:decode.email,password:"googlepswd",username:decode.name,profile:decode.picture})
    console.log(response);

    if(response.status == 200){
      
      sessionStorage.setItem(
          "userDetails",
          JSON.stringify(response.data.user)
        );
        sessionStorage.setItem("token",JSON.stringify(response.data.token));

        toast.success("Login successfull", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
        setTimeout(() => {
          navigate('/')
        },2000)
    }
  }

  
  

  // const handleLogin = async () => {

  //   if (!userData.email || !userData.password) {
  //     alert("Please fill the fields");
  //     return;
  //   }

  //   try {
  //     const response = await loginUserAPI(userData);
  //     console.log(response);

  //     if (response.status === 200) {
  //       alert("successfull")

  //       setUserData({  'email': '', 'password': '' })

  //         // alert("")
  //         setTimeout(() => {
  //           navigate('')
  //         }, 2000)

  //       // alert("Login successful");

  //     } else {
  //       alert("Login failed");
  //     }
  //   } catch (err) {
  //     console.log("Error:", err);
  //     alert("Invalid email or password");
  //   }
  // };

  const handleLogin = async () => {
    if (!userData.email || !userData.password) {
      alert("Please fill the fields");
    }

    try {
      const response = await loginUserAPI(userData);
      console.log(response);

      if (response.status === 201) {
        sessionStorage.setItem("userDetails",JSON.stringify(response.data.user));
        sessionStorage.setItem("token",JSON.stringify(response.data.token));
        
        toast.success("Login successfull", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
        if (response.data.user.role == "BookStoreAdmin") {
          setTimeout(() => {
            navigate("/admin-home");
          }, 4000);
        } else {
          setTimeout(() => {
            navigate("/");
          }, 4000);
        }

        setUserData({ email: "", password: "" });
      } else {
        alert("Login failed");
      }
    } catch (err) {
      console.log("Error:", err);
      alert("Invalid email or password");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url('https://c0.wallpaperflare.com/preview/484/270/562/read-book-books-book-store.jpg')`,
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center">
              <HiUser className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-wide">
            Book Store
          </h1>
          {register ? (
            <p className="text-gray-900 mt-2 text-l">Create your account</p>
          ) : (
            <p className="text-gray-900 mt-2 text-l">Login to Your account</p>
          )}
        </div>

        <form className="space-y-5">
          {register && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                onChange={(e) =>
                  setUserData({ ...userData, username: e.target.value })
                }
                type="text"
                placeholder="Enter your username"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              onChange={(e) =>
                setUserData({ ...userData, email: e.target.value })
              }
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              onChange={(e) =>
                setUserData({ ...userData, password: e.target.value })
              }
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:outline-none"
            />
          </div>

          {register ? (
            <Button
              onClick={handleRegister}
              type="button"
              className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-2 rounded-md transition duration-200"
            >
              Register
            </Button>
          ) : (
            <>
              <Button
                onClick={handleLogin}
                type="button"
                className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-2 rounded-md transition duration-200"
              >
                Login
              </Button>
              <GoogleLogin onClick={()=>handleGoogleLogin(credentialResponse)}
                onSuccess={credentialResponse => {
                  console.log(credentialResponse);
                  handleGoogleLogin(credentialResponse)
                }}
                onError={() => {
                  console.log("Login Failed");
                }}
              />
            </>
          )}
        </form>

        {register ? (
          <div className="text-center mt-5">
            <p className="text-gray-600 text-sm">
              Already have an account?{" "}
              <a
                href="/login"
                className="text-green-700 hover:text-green-800 font-medium"
              >
                Login
              </a>
            </p>
          </div>
        ) : (
          <div className="text-center mt-5">
            <p className="text-gray-600 text-sm">
              Don't have an account?{" "}
              <a
                href="/register"
                className="text-green-700 hover:text-green-800 font-medium"
              >
                Register
              </a>
            </p>
          </div>
        )}
      </div>
      <ToastContainer
        position="top-center"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default Auth;
