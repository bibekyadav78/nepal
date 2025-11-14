import React from "react";
const Test = () => {
  return (
    <div className="bg-green-100 flex flex-col justify-between  h-screen">
      <div className="bg-gray-300 flex justify-between p-6 h-full">
        <div className="bg-purple-200 h-[15vh]"> hello</div>
        <div className="bg-amber-200 h-[15vh]">hell2</div>
      </div>
      <div>
          <div className="h-[400px] mx-auto w-[400px] bg-amber-950"></div>
      </div>
      <div className="bg-gray-300 flex justify-between p-6 h-[20vh]">
        <div className="bg-purple-200 h-[15vh]"> hello</div>
        <div className="bg-amber-200 h-[15vh]">hell2</div>
      </div>
    </div>
  );
};

export default Test;