import React from 'react'
import ReactLoading from "react-loading";
function Loading(props) {
  return (
    <>
      <div className="flex flex-col grow">
        <div className="flex flex-col grow gap-y-3 bg-white rounded-xl shadow-md px-4 py-2">
          <div className="flex flex-col items-center h-full gap-y-2">
            <div className="flex grow items-end">
              <ReactLoading
                type="spinningBubbles"
                color="#374151"
                hight="64px"
                width="64px"
              />
            </div>
            <div className="flex grow text-slate-800 text-base font-medium">
              {props.error === "" ? "Loading" : props.error}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Loading