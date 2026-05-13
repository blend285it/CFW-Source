import React, { useState, useEffect, useRef } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import Loading from "../components/shared/Loading";

function DeviceComponent(props) {
  const [fetchData, setFetchData] = useState({});
  const [error, setError] = useState("");
  const [color, setColor] = useState("#6b7280");
  const [status, setStatus] = useState("Offline");
  const [loading, setLoading] = useState(false);
  const [alarms, setAlarms] = useState([]);
  const [details, setDetails] = useState([]);
  const [handleDetails, setHandleDetails] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const [devicesList, setDevicesList] = useState([]);

  let { mac } = useParams();
  let f = searchParams.get("f");

  useEffect(() => {
    let abortController = new AbortController();
    const loadData = async () => {
      try {
        let response = await axios.get(
          "/api/xcenter/v1/dataElement?mac=" + mac,
          {
            headers: {
              Authorization: "Bearer " + props.token,
            },
          },
          {
            signal: abortController.signal,
          }
        );
        let data = response.data.data;
        document.title = `(${data._status.active}) ` + data._attr.site_name;
        let statusData =
          data._attr.communication === "Online"
            ? data._status.active > 0
              ? "Alarm"
              : "Online"
            : "Offline";
        let colorData =
          data._attr.communication === "Online"
            ? data._status.active > 0
              ? "#ef4444"
              : "#22c55e"
            : "#6b7280";
        setFetchData(data);
        if (Object.keys(data).length > 0) {
          let alarm = data._active_alarms;
          let devices_list = data._devices;
          alarm.length > 0 ? setAlarms(alarm) : setAlarms([]);
          devices_list.length > 0
            ? setDevicesList(devices_list)
            : setDevicesList([]);
        }
        setColor(colorData);
        setStatus(statusData);
        // write device red flag to localStorage so Dashboard can reflect red status
        try {
          const key = `device_red_${mac}`;
          if (colorData === "#ef4444") {
            // store timestamp so Dashboard can expire stale flags
            localStorage.setItem(key, JSON.stringify({ ts: new Date().getTime() }));
          } else {
            localStorage.removeItem(key);
          }
        } catch (e) {
          // ignore localStorage errors (e.g., in environments without it)
        }
        setLoading(false);
        setError("");
      } catch (error) {
        setLoading(true);
        setError("Something went wrong", error);
      } finally {
        return () => abortController.abort();
      }
    };
    // const check_alarms = () => {
    //   if (Object.keys(fetchData).length > 0) {
    //     let alarm = fetchData._active_alarms;
    //     alarm.length > 0 ? setAlarms(alarm) : setAlarms([]);
    //   }
    // };
    loadData();
    // check_alarms();

    const interval = setInterval(loadData, 1000);
    return () => clearInterval(interval);
  }, []);
  const handleLinkClick = () => {
    window.open(fetchData._attr.url, "_blank");
  };

  return Object.keys(fetchData).length <= 0 || loading ? (
    <Loading error={error} />
  ) : (
    <>
      <div className="flex flex-col h-full grow">
        <Link
          to={f === null ? "/devices" : f === "h" ? "/" : "/devices"}
          className="flex flex-col w-28 mb-2"
        >
          <button className="flex flex-row bg-gray-500 rounded-xl h-11">
            <svg
              fill="#FFFFFF"
              width="40px"
              height="40px"
              viewBox="0 0 3.75 3.75"
              xmlns="http://www.w3.org/2000/svg"
              id="arrow"
              version="1.1"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              transform="scale(-1 1)"
              className="flex flex-col-reverse mt-3"
            >
              <path d="M1.036 0.286a0.125 0.125 0 0 1 0.176 0l0.563 0.563a0.125 0.125 0 0 1 0 0.176L1.213 1.588a0.125 0.125 0 0 1 -0.176 -0.176l0.339 -0.349H0.188a0.125 0.125 0 0 1 0 -0.25H1.375L1.036 0.464a0.125 0.125 0 0 1 0 -0.176Z" />
            </svg>
            <p className="mt-2 ml-2 font-bold text-white text-lg">Back</p>
          </button>
        </Link>
        <div className="flex flex-col grow gap-y-3 bg-white rounded-xl shadow-md px-2 py-2">
          <div className="flex border-b-2 border-gray-200 justify-between">
            <p className="flex flex-row font-bold w-full p-3 ml-5 text-gray-500 text-sm sm:text-sm md:text-base xl:text-3xl">
              {fetchData._attr.site_name} ({fetchData._attr.owner})
            </p>
            <div className="flex flex-row-reverse mt-0 md:mt-1 xl:mt-3 w-full p-3">
              <p className="font-bold text-gray-500 ml-2 text-base sm:text-base md:text-lg xl:text-xl">
                {status}
              </p>
              <svg
                width="25px"
                height="25px"
                viewBox="0 0 48 48"
                fill={color}
                xmlns="http://www.w3.org/2000/svg"
                className={status === "Alarm" ? "animate-pulse" : ""}
              >
                <rect width="48" height="48" fill="white" />
                <path d="M48 0H0V48H48V0Z" fill="white" />
                <path
                  d="M24 32C35.0457 32 44 28.4183 44 24C44 19.5817 35.0457 16 24 16C12.9543 16 4 19.5817 4 24C4 28.4183 12.9543 32 24 32Z"
                  stroke="black"
                />
                <path
                  d="M32 24C32 35.0457 28.4183 44 24 44C19.5817 44 16 35.0457 16 24C16 12.9543 19.5817 4 24 4C28.4183 4 32 12.9543 32 24Z"
                  stroke="black"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke={color}
                // stroke-width="4"
                // stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
          <div className="flex flex-col md:flex-row grow h-full gap-y-3">
            <div className="flex flex-col w-full md:w-full gap-y-3 m-3 bg-white rounded-xl shadow-lg px-2 py-2 ">
              <div className="flex flex-col h-full">
                <div className="flex flex-row justify-between font-bold text-gray-500 text-sm sm:text-sm md:text-lg xl:text-xl border-b-2">
                  <p className="flex font-bold text-gray-500 text-sm sm:text-sm md:text-lg xl:text-xl border-gray-100 py-2 mx-8">
                    Alarms
                  </p>
                  <p className="flex font-bold text-gray-500 text-sm sm:text-sm md:text-lg xl:text-xl border-gray-100 py-2 mx-14">
                    Link
                  </p>
                </div>
                <div className="w-full flex flex-col h-full overflow-auto">
                  {alarms.map((data) => {
                    return (
                      <CardAlarmElement
                        key={data.name + "_" + data.device_id}
                        data={data}
                        token={props.token}
                        url={fetchData._attr.url}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const CardAlarmElement = ({ data, token, url }) => {
  // console.log(data)
  let d = new Date(data.timestamp);
  var date =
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

  let startT = new Date(data.startTime);
  var dateStart =
    ("00" + startT.getDate()).slice(-2) +
    "-" +
    ("00" + (startT.getMonth() + 1)).slice(-2) +
    "-" +
    startT.getFullYear() +
    " " +
    ("00" + startT.getHours()).slice(-2) +
    ":" +
    ("00" + startT.getMinutes()).slice(-2) +
    ":" +
    ("00" + startT.getSeconds()).slice(-2);

  let abortController = new AbortController();

  const [text, setText] = useState("");
  const [isVisible, setIsVisible] = useState(true);
  const [colors, setColors] = useState("bg-white");
  const [color, setColor] = useState(`border-red-500`);
  const [isBlocked, setIsBlocked] = useState("");
  const [hover, setHover] = useState("hover:bg-yellow-300");

  const [acknowButton, setAcknowButton] = useState(false);
  const [hoverAck, setHoverAck] = useState("hover:bg-blue-700");
  const [dateTime, setDateTime] = useState("");
  const [visibleAcknow, setVisibleAcknow] = useState(true);

  const max_text_size = 600;
  const truncatedText =
    text.length > max_text_size ? text.slice(0, max_text_size) + "..." : text;

  const [popup, setPopup] = useState(false);

  useEffect(() => {
    const intervalId = setInterval(() => {
      let now_date = new Date().getTime();
      let beforest = new Date(data.timestamp).getTime();
      if (isVisible) {
        setColors((prevColor) =>
          prevColor == "bg-red-300" ? "bg-white" : "bg-red-300"
        );
      } else {
        setColors("bg-white");
        setIsVisible(false);
      }
      if (data.chk_watch >= 0) {
        if (data.note !== "") {
          setColor("border-blue-300");
          if (data.note == undefined) {
            setText("[Ack] : " + "");
          }
          if (data.acknow > 0) {
            setDateTime(date);
          }
          setText("[Ack] : " + data.note + ` [ ${data.acknow} ]`);
          setIsVisible(false);
          setAcknowButton(true);
          setHoverAck("");
          setIsBlocked(true);
          setHover("");
          setColors("bg-white");
        } else {
          if (data.chk_watch > 0) {
            if (now_date - beforest >= 300000) {
              setIsBlocked(true);
              setText("[เฝ้า] : เฝ้าระวัง 5 นาที แต่ Alarm ยังไม่หาย");
              setIsVisible(true);
            } else {
              setIsVisible(false);
              setIsBlocked(true);
              setColors("bg-white");
              setColor("border-yellow-200");
              setHover("");
              setText("[เฝ้า] : กำลังเฝ้าระวัง");
              setDateTime(date);
            }
          }
        }
      }
    }, 500);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const intervalID = setInterval(() => {
      if (data.acknow > 0 && data.note !== "") {
        setVisibleAcknow(false);
        let acknow_datanow = new Date().getTime();
        let acknow_date = new Date(data.timestamp).getTime();

        let limit_time_acknow = 28800000;
        // let limit_time_acknow = 10;
        if (acknow_datanow - acknow_date >= limit_time_acknow) {
          if (data.acknow > 2) {
            setIsVisible(false);
            setAcknowButton(true);
            setColors("bg-white");
          } else {
            setIsVisible(true);
            setAcknowButton(false);
            setColors((prevColor) =>
              prevColor == "bg-white" ? "bg-red-300" : "bg-white"
            );

            switch (data.acknow) {
              case 1:
                setText(
                  "[Ack] : " +
                  data.note +
                  ` [ ยังไม่ได้รับการแก้ไข Acknowledge ครั้งที่ ${data.acknow} ]`
                );
                setVisibleAcknow(true);
                break;
              case 2:
                setText(
                  "[Ack] : " +
                  data.note +
                  ` [ ยังไม่ได้รับการแก้ไข Acknowledge ครั้งที่ ${data.acknow} ]`
                );
                setVisibleAcknow(true);
                break;
              case 3:
                setIsVisible(false);
                setAcknowButton(true);
                setColors("bg-white");
                break;
              default:
                break;
            }
          }
        }
      }
    }, 500);
    return () => clearInterval(intervalID);
  }, []);

  const handleClickWhatch = async (e, data) => {
    e.preventDefault();
    try {
      setDateTime(date);
      setText("กำลังเฝ้าระวัง");
      setIsBlocked(true);
      setColors("bg-white");
      setColor("border-yellow-200");
      setIsVisible(false);

      let response = await axios.post(
        "/api/xcenter/v1/watch_alarm",
        {
          data: data,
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
        setColors("bg-white");
        window.location.reload();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleClickOpenPopup = (e) => {
    e.preventDefault();
    setPopup(true);
  };
  const handleClickClosePopup = (e) => {
    e.preventDefault();
    setPopup(!popup);
  };

  return (
    <>
      <div
        className={`flex flex-row justify-between p-2 lg:my-2 lg:px-2 lg:py-2 text-gray-500 rounded-xl ${colors} ${color} shadow-md border-l-8`}
      >
        <div className="flex flex-row">
          <div className="flex flex-row">
            <p className="text-md font-bold m-3">{data.device_name}</p>
            <p className="text-md font-bold m-3 px-4">{data.name}</p>
            <p className="text-md font-bold m-3 px-4">{data.device_adr}</p>
            <p className="text-md m-3 px-4">[ {dateStart} น. ]</p>
            <p className="text-md m-3 px-4">{truncatedText}</p>
          </div>
          <div className="flex flex-row">
            {isBlocked ? (
              <></>
            ) : (
              <button
                className={`bg-yellow-100 border-2 ${hover} hover:text-blue-800 rounded-xl m-2 px-3`}
                onClick={(e) => handleClickWhatch(e, data)}
              >
                เฝ้าระวัง
              </button>
            )}
            {visibleAcknow ? (
              <>
                <button
                  className={`bg-blue-500 border-2 ${acknowButton} text-white  rounded-xl m-2 p-1`}
                  onClick={handleClickOpenPopup}
                  disabled={acknowButton}
                >
                  Acknowledge
                </button>
              </>
            ) : (
              <></>
            )}
          </div>
        </div>
        <div className="pr-10 m-3">
          <Link
            to={url ? url : ""}
            target={url ? "_blank" : "_self"}
            rel="noopener noreferrer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className={"w-6 h-6 grow text-gray-500"}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
              />
            </svg>
          </Link>
        </div>
      </div>
      {popup && (
        <CardAcknow
          isOpen={popup}
          onClose={handleClickClosePopup}
          data={data}
          token={token}
        />
      )}
    </>
  );
};

const CardParamsElement = ({ data }) => {
  return (
    <>
      <div
        className={
          "flex flex-row justify-between p-2 lg:my-2 lg:px-2 lg:py-2 text-gray-500 rounded-xl bg-white border-green-500 shadow-md border-l-8 cursor-pointer"
        }
      >
        <div className="flex flex-col">
          <p className="text-lg font-medium">{data.name}</p>
          <p className="text-base font-medium">
            value : {data.value} {data.unit}
          </p>
        </div>
      </div>
    </>
  );
};

const CardAcknow = ({ isOpen, onClose, data, token }) => {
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
        "/api/xcenter/v1/acknowledge",
        {
          data: data,
          note: note,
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
      console.log(response)
      if (response.data.status === 200) {
        window.location.reload();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      {isOpen && (
        <div
          id="popup"
          className="fixed inset-0 bg-gray-800 flex items-center justify-center"
          ref={popupRef}
        >
          <div className="bg-white w-[50%] h-[25%] text-center font-bold text-2xl rounded-xl">
            <div className="flex flex-row justify-end px-2 py-auto">
              <button onClick={onClose}>
                <span>&times;</span>
              </button>
            </div>
            <div className="flex flex-row justify-center">
              <h2>Acknowledge</h2>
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

export default DeviceComponent;
