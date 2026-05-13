import React, { useState, useEffect } from "react";
import axios from "axios";
import Loading from "../components/shared/Loading";
import { Link } from "react-router-dom";
import { CIRCLE_PROGRESS } from "../lib/constants";

function Devices(props) {
  const [fetchData, setFetchData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  document.title = "Store";

  useEffect(() => {
    let abortController = new AbortController();
    const loadData = async () => {
      try {
        let response = await axios.get(
          "/api/xcenter/v1/data",
          {
            headers: {
              Authorization: "Bearer " + props.token,
            },
          },
          {
            signal: abortController.signal,
          }
        );

        setFetchData(response.data);
        setLoading(false);
        setError("");
      } catch (error) {
        setLoading(true);
        setError("Something went wrong", error);
      } finally {
        return () => abortController.abort();
      }
    };
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const sortData = (key) => {
    let sortData = [...fetchData];
    let direction = "asc";

    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
  };

  return fetchData.length <= 0 || loading ? (
    <Loading error={error} />
  ) : (
    <>
      <div className="flex flex-col grow">
        <div className="flex flex-col h-full grow gap-y-3 bg-white rounded-xl px-6 py-2">
          <p className="font-bold p-3 text-gray-500 text-lg sm:text-xl md:text-2xl xl:text-3xl border-b-2 border-gray-200">
            Store
          </p>
          <div className="flex justify-center">
            <div className="flex flex-col p-3 w-[70%] mt-5 shadow-md shadow-[#584d4d] overflow-auto rounded-md">
              <table className="table-fixed border-separate border-spacing-2 border border-slate-400 rounded-md m-2">
                <thead className="font-bold">
                  <tr>
                    <th className="border border-slate-100 rounded-md shadow-md text-gray-600">
                      Store Name
                    </th>
                    <th className="border border-slate-100 rounded-md shadow-md text-gray-600">
                      Owner
                    </th>
                    <th className="border border-slate-100 rounded-md shadow-md text-gray-600">
                      Communication
                    </th>
                    <th className="border border-slate-100 rounded-md shadow-md text-gray-600">
                      Link Xweb
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {fetchData.map((data, index) => {
                    return (
                      <tr key={index} className="shadow-md border-2">
                        <td className="py-2 px-6">{data._attr.site_name}</td>
                        <td className="text-center">{data._attr.owner}</td>
                        <td className="text-center">
                          {data._attr.communication}
                        </td>
                        <td className="text-center">
                          <Link
                            to={data._attr.url ? data._attr.url : ""}
                            target={data._attr.url ? "_blank" : "_self"}
                            rel="noopener noreferrer"
                            className={
                              "flex justify-items-center text-cyan-700 w-1/5 m-auto" +
                              (data._attr.url ? "" : " hidden")
                            }
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth="2"
                              stroke="currentColor"
                              className={"w-6 h-6 grow text-black"}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
                              />
                            </svg>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {/* {fetchData.map((data) => {
              console.log(data);
              
            })} */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Devices;
