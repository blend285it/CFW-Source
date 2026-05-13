import React, { useState } from "react";
import axios from "axios";
import Loading from "../components/shared/Loading";

function AlarmLog(props) {
  const [fetchData, setFetchData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState({
    start: 0,
    end: 0,
  });
  const [showAlarm, setShowAlarm] = useState(false);

  let abortController = new AbortController();
  const loadData = async () => {
    try {
      let response = await axios.get(
        `/api/xcenter/v1/alarms/alarms_log?action=alarms_log&start=${time.start}&end=${time.end}&limit=20&skip=0`,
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
      setFilterData(response.data);
      setLoading(false);
      setShowAlarm(true);
      setError("");
    } catch (error) {
      setLoading(true);
      setError("Something went wrong", error);
    } finally {
      return () => abortController.abort();
    }
  };

  const onChangeSearch = (e) => {
    let search = e.target.value.toLowerCase();
    let filter = fetchData.filter((element) => {
      return (
        element.store_name.toLowerCase().includes(search) ||
        element.mac_address.toLowerCase().includes(search) ||
        element.device_name.toLowerCase().includes(search) ||
        element.point_name.toLowerCase().includes(search)
      );
    });
    if (filter.length > 0) {
      setShowAlarm(true);
    } else {
      setShowAlarm(false);
    }
    setFilterData(filter);
  };

  const onChangeDateTime = (e) => {
    const { name, value } = e.target;
    setTime({ ...time, [name]: new Date(value).getTime() / 1000 });
  };

  const onClickGetAlarmAPI = (e) => {
    e.preventDefault();
    if (time.start !== 0 && time.end !== 0) {
      loadData();
    } else {
      alert("Error! Select Start time & End time");
    }
  };

  return loading ? (
    <Loading error={error} />
  ) : (
    <>
      <div className="flex flex-col grow">
        <div className="flex flex-col h-100 grow gap-y-3 bg-white rounded-xl shadow-md px-4 py-2">
          <div className="flex flex-row border-b-2 border-gray-200">
            <p className="font-bold p-3 w-1/2 text-gray-500 text-lg sm:text-xl md:text-2xl xl:text-3xl">
              Alarm Log
            </p>
            <div className="hidden xl:flex xl:flex-row-reverse w-1/2">
              <input
                type="text"
                name="search"
                onChange={onChangeSearch}
                className="font-bold border-2 border-gray-500 rounded-xl shadow-md h-3/4 w-100 px-4"
              />
              <p className="font-bold px-4 py-2 mt-1">Search</p>
            </div>
          </div>
          <div className="flex flex-col xl:flex-row justify-center mt-2">
            <p className="font-bold px-4 py-2 xl:mt-1">Start</p>
            <input
              type="datetime-local"
              onChange={onChangeDateTime}
              name="start"
              className="font-bold border-2 border-gray-500 rounded-xl shadow-md px-2 py-2"
            />
            <p className="font-bold px-4 py-2 xl:mt-1 xl:ml-10">End</p>
            <input
              type="datetime-local"
              onChange={onChangeDateTime}
              name="end"
              className="font-bold border-2 border-gray-500 rounded-xl shadow-md px-2 py-2"
            />
            <button
              onClick={onClickGetAlarmAPI}
              className="font-bold border-2 border-gray-500 bg-gray-600 hover:bg-gray-500 text-white rounded-xl shadow-md px-8 py-2 mt-3 xl:mt-0 xl:ml-10"
            >
              Apply
            </button>
          </div>
          <div className="flex flex-col grow h-1 gap-y-3 bg-white rounded-xl shadow-md px-4 py-2 mb-2">
            {showAlarm ? (
              <>
                <div className="grid grid-cols-4 bg-white border-b border-slate-900/10 text-slate-800">
                  <div className="basis-2/5 text-base font-medium px-4 py-5 text-left align-middle first:rounded-l last:rounded-r">
                    <p>Store</p>
                  </div>
                  <div className="basis-1/5 text-base font-medium px-4 py-5 text-center align-middle first:rounded-l last:rounded-r">
                    <p>Device</p>
                  </div>
                  <div className="basis-1/5 text-base font-medium px-4 py-5 text-center align-middle first:rounded-l last:rounded-r">
                    <p>Alarm</p>
                  </div>
                  <div className="basis-1/5 text-base font-medium px-4 py-5 text-center align-middle first:rounded-l last:rounded-r">
                    <p>Time</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 max-h-100 overflow-auto">
                  {filterData.map((data) => {
                    return (
                      <AlarmElement
                        key={data.mac_address + Math.random()}
                        data={data}
                      />
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <div className="flex grow h-100 items-center justify-center m-auto mb-4">
                  <p className="flex text-gray-200 font-bold text-5xl">
                    Alarms Log
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const AlarmElement = ({ data }) => {
  data.start = data.start.replaceAll("-", "/");
  data.end = data.end.replaceAll("-", "/");
  return (
    <div className="grid grid-cols-4 bg-white border-b border-slate-900/10 text-slate-800 border-l-8 m-2 p-2 border-red-200 rounded-xl shadow-md">
      <div className="basis-2/5 text-base font-medium px-4 py-5 text-left align-middle first:rounded-l last:rounded-r">
        <p>{data.store_name}</p>
      </div>
      <div className="basis-1/5 text-base font-medium px-4 py-5 text-center align-middle first:rounded-l last:rounded-r">
        <p>{data.device_name}</p>
      </div>
      <div className="basis-1/5 text-base font-medium px-4 py-5 text-center align-middle first:rounded-l last:rounded-r">
        <p>{data.point_name}</p>
      </div>
      <div className="basis-1/5 text-base font-medium px-4 py-5 text-center align-middle first:rounded-l last:rounded-r">
        <p>
          {data.start} {"-"} {data.end.includes("1970") ? "Unknown" : data.end}
        </p>
      </div>
    </div>
  );
};

export default AlarmLog;
