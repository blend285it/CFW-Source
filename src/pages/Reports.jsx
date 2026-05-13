import React, { useState } from "react";
import Loading from "../components/shared/Loading";
import axios from "axios";
import ExcelJS from "exceljs";

function Reports(props) {
  let abortController = new AbortController();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [time, setTime] = useState({
    start: 0,
    end: 0,
  });
  document.title = "Analysis";
  const exportExcelFile = (data, key) => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Alarm Xcenter");

    sheet.getRow(1).border = {
      top: { style: "thin", color: { argb: "FFFF0000" } },
      left: { style: "thin", color: { argb: "000000FF" } },
      bottom: { style: "thin", color: { argb: "F08080" } },
      right: { style: "thin", color: { argb: "FF00FF00" } },
    };

    sheet.getRow(1).fill = {
      type: "pattern",
      pattern: "darkVertical",
      fgColor: { argb: "FFFF00" },
    };

    sheet.getRow(1).font = {
      size: 16,
      bold: true,
    };

    sheet.columns = [
      {
        header: "DateTime",
        key: "datetime",
        width: "20",
      },
      {
        header: "Mac Address",
        key: "mac_address",
        width: "20",
      },
      {
        header: "Store Name",
        key: "store_name",
        width: "32",
      },
      {
        header: "Adr",
        key: "adr",
        width: "20",
      },
      {
        header: "Device Name",
        key: "device_name",
        width: "32",
      },
      {
        header: "Detail Alarm",
        key: "detail_alarm",
        width: "32",
      },
      {
        header: "Tickets",
        key: "tickets",
        width: "32",
      },
      {
        header: "Acknowledge DateTime",
        key: "timestamp_acknow",
        width: "48",
      },
    ];

    Promise.all(
      data?.map(async (items, index) => {
        const rowNumber = index + 1;
        sheet.addRow({
          datetime: items?.Timestamp_Start,
          mac_address: items?.Mac_Address,
          store_name: items?.Store_Name,
          adr: items?.Device_Adr,
          device_name: items?.Device_Name,
          detail_alarm: items?.Alarm_Name,
          tickets: items?.Note,
          timestamp_acknow: items?.Timestamp_Acknow,
        });
      })
    );
    workbook.xlsx.writeBuffer().then(function (data) {
      const blob = new Blob([data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `Xcenter-Report-${key}.xlsx`;
      anchor.click();
      window.URL.revokeObjectURL(url);
    });
  };
  const onChangeDateTime = (e) => {
    const { name, value } = e.target;
    setTime({ ...time, [name]: new Date(value).getTime() });
  };
  const postRequestReportsCustom = async () => {
    try {
      let response = await axios.post(
        "/api/xcenter/v1/analysis/reports/custom",
        {
          start: time.start,
          end: time.end,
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
        let data = await response.data.data;
        exportExcelFile(data, "customreport");
        setLoading(false);
      } else {
        alert(`Don't has Data...`);
        window.location.reload();
      }
    } catch (error) {
      setError("Somthing went wrong...", error);
      setLoading(true);
      console.error(error);
    } finally {
      return () => abortController.abort();
    }
  };

  const postRequestReports = async (key) => {
    try {
      let response = await axios.post(
        "/api/xcenter/v1/analysis/reports",
        {
          key: key,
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
        let data = await response.data.data;
        exportExcelFile(data, key);
        setLoading(false);
      } else {
        alert(`Don't has Data...`);
        window.location.reload();
      }
    } catch (error) {
      setError("Somthing went wrong...", error);
      setLoading(true);
      console.error(error);
    }
  };
  const handleClickReports = (e, key) => {
    e.preventDefault();
    postRequestReports(key);
  };
  const handleClickCustom = (e) => {
    e.preventDefault();
    if (time.start !== 0 && time.end !== 0) {
      postRequestReportsCustom();
    } else {
      alert("Please!! Select Start time & End time.");
    }
  };

  return loading ? (
    <Loading error={error} />
  ) : (
    <>
      <div className="flex flex-col grow">
        <div className="flex flex-col h-100 grow gap-y-3 bg-white rounded-xl shadow-md px-6 py-2 md:text-center">
          <div className="flex flex-row border-b-2 border-gray-200">
            <p className="font-bold p-3 w-1/2 text-gray-500 text-lg sm:text-xl md:text-2xl xl:text-3xl">
              Analysis
            </p>
          </div>
          <div className="flex flex-col h-[90%] w-full border-2 rounded-xl p-4 shadow-xl">
            <div
              className="grid grid-flow-col iphone14pro:grid-flow-row sm:grid-flow-col ssm:grid-flow-row smm:grid-flow-row
             smmm:grid-flow-row smmmm:gride-flow-col laptop:grid-flow-col md:grid-flow-row lg:grid-flow-col gap-10 auto-cols-max px-6 justify-center mt-5"
            >
              <div className="flex flex-col border-2 max-w-fit p-4 rounded-lg shadow-md">
                <div className="flex flex-col text-center">
                  <h2 className="font-semibold text-2xl">Report Yesterday</h2>
                  <h4>00:00-23:59</h4>
                </div>
                <br />
                <div className="text-center text-gray-800 bg-blue-100 border-2 hover:bg-blue-500 hover:text-white rounded-lg p-2 font-bold cursor-pointer">
                  <button onClick={(e) => handleClickReports(e, "yesterday")}>
                    Download
                  </button>
                </div>
              </div>
              <div className="flex flex-col border-2 max-w-fit p-4 rounded-lg shadow-md">
                <div className="flex flex-col text-center">
                  <h2 className="font-semibold text-2xl">Report Today</h2>
                  <h4>00:00-Now</h4>
                </div>
                <br />
                <div className="text-center text-gray-800 bg-blue-100 border-2 hover:bg-blue-500 hover:text-white rounded-lg p-2 font-bold cursor-pointer">
                  <button onClick={(e) => handleClickReports(e, "today")}>
                    Download
                  </button>
                </div>
              </div>
              <div className="flex flex-col border-2 max-w-fit p-4 rounded-lg shadow-md">
                <div className="flex flex-col text-center">
                  <h2 className="font-semibold text-2xl">Report Summary</h2>
                  <h4>Month</h4>
                </div>
                <br />
                <div className="text-center text-gray-800 bg-blue-100 border-2 hover:bg-blue-500 hover:text-white rounded-lg p-2 font-bold cursor-pointer">
                  <button onClick={(e) => handleClickReports(e, "summary")}>
                    Download
                  </button>
                </div>
              </div>
            </div>
            <div
              className="flex flex-col w-[40%] mx-[30%] mt-[5%] border-2 p-4 shadow-md rounded-xl iphone14pro:w-full 
            iphone14pro:mx-0 lg:w-[50%] lg:mx-[30%] laptop:w-[40%] destop:w-[40%] md:w-[60%] md:mx-[20%] laptop:mx-[30%]"
            >
              <div className="flex flex-col">
                <div className="flex flex-col text-center">
                  <div className="flex flex-col text-center">
                    <h2 className="font-semibold text-2xl">Report Custom</h2>
                    <br />
                    <div
                      className="flex sm:flex-col smal:flex-col laptop:flex-col justify-center iphone14pro:flex-col 
                    laptop1:flex-col laptop2:flex-col laptop3:flex-col laptop4:flex-col laptop5:flex-row desktop:flex-row"
                    >
                      <div className="border-2 rounded-md p-1 m-2 bg-gray-100 font-semibold shadow-xl">
                        <h3>Start</h3>
                        <input
                          type="datetime-local"
                          name="start"
                          onChange={onChangeDateTime}
                        />
                      </div>
                      <div className="border-2 rounded-md p-1 m-2 bg-gray-100 font-semibold shadow-xl">
                        <h3>End</h3>
                        <input
                          type="datetime-local"
                          name="end"
                          onChange={onChangeDateTime}
                        />
                      </div>
                    </div>
                  </div>
                  <br />
                </div>
              </div>
              <div className="flex justify-center">
                <div className="text-center text-gray-800 bg-blue-100 border-2 hover:bg-blue-500 hover:text-white rounded-lg p-2 font-bold cursor-pointer">
                  <button onClick={handleClickCustom}>Download</button>
                </div>
              </div>
            </div>
          </div>
          <br />
        </div>
      </div>
    </>
  );
}

export default Reports;
