import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import { CIRCLE_PROGRESS } from "../lib/constants";
import { Link } from "react-router-dom";
import Loading from "../components/shared/Loading";
// import soundAlert from "../sounds/alarm-26718.mp3";

function Dashboard(props) {
  const [fetchData, setFetchData] = useState({});
  const [parseData, setParseData] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const [visibleOffline, setVisibleOffline] = useState(true);
  const [acknowPopup, setAcknowPopup] = useState(false);
  const [macPopup, setMacPopup] = useState({});
  const [dataCountAck, setDataCountAck] = useState({});
  const [dataCountChk, setDataCountChk] = useState({});
  const [colorBlink, setColorBlink] = useState("border-[#FF9933]");
  const [backgroundColorBlink, setBackgroundColorBlink] =
    useState("border-red-400");

  const [isCheckWatchOffline, setIsCheckWatchOffline] = useState({});

  /* Title */
  document.title = "CFW CENTER";

  let abortController = new AbortController();
  useEffect(() => {
    const loadData = async () => {
      try {
        let response = await axios.get(
          "/api/xcenter/v1/alarms/alarm_active",
          {
            headers: {
              Authorization: "Bearer " + props.token,
            },
          },
          {
            signal: abortController.signal,
          }
        );
        await response.data.data.data.sort(function (a, b) {
          return b.alarm.active - a.alarm.active;
        });
        setFetchData(response.data.data);
        setParseData(response.data.data);
        setLoading(true);
        setError("");
      } catch (error) {
        setLoading(false);
        setError("Try to refresh...", error);
      } finally {
        return () => abortController.abort();
      }
    };
    loadData();
    const interval = setInterval(loadData, 60000);
    return () => clearInterval(interval);
  }, [loading]);
  // OnLoad Check Offline Status
  const handleLoadCheckOffline = () => {
    if (!loading) {
      let data = fetchData.data;
      let date_now = new Date().getTime();
      for (let d of data) {
        let date_beforest = new Date(d.offline_timestamp).getTime();
        if (d.offline_count > 0) {
          let answerDate = parseInt(date_now - date_beforest);
          if (answerDate >= 1800000) {
            setIsCheckWatchOffline((prev) => ({
              ...prev,
              [d.mac]: {
                chk: true,
                text: "โปรดยืนยัน",
              },
            }));
          }
        }
      }
    }
  };
  // Blink Color
  useEffect(() => {
    const interval = setInterval(() => {
      setColorBlink((prevColor) =>
        prevColor == "border-[#FF9933]" ? "border-gray-100" : "border-[#FF9933]"
      );
      setBackgroundColorBlink((prevBackground) =>
        prevBackground == "border-red-400"
          ? "border-gray-100"
          : "border-red-400"
      );
      handleLoadCheckOffline();
    }, 500);
    return () => clearInterval(interval);
  }, [handleLoadCheckOffline]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIsVisible((prevVisible) => !prevVisible);
    }, 1000);

    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const getCountAck = async () => {
      try {
        let response = await axios.get(
          "/api/xcenter/v1/alarms/count_ack",
          {
            headers: {
              Authorization: "Bearer " + props.token,
            },
          },
          {
            signal: abortController.signal,
          }
        );
        let data = await response.data.data;
        let obj_data = {};
        let obj_chk = {};
        if (!data) return;
        if (response.status == 200 || response.status == 304) {
          for (let [key, value] of Object.entries(data)) {
            obj_data[key] = {};
            obj_data[key]["status"] = false;

            obj_chk[key] = {};
            obj_chk[key]["status"] = false;

            for (let i in value) {
              let date_now = new Date(value[i].timestamp).getTime();
              if (value[i].acknow > 0 && value[i].note !== "") {
                let acknow_datanow = new Date().getTime();
                let limit_time_acknow = 28800000;

                if (acknow_datanow - date_now >= limit_time_acknow) {
                  switch (value[i].acknow) {
                    case 1:
                      obj_data[key]["status"] = true;
                      break;
                    case 2:
                      obj_data[key]["status"] = true;
                      break;
                    default:
                      break;
                  }
                }
              }

              let chkWatch_now = new Date().getTime();
              let limitChkWatch = 1800000;

              if (value[i].chk_watch > 0) {
                if (chkWatch_now - date_now >= limitChkWatch) {
                  obj_chk[key]["status"] = true;
                }
              }
            }
            setDataCountChk(obj_chk);
            setDataCountAck(obj_data);
          }
        }
      } catch (error) {
        setLoading(true);
        setError("Try to refresh...", error);
      } finally {
        return () => abortController.abort();
      }
    };
    getCountAck();
    const interval = setInterval(getCountAck, 30000);
    return () => clearInterval(interval);
  }, []);

  const convertFormatDateTime = (d) => {
    d = new Date(d);
    let dateFormat =
      ("00" + d.getDate()).slice(-2) +
      "-" +
      ("00" + (d.getMonth() + 1)).slice(-2) +
      "-" +
      d.getFullYear() +
      " " +
      ("00" + d.getHours()).slice(-2) +
      ":" +
      ("00" + d.getMinutes()).slice(-2) +
      ":" +
      ("00" + d.getSeconds()).slice(-2);
    return dateFormat;
  };

  const handleClickOpenPopup = (e, mac) => {
    e.preventDefault();
    setAcknowPopup(true);
    let mac_obj = parseData.data.find((e) => e.mac === mac);
    setMacPopup(mac_obj);
  };
  const handleClickClosePopup = (e) => {
    e.preventDefault();
    setAcknowPopup(!acknowPopup);
  };

  const handleOnClickWatch = async (e, data) => {
    e.preventDefault();
    try {
      let response = await axios.post(
        `/api/xcenter/v1/status/offline_watch`,
        {
          data: data,
        },
        {
          headers: {
            Authorization: "Bearer " + props.token,
          },
        },
        {
          signal: abortController.signal,
        }
      );
      if (response.data.status === 200) {
        alert("Successfully");
      }
    } catch (err) {
      console.error("Error:", err);
    } finally {
      return abortController.abort();
    }
  };

  return Object.keys(fetchData).length <= 0 || !loading ? (
    <Loading error={error} />
  ) : (
    <>
      <div className="flex justify-stretch gap-x-2 md:gap-x-4 gap-y-2 flex-wrap ">
        {CIRCLE_PROGRESS.map((data) => {
          return (
            <CircleProgressComponent
              key={data.key}
              data={data}
              count={fetchData.count}
            />
          );
        })}
      </div>
      <div className="flex flex-col grow overflow-x-auto rounded-xl">
        <div className="flex flex-col h-auto grow gap-y-1 bg-white rounded-xl shadow-md px-1 py-2 border-b-2 border-gray-500">
          <table className="w-full h-full">
            <thead className="bg-white sticky top-0">
              <tr className="flex bg-white border-b border-slate-900/10 text-slate-800 px-2">
                <th className="basis-4/5 text-base font-medium py-5 text-start align-middle first:rounded-l last:rounded-r">
                  <p>Store</p>
                </th>
                <th className="basis-2/5 text-base font-medium py-5 text-center align-middle first:rounded-l last:rounded-r">
                  <p>Status</p>
                </th>
                <th className="basis-1/5 text-base font-medium py-5 text-center align-middle first:rounded-l last:rounded-r">
                  <p>Alarm</p>
                </th>
                <th className="basis-1/5 text-base font-medium  py-5 text-center align-middle first:rounded-l last:rounded-r">
                  <p>Acknowledge</p>
                </th>
                <th className="basis-1/5 text-base font-medium text-center py-5 align-middle first:rounded-l last:rounded-r">
                  <p>เฝ้าระวัง</p>
                </th>
                <th className="basis-1/5 text-base font-medium py-5 text-center align-middle first:rounded-l last:rounded-r">
                  <p>Link</p>
                </th>
              </tr>
            </thead>
            <tbody className="flex flex-col w-full">
              {fetchData.data.map((data) => {
                let dataAck = dataCountAck[data?.mac]?.status;
                let dataChk = dataCountChk[data?.mac]?.status;

                let offline = data.communication === "Offline";
                let offline_count = data.offline_count;
                let offline_watch_date = convertFormatDateTime(
                  data.offline_timestamp
                );

                let bAlarm = data.alarm.active > 0;
                let acknow = data.acknow > 0;
                let chkWatch = data.chk_watch > 0;
                let logoAlarm = data.alarm.active > data.acknow;
                let alarm_watch = data.alarm.active > data.chk_watch;
                let newAlarm = data.alarm.active > data.acknow_count;
                let d = new Date(data.date_offline);
                let date_offline =
                  ("00" + d.getDate()).slice(-2) +
                  "-" +
                  ("00" + (d.getMonth() + 1)).slice(-2) +
                  "-" +
                  d.getFullYear() +
                  " " +
                  ("00" + d.getHours()).slice(-2) +
                  ":" +
                  ("00" + d.getMinutes()).slice(-2) +
                  ":" +
                  ("00" + d.getSeconds()).slice(-2);

                return false ? (
                  <tr key={data.store_name + Math.random()}></tr>
                ) : (
                  <tr
                    key={data.store_name + Math.random()}
                    className={
                      "border-l-8 " +
                      (data.communication === "Online"
                        ? bAlarm
                          ? acknow
                            ? newAlarm
                              ? chkWatch
                                ? dataChk
                                  ? `border-t-2 ${backgroundColorBlink} text-red-400 order-first`
                                  : `border-t-2 border-yellow-400 text-yellow-600 order-first`
                                : `border-t-2 ${backgroundColorBlink} text-red-400 order-first`
                              : chkWatch
                                ? `border-yellow-400 text-yellow-600 border-t-2`
                                : logoAlarm
                                  ? `border-t-2 ${backgroundColorBlink} text-red-400 order-first`
                                  : // Acknowledge and New Alarms
                                  dataAck
                                    ? `border-t-2 ${colorBlink} text-[#FF9933] order-first`
                                    : "border-blue-400 text-blue-500 border-t-2 order-last"
                            : chkWatch
                              ? alarm_watch
                                ? `border-t-2 ${backgroundColorBlink} text-red-400 order-first`
                                : "border-yellow-400 text-yellow-600 border-t-2 order-first"
                              : `${backgroundColorBlink} text-red-400 border-t-2 order-first`
                          : "border-green-400 text-green-500 border-t-2 order-last"
                        : "border-t-2 border-gray-400 text-gray-500") +
                      " flex bg-gray-50 mt-2 rounded-xl "
                    }
                  >
                    <td className="flex flex-row basis-4/5 text-md font-bold px-2 py-2 text-left align-middle">
                      {bAlarm || logoAlarm ? (
                        isVisible ? (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            className={"w-6 h-6 md:flex"}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d={"M1 21h22L12 2zm12-3h-2v-2h2zm0-4h-2v-4h2z"}
                            />
                          </svg>
                        ) : (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            className={"w-6 h-6 md:flex"}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d={
                                "M12 16.423q.262 0 .439-.177q.176-.177.176-.438t-.177-.439t-.438-.177t-.438.177t-.177.439t.177.438t.438.177m-.5-2.961h1V7.384h-1zM8.673 20L4 15.336V8.673L8.664 4h6.663L20 8.664v6.663L15.336 20z"
                              }
                            />
                          </svg>
                        )
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="2"
                          stroke="currentColor"
                          className={"w-6 h-6 md:flex"}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d={
                              "M9.348 14.651a3.75 3.75 0 010-5.303m5.304 0a3.75 3.75 0 010 5.303m-7.425 2.122a6.75 6.75 0 010-9.546m9.546 0a6.75 6.75 0 010 9.546M5.106 18.894c-3.808-3.808-3.808-9.98 0-13.789m13.788 0c3.808 3.808 3.808 9.981 0 13.79M12 12h.008v.007H12V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                            }
                          />
                        </svg>
                      )}

                      <Link
                        to={"/device/" + data.mac + "?f=h"}
                        className={"flex ml-3"}
                      >
                        {data.store_name} [ {data.owner} ]
                      </Link>
                    </td>
                    <td
                      className={
                        "basis-2/5 " +
                        (data?.communication === "Online"
                          ? bAlarm
                          : "text-gray-500 ") +
                        " font-bold py-2 text-center pl-14 align-middle"
                      }
                    >
                      <p>{data?.communication}</p>
                      {offline ? (
                        <>
                          <div className="text-sm pb-1">
                            <p>{date_offline}</p>
                            {offline_count > 0 && (
                              <p className="bg-yellow-300/75 text-gray-600/90 rounded-lg py-0.5">
                                เฝ้าระวังเมื่อ : {offline_watch_date}
                              </p>
                            )}
                          </div>
                          <div className="flex flex-row gap-x-2 place-content-center">
                            {data.acknow_offline === false ? (
                              <>
                                {offline_count > 0 ? (
                                  <button
                                    disabled
                                    className={`border-2 w-[120px] p-1 rounded-lg ${isCheckWatchOffline[data.mac]?.chk ===
                                      true
                                      ? "bg-red-100/70 border-yellow-600 text-yellow-900 shadow-red-300 shadow-md text-sm"
                                      : "bg-yellow-100/80 border-yellow-400 text-yellow-800 shadow-orange-300 shadow-md text-sm"
                                      }`}
                                  >
                                    {isCheckWatchOffline[data.mac]?.chk === true
                                      ? "โปรดยืนยัน"
                                      : "กำลังเฝ้าระวัง"}
                                  </button>
                                ) : (
                                  <>
                                    <button
                                      onClick={(e) =>
                                        handleOnClickWatch(e, data)
                                      }
                                      className="border-2 w-[120px] p-1 rounded-xl shadow-md bg-yellow-300 border-yellow-400 text-yellow-800 hover:bg-orange-500 hover:cursor-pointer"
                                    >
                                      เฝ้าระวัง
                                    </button>
                                  </>
                                )}
                                <button
                                  onClick={(e) =>
                                    handleClickOpenPopup(e, data.mac)
                                  }
                                  className="border-2 rounded-xl w-[120px] text-sm shadow-md shadow-gray-300 border-gray-700 bg-gray-300 text-gray-600 p-1 hover:text-white hover:bg-gray-700"
                                >
                                  Acknowledge
                                </button>
                              </>
                            ) : (
                              <>
                                <div className="text-blue-500">
                                  <p>{data?.note}</p>
                                </div>
                              </>
                            )}
                          </div>
                        </>
                      ) : null}
                    </td>
                    <td
                      className={
                        "basis-1/5 text-base font-bold py-2 pl-10 text-center align-middle"
                      }
                    >
                      <p>
                        {data.alarm.active} / {data.alarm.total}
                      </p>
                    </td>
                    <td
                      className={
                        "basis-1/5 text-base font-bold px-4 py-2 text-center align-middle"
                      }
                    >
                      <p>{data?.acknow}</p>
                    </td>
                    <td
                      className={
                        "basis-1/5 text-base font-bold px-4 py-2 text-center align-middle"
                      }
                    >
                      <p>{data.chk_watch}</p>
                    </td>
                    <td className="basis-1/5 text-sm font-normal px-4 py-2 text-center align-middle">
                      <Link
                        to={data.url ? data.url : ""}
                        target={data.url ? "_blank" : "_self"}
                        rel="noopener noreferrer"
                        className={
                          "flex justify-items-center text-cyan-700 w-1/5 m-auto" +
                          (data.url ? "" : " hidden")
                        }
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="2"
                          stroke="currentColor"
                          className={
                            "w-6 h-6 grow " +
                            (data.communication === "Online"
                              ? bAlarm
                                ? acknow
                                  ? newAlarm
                                    ? chkWatch
                                      ? // Check Watch 30 minute
                                      dataChk
                                        ? "text-red-500"
                                        : "text-yellow-500"
                                      : "text-red-500"
                                    : chkWatch
                                      ? "text-yellow-500"
                                      : logoAlarm
                                        ? "text-red-500"
                                        : // Acknowledge and New Alarms
                                        dataAck
                                          ? `text-[#FF9933]`
                                          : "text-blue-500"
                                  : chkWatch
                                    ? alarm_watch
                                      ? "text-red-500"
                                      : "text-yellow-500"
                                    : "text-red-500"
                                : "text-green-500"
                              : "text-gray-500 ")
                          }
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
          {visibleOffline && (
            <OfflinePopupAcknowledge
              isOpen={acknowPopup}
              onClose={handleClickClosePopup}
              data={macPopup}
              token={props.token}
            />
          )}
        </div>
      </div>
    </>
  );
}

const OfflinePopupAcknowledge = ({ isOpen, onClose, data, token }) => {
  const popupRef = useRef();
  let abortController = new AbortController();
  const [note, setNote] = useState("");

  const onChangeNote = (event) => {
    const { name, value } = event.target;
    setNote({ ...note, [name]: value });
  };
  const handleClickAcknow = async (e, data) => {
    e.preventDefault();
    try {
      let response = await axios.post(
        "/api/xcenter/v1/acknowledge_offline",
        {
          data: data,
          text: note,
        },
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        },
        {
          signal: abortController.signal,
        }
      );
      if (response.data.status === 200) {
        window.location.reload();
      }
    } catch (ex) {
      console.error(ex);
    }
  };
  return (
    <>
      {isOpen && (
        <div
          id="popup"
          className="fixed inset-0 bg-gray-700 flex items-center justify-center"
          ref={popupRef}
        >
          <div className="bg-white w-[50%] h-[25%] text-center font-bold text-2xl rounded-xl">
            <div className="flex flex-row justify-end px-2 py-auto">
              <button onClick={onClose}>
                <span>&times;</span>
              </button>
            </div>
            <div className="flex flex-row justify-center">
              <h2>Acknowledge Offline</h2>
            </div>
            <br />
            <div className="flex flex-col px-[10%] w-auto">
              <input
                type="text"
                name="note"
                placeholder="Eenter Note"
                className="font-medium text-xl border-2 p-2 border-gray-500 w-full rounded-xl shadow-md py-2"
                onChange={onChangeNote}
              />
            </div>
            <div className="flex flex-row justify-center">
              <button
                className="bg-blue-500 border-2 text-white hover:bg-blue-700 rounded-xl m-4 p-2 w-full"
                onClick={(e) => handleClickAcknow(e, data)}
              >
                Acknow
              </button>
              <button
                className="bg-red-300 border-2 text-white hover:bg-red-700 rounded-xl m-4 p-2 w-full"
                onClick={onClose}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

function CircleProgressComponent({ data, count }) {
  let value = (count[data.cal] * 100) / (count.online + count.offline);
  // let value = (8 * 100) / (count.online + count.offline); //test
  return (
    <>
      <div
        className={
          "flex grow w-1/4 px-2 sm:px-4 py-1 sm:py-3 rounded-xl border-l-8 bg-white " +
          data.color +
          " shadow-md overflow-hidden"
        }
      >
        <div className=" flex  flex-row grow justify-between items-center text-sm gap-y-1.5 gap-x-0">
          <div className="flex flex-col justify-center text-gray-500">
            <div className="flex flex-row gap-x-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-6 h-6 hidden md:flex"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={data.icon}
                />
              </svg>
              <p className="font-medium text-sm md:text-lg">
                {data.label + " "}
              </p>
            </div>
            <p className="font-bold text-xl sm:text-3xl md:text-4xl xl:text-5xl">
              {count[data.cal]}{" "}
            </p>
          </div>
          <div className="flex justify-end h-10 sm:h-12 md:h-14 xl:h-16 w-10 sm:w-12 md:w-14 xl:w-16">
            <CircularProgressbar
              value={value}
              text={`${Math.round(value)}%`}
              strokeWidth={data.stoke}
              styles={buildStyles({
                textSize: "1.6rem",
                pathColor: `${data.circle} ${"0.5" + ")"}`,
                textColor: "#6b7280",
                trailColor: "#d6d6d6",
                backgroundColor: "#ef4444",
              })}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
