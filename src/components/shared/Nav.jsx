import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
function Nav() {
  const [role, setRole] = useState("User");

  useEffect(() => {
    let session = localStorage.getItem("session");
    let user = jwtDecode(session);

    if (user.level === "Administrator") {
      setRole("Administrator");
    } else {
      setRole("User");
    }
  }, []);

  const [showMenu, setShowMenu] = useState(false);
  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };
  const [showAnalysis, setShowAnalysis] = useState(false);
  const toggleAnalysis = () => {
    setShowAnalysis(!showAnalysis);
  };
  const [showDevice, setShowDevice] = useState(false);
  const toggleDevice = () => {
    setShowDevice(!showDevice);
  };
  const [showSetting, setShowSetting] = useState(false);
  const toggleSetting = () => {
    setShowSetting(!showSetting);
  };

  return (
    <>
      <nav className=" flex w-full bg-white justify-between px-4 py-3 items-center">
        <div className="flex md:hidden">
          <button
            id="menu-toggle"
            className="self-center "
            onClick={toggleMenu}
          >
            {showMenu ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
        <div className="flex w-48">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 150 65"
            className="h-10 grow w-auto"
          >
            <path
              className="fill-slate-800"
              d="m 14.009673,0.0024716 c -2.288699,0 -4.3870855,0.33242982 -6.2741499,0.99728947 C 5.8731746,1.6399047 4.3531423,2.5815833 3.2100286,3.8359188 v 0.00618 c -1.1332273,1.2704 -1.7128169,2.8509864 -1.7128169,4.651545 0,1.6905722 0.5066775,3.1475792 1.5138533,4.2956362 0.9935821,1.131991 2.3850913,2.010644 4.1423969,2.650788 1.7424761,0.633965 3.7864871,1.107275 6.1320331,1.417461 h 0.0074 c 1.899423,0.231094 3.492367,0.475782 4.789956,0.730357 h 0.0074 0.0074 c 1.30006,0.224915 2.255333,0.561052 2.86211,0.966394 l 0.01607,0.0074 0.0062,0.0087 c 0.599363,0.36456 0.85023,0.813155 0.85023,1.557106 0,0.872474 -0.317601,1.539805 -1.019534,2.134224 -0.0012,0.0012 -0.0037,-0.0012 -0.0062,0 -0.0025,0.0012 0.0025,0.0062 0,0.0074 -0.7353,0.591947 -1.689337,1.0529 -2.871996,1.371736 -1.195017,0.297828 -2.433288,0.451067 -3.733348,0.451067 -2.284991,0 -4.2424963,-0.428822 -5.8898158,-1.26175 C 6.6628499,21.979914 5.0970931,20.78984 3.6079557,19.250035 L 3.2174434,18.844693 2.870184,19.294524 -5.761714e-4,23.094604 0.28118591,23.397375 c 1.77337099,1.905602 3.81985349,3.290932 6.13326849,4.142397 2.3035286,0.848994 4.8851116,1.269165 7.7410426,1.269165 2.622364,0 4.927129,-0.368268 6.900699,-1.11469 1.971099,-0.746423 3.519555,-1.816624 4.612001,-3.210605 1.119633,-1.395217 1.691808,-3.047479 1.691808,-4.893762 0,-1.43847 -0.358382,-2.660675 -1.099861,-3.608532 -0.0012,-0.0025 -0.0062,0.0012 -0.0074,0 -0.69699,-0.949094 -1.670799,-1.690573 -2.885589,-2.207137 -1.172773,-0.5351 -2.500021,-0.931792 -3.969386,-1.195017 h -0.01606 C 17.932117,12.29496 16.430622,12.057687 14.879695,11.878496 h -0.0074 C 13.243512,11.67459 11.805043,11.418779 10.569244,11.117244 h -0.0062 C 9.3791352,10.820653 8.4745306,10.419018 7.8553955,9.9370565 7.2931072,9.4575667 7.0274105,8.8680907 7.0274105,8.0314551 7.0274105,7.362888 7.2720986,6.835202 7.8319154,6.3421184 8.4028543,5.84162 9.2061234,5.4461644 10.261495,5.1779961 h 0.0062 c 1.057844,-0.29412 2.268927,-0.4498307 3.624598,-0.4498307 2.003229,0 3.716046,0.3608532 5.159459,1.0689658 1.491609,0.7217064 2.711342,1.6572059 3.669086,2.810206 l 0.353438,0.430058 3.424398,-3.755592 -0.244688,-0.3274866 C 25.037939,3.3601364 23.378262,2.1404032 21.30212,1.2864663 19.24328,0.42511472 16.814935,0.0024716 14.009673,0.0024716 Z"
            ></path>
            <path
              className="fill-slate-800"
              d="M 39.074219,0.00369794 V 28.800573 h 5.328125 V 0.00369794 Z m 25.880859,0 V 20.669714 L 46.400391,2.115026 v 8.128907 l 18.552734,18.55664 H 70.28125 V 0.00369794 Z"
            ></path>
            <path
              className="fill-slate-800"
              d="M 93.918882,0.0037074 93.974493,0.12110826 79.987724,28.800287 h 5.895995 L 96.926815,6.166635 107.96744,28.800287 h 5.896 L 99.871723,0.11987246 99.929806,0.0024716 h -0.113693 -5.784774 z"
            ></path>
            <path
              className="fill-slate-800"
              d="m 123.56075,13.265062 v 15.533989 h 5.32752 V 18.588883 h 11.81671 c 5.1298,-0.0012 9.29444,-4.159698 9.29444,-9.2944417 C 149.99942,4.1596981 145.83849,0 140.70498,0 h -11.81671 -5.32752 v 5.3299994 h 17.14176 c 2.1886,0 3.96568,1.7758425 3.96568,3.9656777 10e-4,2.1898349 -1.77461,3.9681499 -3.96568,3.9681499 z"
            ></path>
            <circle
              className="fill-cyan-500"
              cx="96.944115"
              cy="19.8"
              r="3.25"
            ></circle>
            <path
              className="fill-slate-200"
              d="m 9.380371,36.20095 c -2.2392671,0 -4.0422972,1.801794 -4.0422972,4.042297 V 60.957703 C 5.3380738,63.198206 7.1411039,65 9.380371,65 h 4.134982 V 59.673708 H 10.66313 V 41.52477 h 2.853459 v -5.326292 z"
            ></path>
            <path
              className="fill-cyan-500"
              d="m 21.127872,36.20095 v 17.404987 c -0.0012,0.05314 -0.0012,0.105043 -0.0025,0.156946 0,6.204945 5.028464,11.235881 11.233409,11.23341 6.203709,0 11.230938,-5.028465 11.230938,-11.23341 0,-6.202473 -5.028465,-11.229701 -11.230938,-11.230937 -0.03337,0 -0.0655,0 -0.09886,0 -2.052661,0.02101 -4.06207,0.599362 -5.807017,1.67945 V 36.20095 Z M 32.35881,47.855766 c 3.262508,0 5.905882,2.644609 5.905882,5.904646 0.0012,3.26498 -2.643374,5.908353 -5.905882,5.908353 -3.262508,0 -5.907117,-2.645845 -5.905881,-5.908353 0,-3.260037 2.643373,-5.904646 5.905881,-5.904646 z"
            ></path>
            <path
              className="fill-cyan-500"
              d="m 51.199796,46.412353 v 8.916287 h 0.0025 c 0,5.336179 4.325295,9.663945 9.663945,9.665181 5.33865,0 9.666417,-4.327767 9.666417,-9.665181 V 46.412353 H 65.20513 v 8.916287 c 0,2.394978 -1.942675,4.341361 -4.340125,4.340125 -2.396213,-0.0012 -4.337653,-1.942675 -4.337653,-4.340125 v -8.916287 z"
            ></path>
            <path
              className="fill-cyan-500"
              d="m 81.343395,36.20095 c -1.775843,0.02719 -3.198247,1.474307 -3.198247,3.248914 0,1.79438 1.453299,3.248915 3.248915,3.248915 1.793144,0 3.246443,-1.454535 3.248914,-3.248915 -0.0025,-1.791908 -1.45577,-3.247679 -3.248914,-3.248914 -0.01854,0 -0.03337,0 -0.05067,0 z m -2.613714,10.208932 v 18.586411 h 5.327528 V 46.409882 Z"
            ></path>
            <path
              className="fill-cyan-500"
              d="m 92.253025,36.20095 v 22.176405 c 0,2.592706 1.062787,4.933308 2.775604,6.616466 l 3.76795,-3.76795 c -0.747658,-0.72047 -1.218498,-1.727646 -1.218498,-2.850987 V 36.20095 Z"
            ></path>
            <path
              className="fill-cyan-500"
              d="m 123.54592,36.203421 v 8.007975 c -1.74742,-1.080088 -3.75559,-1.662149 -5.80949,-1.67945 -0.0334,0 -0.0667,0 -0.0989,0 -6.2037,0.0012 -11.23093,5.028464 -11.23093,11.230937 -10e-4,6.204945 5.02723,11.23341 11.23093,11.23341 6.20495,0.0025 11.23341,-5.025993 11.23341,-11.230938 v -0.0025 -17.559462 z m -5.90836,11.652345 c 3.26128,0 5.90465,2.644609 5.90589,5.904646 0,3.26498 -2.64585,5.908353 -5.90589,5.908353 -3.26374,0 -5.90835,-2.645845 -5.90588,-5.908353 0,-3.260037 2.64461,-5.904646 5.90588,-5.904646 z"
            ></path>
            <path
              className="fill-slate-200"
              d="m 140.616,36.20095 c 2.24051,0 4.0423,1.801794 4.0423,4.042297 V 60.957703 C 144.6583,63.198206 142.85403,65 140.616,65 h -4.13498 v -5.326292 h 2.85346 V 41.52477 h -2.85346 v -5.326292 z"
            ></path>
          </svg>
        </div>
      </nav>
      {showMenu ? (
        <div className="flex flex-col w-full justify-start gap-y-2 bg-white">
          <div className="text-gray-800 flex flex-col w-full grow">
            <button
              id="device-toggle"
              className=" flex flex-row justify-between w-full py-2"
              onClick={toggleDevice}
            >
              <p className="px-6 font-bold  ">Devices</p>
              {showDevice ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 mx-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 15.75l7.5-7.5 7.5 7.5"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 mx-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              )}
            </button>

            {showDevice ? (
              <div className="flex flex-col">
                <Link
                  to={"/"}
                  className="flex hover:bg-gray-700 hover:text-white rounded-md px-6 py-2 gap-x-3 text-base font-medium"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
                    />
                  </svg>
                  <p className="flex">Dashboard</p>
                </Link>
                <Link
                  to={"/devices"}
                  className="flex hover:bg-gray-700 hover:text-white rounded-md px-6 py-2 gap-x-3 text-base font-medium"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"
                    />
                  </svg>
                  <p className="flex">Devices</p>
                </Link>
                {/* <Link to={"/alarm_log"} className="flex hover:bg-gray-700 hover:text-white rounded-md px-6 py-2 gap-x-3 text-base font-medium">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                    />
                  </svg>
                  <p className="flex">Alarms Log</p>
                </Link> */}
              </div>
            ) : null}
            <button
              id="setting-toggle"
              className=" flex flex-row justify-between w-full py-2"
              onClick={toggleAnalysis}
            >
              <p className="px-6 font-bold  ">Analysis</p>
              {showAnalysis ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 mx-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 15.75l7.5-7.5 7.5 7.5"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 mx-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              )}
            </button>
            {showAnalysis ? (
              <div className="flex flex-col">
                {role === "Administrator" ? <></> : <></>}

                <Link
                  to={"/reports"}
                  className="flex hover:bg-gray-700 hover:text-white rounded-md px-6 py-2 gap-x-3 text-base font-medium"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.45 15.18L22 7.31V21H2V3h2v12.54L9.5 6L16 9.78l4.24-7.33l1.73 1l-5.23 9.05l-6.51-3.75L4.31 19h2.26l4.39-7.56z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <p className="flex">Reports</p>
                </Link>
              </div>
            ) : null}
            <button
              id="setting-toggle"
              className=" flex flex-row justify-between w-full py-2"
              onClick={toggleSetting}
            >
              <p className="px-6 font-bold  ">Settings</p>
              {showSetting ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 mx-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 15.75l7.5-7.5 7.5 7.5"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 mx-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              )}
            </button>
            {showSetting ? (
              <div className="flex flex-col">
                {role === "Administrator" ? (
                  // <Link
                  //   to={"/users"}
                  //   className="flex hover:bg-gray-700 hover:text-white rounded-md px-6 py-2 gap-x-3 text-base font-medium"
                  // >
                  //   <svg
                  //     xmlns="http://www.w3.org/2000/svg"
                  //     fill="none"
                  //     viewBox="0 0 24 24"
                  //     strokeWidth="1.5"
                  //     stroke="currentColor"
                  //     className="w-6 h-6"
                  //   >
                  //     <path
                  //       strokeLinecap="round"
                  //       strokeLinejoin="round"
                  //       d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                  //     />
                  //   </svg>
                  //   <p className="flex">Users</p>
                  // </Link>
                  <></>
                ) : (
                  <></>
                )}
                {/* 
                <Link to={"/settings"} className="flex hover:bg-gray-700 hover:text-white rounded-md px-6 py-2 gap-x-3 text-base font-medium">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <p className="flex">Settings</p>
                </Link> */}
                <Link
                  to={"/logout"}
                  className="flex hover:bg-gray-700 hover:text-white rounded-md px-6 py-2 gap-x-3 text-base font-medium"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 4H18C19.1046 4 20 4.89543 20 6V18C20 19.1046 19.1046 20 18 20H15M8 8L4 12M4 12L8 16M4 12L16 12"
                    />
                  </svg>
                  <p className="flex">Logout</p>
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}

export default Nav;
