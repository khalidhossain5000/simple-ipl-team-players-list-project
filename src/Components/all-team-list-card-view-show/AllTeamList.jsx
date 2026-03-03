import React, { use } from "react";
import "./allTeamstyle.css";
import logo from "../../assets/IPL_LOGO_CORPORATE_2024.png";
import SingleTeamDetails from "../single-team-details-individ-card-view/SingleTeamDetails";
import { Link } from "react-router";

const AllTeamList = ({ allTeamPromise, handleShowPlayer }) => {
  const allTeamDetails = use(allTeamPromise);
  console.log(allTeamDetails, "all team details");
  const columns = 4; // number of columns per row

  // Split teams into rows
  const rows = [];
  for (let i = 0; i < allTeamDetails.length; i += columns) {
    rows.push(allTeamDetails.slice(i, i + columns));
  }
  return (
    <div className="bg-[#071026]">
      <header className="header h-[30vh]">
        <div className="relative z-20">
          <img className="relative z-10 w-36 mx-auto py-20" src={logo} alt="" />
          <h1 className="text-[#121621] text-center text-[96px] font-bold relative bottom-40 -z-0 ">
            TEAM
          </h1>
        </div>
      </header>

      <section className="sticky top-0 grid grid-cols-4 w-[1250px] mx-auto gap-0 justify-items-center m-0 py-12 ">
        {/* {allTeamDetails.map((team) => (
          <SingleTeamDetails
            handleShowPlayer={handleShowPlayer}
            key={team.id}
            team={team}
          ></SingleTeamDetails>
        ))} */}

        {/* {
        allPlayers.map((player)=><SingleTeamDetails
        player={player}
        ></SingleTeamDetails>)
    // আমি এভাবে দুইটা ম্যাপ করে ভিন্ন ডাঁটা একই component এ পাঁঠাতে পারব কিনা..   } */}
      </section>

      <section className="w-[90%] max-w-[1350px] mx-auto py-12 flex flex-col gap-6">
        {rows.map((row, rowIndex) => (
          // Use flex container per row

          <div key={rowIndex} className="flex flex-wrap justify-center gap-8">
            {row.map((team) => (
              <Link 
              key={team.id}
              to={`team-details/${team.teamName}`}
              >
                <div className="w-full sm:w-[45%] md:w-[30%] lg:w-[22%]">
                  <SingleTeamDetails
                    handleShowPlayer={handleShowPlayer}
                    team={team}
                  />
                </div>
              </Link>
            ))}
          </div>
        ))}
      </section>

      <div>{}</div>
    </div>
  );
};

export default AllTeamList;
