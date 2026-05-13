import React, { useState, useEffect } from "react";
import axios from "axios";
import Loading from "../components/shared/Loading";

function Users(props) {
  const [fetchData, setFetchData] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [regis, setRegis] = useState({
    user: "",
    pass: ""
  });

  let abortController = new AbortController();
  const loadData = async () => {
    try {
      let response = await axios.get(
        "/api/xcenter/v1/users",
        {
          headers: {
            Authorization: 'Bearer ' + props.token
          }
        },
        {
          signal: abortController.signal,
        }
      );
      let data = response.data;
      setFetchData(data);
      setLoading(false);
      setError("");
    } catch (error) {
      setLoading(true);
      setError("Something went wrong", error);
    } finally {
      return () => abortController.abort();
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onChangeRegister = (e) => {
    const { name, value } = e.target;
    setRegis({ ...regis, [name]: value });
  }

  const onClickRegister = async (e) => {
    e.preventDefault();
    try {
      let response = await axios.post(
        "/api/xcenter/v1/users/register",
        {
          username : regis.user,
          password : regis.pass,
          name : regis.user
        },
        {
          headers: {
            Authorization: 'Bearer ' + props.token
          }
        },
        {
          signal: abortController.signal,
        }
      );
      if(response.data.status === "ok"){
        alert(response.data.message);
        window.location.reload();
      }
      else{
        alert(response.data.message);
      }
      
    } catch (error) {
      console.log(error.message)
      alert("Something went wrong");
    }
  }

  const onClickDelete = async (e, data) => {
    e.preventDefault();
    // console.log(data);
    try {
      let response = await axios.post(
        "/api/xcenter/v1/users/deleted",
        {
          username : data,
        },
        {
          headers: {
            Authorization: 'Bearer ' + props.token
          }
        },
        {
          signal: abortController.signal,
        }
      );
      if(response.data.status === 200){
        alert(response.data.message);
        window.location.reload();
      }
      else{
        alert(response.data.message);
      }
      
    } catch (error) {
      console.log(error.message)
      alert("Something went wrong");
    }
  }

  return loading ? (
    <Loading error={error} />
  ) : (
    <>
      <div className="flex flex-col grow">
        <div className="flex flex-col grow gap-y-3 bg-white rounded-xl shadow-md px-4 py-2">
          <p className="font-bold p-3 text-gray-500 text-lg sm:text-xl md:text-2xl xl:text-3xl border-b-2 border-gray-200">
            Users Management
          </p>
          <div className="flex flex-col xl:flex-row grow h-1 gap-y-3">
            <div className="flex flex-col w-100 xl:w-1/3 xl:h-1/2 gap-y-3 m-3 bg-white rounded-xl shadow-lg px-2 py-2 mx-8">
              <p className="flex font-bold text-gray-500 text-sm sm:text-sm md:text-lg xl:text-xl border-b-2 border-gray-100 py-2 mx-8">
                Register Users
              </p>
              <div className="flex flex-col grow h-100 items-center text-xs md:text-base justify-center m-auto p-3">
                <div className="flex flex-row">
                  <input type="text" name="user" onChange={onChangeRegister} placeholder="Username" className="font-bold border-2 border-gray-500 rounded-xl shadow-md px-5 py-2" />
                </div>
                <div className="flex flex-row mt-2">
                  <input type="password" name="pass" onChange={onChangeRegister} placeholder="Password" className="font-bold border-2 border-gray-500 rounded-xl shadow-md px-5 py-2" />
                </div>
                <button onClick={onClickRegister} className="font-bold border-2 border-gray-500 bg-gray-600 hover:bg-gray-500 text-white rounded-xl shadow-md px-12 py-2 mt-5" >Register</button>
              </div>
            </div>
            <div className="flex flex-col w-100 xl:w-2/3 h-1/2 xl:h-auto gap-y-3 m-3 bg-white rounded-xl shadow-lg px-2 py-2 mx-8">
              <p className="flex font-bold text-gray-500 text-sm sm:text-sm md:text-lg xl:text-xl border-b-2 border-gray-100 py-2 mx-8">
                Users
              </p>
              {
                fetchData.length > 0 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:lg:grid-cols-3 gap-2 p-3 max-h-100 overflow-auto">
                      {fetchData.map((data) => {
                        return (
                          <div key={data.username} className="flex flex-col p-2 justify-between lg:my-2 lg:px-2 lg:py-2 xl:px-5 text-sm lg:text-lg xl:text-2xl font-medium text-gray-500 rounded-xl border-gray-300 mx-5 bg-white shadow-md  border-4">
                            <p>{data.username}</p>
                            <div className="flex flex-row-reverse">
                              <button onClick={(e) => onClickDelete(e, data.username)} className="font-medium text-base border-2 border-red-400 bg-red-500 hover:bg-red-400 rounded-xl shadow-md text-white px-2 py-1 mt-2">Delete</button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </>
                ) : (
                  <div className="flex grow h-100 items-center justify-center m-auto">
                    <p className="flex text-gray-100 font-bold text-5xl mb-10">Users</p>
                  </div>
                )
              }
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Users;