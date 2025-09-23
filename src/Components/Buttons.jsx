import React, { useContext, useState } from "react";
import { countcontext } from "../Context/CountContext";

const Buttons = () => {
  const { count, setcount } = useContext(countcontext);
  return (
    <div>
    <div className="w-[40rem] p-5 rounded-4xl border-5 flex items-center justify-between  ">
      <button
        className=" bg-green-600 text-4xl text-white px-8 py-4 rounded-full hover:cursor-pointer hover:bg-green-800 hover:duration-200 hover:scale-98 "
        onClick={() => {
          setcount(count + 1);
        }}
      >
        <i className="ri-add-line"></i>
      </button>
    
      <button
        className="bg-yellow-600 text-4xl text-white px-8 py-4 rounded-full hover:cursor-pointer hover:bg-yellow-800 hover:duration-200 hover:scale-98"
        onClick={() => {
          setcount(0);
        }}
      >
        <i className="ri-reset-left-line"></i>
      </button>
      <button
        className="bg-red-600 text-4xl text-white px-8 py-4 rounded-full hover:cursor-pointer hover:bg-red-800 hover:duration-200 hover:scale-98"
        onClick={() => {
          if (count > 0) {
            setcount(count - 1);
          }
        }}
      >
        <i className="ri-subtract-line"></i>
      </button>
      </div>
    </div>
  );
};

export default Buttons;
