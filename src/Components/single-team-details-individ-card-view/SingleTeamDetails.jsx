// import React, { useState } from 'react';

const SingleTeamDetails = ({ team, player }) => {
  console.log(player);
  if (team) {
    const { teamName, logo, secondaryColor, primaryColor } = team;

    return (
      <div
        // onClick={() => handleShowPlayer(player)}
        className=" relative cursor-pointer hover:bg-amber-50 hover:z-50 w-[296px] h-[296px] rounded-[8px] mt-5 mx-2"
        style={{ background: secondaryColor }}
      >
        {/* overlay */}
        <div className="absolute inset-0 bg-[#b3b6bd] opacity-0 hover:opacity-95 ">
          <img className="w-36 mx-auto mt-12" src={logo} alt="" />
        </div>

        {/* MAin card single container for every card */}

        {/* image  */}
        <div
          className=" flex justify-center items-center h-44 rounded-b-[50%]"
          style={{ background: primaryColor }}
        >
          <img className="w-[120px] mx-auto" src={logo} alt="" />
        </div>
        <div>
          <h1 className="mt-8 text-center text-xl text-white font-bold">
            {teamName}
          </h1>
        </div>
      </div>
    );
  }
};

export default SingleTeamDetails;
