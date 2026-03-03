import React from "react";

const PlayerCard = ({ bat, allrounder, bowler }) => {
  const playerImage = bat?.image ?? allrounder?.image ?? bowler?.image;
  const player = bat ?? allrounder ?? bowler;
  console.log(allrounder, "alrounder", player, "playerplayer");

  const isCaptains =
    bat?.isCaptain ?? allrounder?.isCaptain ?? bowler?.isCaptain ?? false;

  const roleText = bat
    ? bat.role === "Wicketkeeper-Batter"
      ? "WK-Batter"
      : "Batter"
    : allrounder
      ? "All Rounder"
      : bowler
        ? "Bowler"
        : "Unknown Role";
  return (
    <div className="w-[260px] border border-[#b8b9bb] rounded-[4px] bg-white mt-0 mr-2 mb-[13px] ml-2 cursor-pointer">
      {/* team icon player cat role wise */}

      {bat?.role === "Wicketkeeper-Batter" && (
        <div className="p-[10px] w-full flex justify-between">
          <span className={`opacity-0 ${isCaptains && "hidden"}`}>""</span>
          {isCaptains && (
            <span>
              {" "}
              <img
                src="https://www.iplt20.com/assets/images/teams-captain-icon.svg"
                alt=""
              />
            </span>
          )}

          <span>
            <img
              src="https://www.iplt20.com/assets/images/teams-wicket-keeper-icon.svg"
              alt=""
            />
          </span>
        </div>
      )}

      {/* batnam sign */}

      {bat?.role === "Batter" && (
        <div className="p-[10px] w-full flex justify-between">
          <span className={`opacity-0 ${isCaptains && "hidden"}`}>""</span>
          {isCaptains && (
            <span>
              {" "}
              <img
                src="https://www.iplt20.com/assets/images/teams-captain-icon.svg"
                alt=""
              />
            </span>
          )}

          <span>
            <img
              src="https://www.iplt20.com/assets/images/teams-batsman-icon.svg"
              alt=""
            />
          </span>
        </div>
      )}

      {/* alrounder sign */}

      {allrounder?.role === "All-Rounder" && (
        <div className="p-[10px] w-full flex justify-between">
          <span className={`opacity-0 ${isCaptains && "hidden"}`}>""</span>
          {isCaptains && (
            <span>
              {" "}
              <img
                src="https://www.iplt20.com/assets/images/teams-captain-icon.svg"
                alt=""
              />
            </span>
          )}

          <span>
            <img
              src="https://www.iplt20.com/assets/images/teams-all-rounder-icon.svg"
              alt=""
            />
          </span>
        </div>
      )}
      {/* bowler sign */}

      {bowler?.role === "Bowler" && (
        <div className="p-[10px] w-full flex justify-between">
          <span className={`opacity-0 ${isCaptains && "hidden"}`}>""</span>
          {isCaptains && (
            <span>
              {" "}
              <img
                src="https://www.iplt20.com/assets/images/teams-captain-icon.svg"
                alt=""
              />
            </span>
          )}
          <span>
            <img
              src="https://www.iplt20.com/assets/images/teams-bowler-icon.svg"
              alt=""
            />
          </span>
        </div>
      )}

      {/* player image */}
      <div>
        <img
          src={playerImage}
          alt="player imag"
          className="h-[200px] mx-auto"
        />
      </div>
      {/* nmae */}
      <div className="pt-[10px] border-t border-t-[#b8b9bb]">
        <span className=" text-lg text-[#352b32] font-bold text-center block">
          {player?.name.toUpperCase()}
        </span>
        <span className="mb-[10px] text-sm text-[#393638]  text-center block">
          {roleText}
        </span>
      </div>

      {/* allrounder card */}
    </div>
  );
};

export default PlayerCard;
