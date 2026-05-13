import React, { useState, useEffect } from "react";
import axios from "axios";
import Loading from "../components/shared/Loading";
import { jwtDecode } from "jwt-decode";

function Settings(props) {
  // const [fetchData, setFetchData] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [change, setChange] = useState({
    new: "",
    newCon: "",
    old: ""
  });

  // let abortController = new AbortController();
  // const loadData = async () => {
  //   try {
  //     let response = await axios.get(
  //       "/api/xcenter/v1/users",
  //       {
  //         headers: {
  //           Authorization: 'Bearer ' + props.token
  //         }
  //       },
  //       {
  //         signal: abortController.signal,
  //       }
  //     );
  //     let data = response.data;
  //     setFetchData(data);
  //     setLoading(false);
  //     setError("");
  //   } catch (error) {
  //     console.log(error)
  //     setLoading(true);
  //     setError("Something went wrong", error);
  //   } finally {
  //     return () => abortController.abort();
  //   }
  // };

  // useEffect(() => {
  //   loadData();
  // }, []);

  const onChangePassword = (e) => {
    const { name, value } = e.target;
    setChange({ ...change, [name]: value });
  }

  const onClickChange = async (e) => {
    e.preventDefault();
    const decoded = jwtDecode(props.token);
    let abortController = new AbortController();
    try {
      if (change.old !== "" && change.new !== "" && change.newCon !== "") {
        if (change.new === change.newCon) {
          let response = await axios.post(
            "/api/xcenter/v1/users/updated",
            {
              password: change.new,
              username: decoded.username,
              old_password: change.old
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
          if (response.data.status === 200) {
            alert(response.data.message);
            window.location.reload();
          }
          else {
            alert(response.data.message);
          }
        }
        else{
          alert("Error: Recheck Password and Confirm Password.")
        }
      }
      else{
        alert("Error: Incomplete information.")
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
            Settings
          </p>
          <div className="flex flex-col xl:flex-row grow h-1 gap-y-3">
            <div className="flex flex-col w-100 xl:w-1/3 xl:h-100 gap-y-3 m-3 bg-white rounded-xl shadow-lg px-2 py-2 mx-8">
              <p className="flex font-bold text-gray-500 text-sm sm:text-sm md:text-lg xl:text-xl border-b-2 border-gray-100 py-2 mx-8">
                Change Password
              </p>
              <div className="flex flex-col grow h-100 items-center text-xs md:text-base justify-center m-auto p-3">
                <div className="flex flex-row">
                  <input type="password" onChange={onChangePassword} name="new" placeholder="New Password" className="font-bold border-2 border-gray-500 rounded-xl shadow-md px-5 py-2" />
                </div>
                <div className="flex flex-row mt-2">
                  <input type="password" onChange={onChangePassword} name="newCon" placeholder="Confirm New Password" className="font-bold border-2 border-gray-500 rounded-xl shadow-md px-5 py-2" />
                </div>
                <div className="flex flex-row mt-2">
                  <input type="password" onChange={onChangePassword} name="old" placeholder="Old Password" className="font-bold border-2 border-gray-500 rounded-xl shadow-md px-5 py-2" />
                </div>
                <button onClick={onClickChange} className="font-bold border-2 border-gray-500 bg-gray-600 hover:bg-gray-500 text-white rounded-xl shadow-md px-12 py-2 mt-5" >
                  Change Password
                </button>
              </div>
            </div>
            {/* <div className="flex flex-col w-100 xl:w-2/3 h-1/2 xl:h-auto gap-y-3 m-3 bg-white rounded-xl shadow-lg px-2 py-2 mx-8">
              <p className="flex font-bold text-gray-500 text-sm sm:text-sm md:text-lg xl:text-xl border-b-2 border-gray-100 py-2 mx-8">
                Users
              </p>
              {
                fetchData.length > 0 ? (
                  <>
                    
                  </>
                ) : (
                  <div className="flex grow h-100 items-center justify-center m-auto">
                    <p className="flex text-gray-100 font-bold text-5xl mb-10">Users</p>
                  </div>
                )
              }
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}

export default Settings;