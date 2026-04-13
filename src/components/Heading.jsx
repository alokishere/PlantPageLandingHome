import React from "react";

const Heading = ({ title = "Heading", style }) => {
  return (
    <div className="flex items-center justify-center ">
      <div style={style} className="relative inline-block w-fit px-3 py-2 ">
        <img
          className="h-10 w-10 absolute top-0 right-0 "
          src="/assets/Vector 3.png"
          alt=""
        />
        <h1 className="text-3xl font-bold">{title}</h1>
        <img
          className="h-10 w-10 absolute bottom-0 left-0"
          src="/assets/Vector 4.png"
          alt=""
        />
      </div>
    </div>
  );
};

export default Heading;
