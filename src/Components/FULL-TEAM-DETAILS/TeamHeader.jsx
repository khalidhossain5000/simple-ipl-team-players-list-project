import React, { use } from "react";
import bg from "../../assets/header/team-header.avif";
const TeamHeader = ({ allTeamPromise, shortName }) => {
  const allTeamData = use(allTeamPromise);
  const currentTeamName = shortName.split(" ")[0];
  const currentTeam = allTeamData.find((team) =>
    team.teamName.split(" ").includes(currentTeamName),
  );
  

  return (
    <div className="bg-[#031945] pb-24 relative z-50 pt-34">
      <div className="max-w-[1320px] mx-auto flex items-center relative z-50 gap-6 justify-around">
        {/* logo and name */}
        <div className="flex items-center gap-6 flex-1 relative z-0">
          <div className="w-[130px] h-[130px] text-center flex items-center justify-center relative z-0">
            <div
              className="
      absolute
      bg-no-repeat
      bg-contain
      w-[500px]
      h-[400px]
      right-[-210px]
      top-[-130px]
      z-0
    "
              style={{ backgroundImage: `url(${bg})` }}
            ></div>
            <img
              src={currentTeam.logo}
              alt="team logo"
              className="relative z-5"
            />
          </div>
          {/* title */}
          <div className="pl-4 ml-4 border-l border-l-gray-600">
            <h2 className="text-3xl font-bold text-white mb-[14px]">
              {currentTeam.teamName}
            </h2>
            <div className="">
              <a
                href="#"
                className="bg-[#ef4123] rounded-[2px] text-[16px] font-bold text-white mt-5 -skew-1 py-1 px-4 w-fit flex items-center gap-2"
              >
                Official Team site{" "}
                <span>
                  <img
                    src="https://www.iplt20.com/assets/images/off-link.svg"
                    alt="link image"
                  />
                </span>
              </a>
            </div>
          </div>
        </div>
        {/* more details */}
        <div className="flex-1">
          <div className="bg-[#112a5c] rounded-[10px] w-[70%]">
            <p className="w-full pt-[11px] pr-[15px] pl-[15px] pb-[8px] text-[16px] border-b-2 border-b-[#031945] text-white flex items-center gap-5">
              <span className="text-[#ffc52f]">Captain</span>
              <b>-</b>
              {currentTeam.Captain}
            </p>
            {/* coach */}
            <p className="w-full pt-[11px] pr-[15px] pl-[15px] pb-[8px] text-[16px] border-b-2 border-b-[#031945] text-white flex items-center gap-5">
              <span className="text-[#ffc52f]">Coach</span>
              <b>-</b>
              {currentTeam.Coach}
            </p>
            {/* owner */}
            <p className="w-full pt-[11px] pr-[15px] pl-[15px] pb-[8px] text-[16px] border-b-2 border-b-[#031945] text-white flex items-center gap-5">
              <span className="text-[#ffc52f]">Owner</span>
              <b>-</b>
              {currentTeam.Owner}
            </p>
            {/* venue */}
            <p className="w-full pt-[11px] pr-[15px] pl-[15px] pb-[8px] text-[16px] border-b-2 border-b-[#031945] text-white flex items-center gap-5">
              <span className="text-[#ffc52f]">Venue</span>
              <b>-</b>
              {currentTeam.Venue}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamHeader;
