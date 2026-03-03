import React from "react";
import PlayerCard from "./PlayerCard";

const PlayerList = ({ currentTeamPlayers }) => {
  const allBatters = currentTeamPlayers.filter(
    (player) => player.role === "Batter",
  );
  const wkBatter = currentTeamPlayers.filter(
    (player) => player.role === "Wicketkeeper-Batter",
  );
  const allRounders = currentTeamPlayers.filter(
    (player) => player.role === "All-Rounder",
  );
  const alBowlers = currentTeamPlayers.filter(
    (player) => player.role === "Bowler",
  );
  const combineBatters = [...allBatters, ...wkBatter];
 
  return (
    <div className="max-w-[1420px] mx-auto py-22">
      {/* batsman */}
      <h2 className="text-[#1d1d1d] text-3xl font-bold text-left">Batters</h2>
      <div className="w-full flex items-center flex-wrap pt-6">
        {combineBatters.map((bat) => (
          <PlayerCard bat={bat} key={bat.id}></PlayerCard>
        ))}
      </div>


      {/* all rounder */}
       <h2 className="text-[#1d1d1d] text-3xl font-bold text-left">All Rounders</h2>
      <div className="w-full flex items-center flex-wrap pt-6">
        {allRounders.map((allrounder) => (
          <PlayerCard allrounder={allrounder} key={allrounder.id}></PlayerCard>
        ))}
      </div> 
      
      {/* Bowlers */}
       <h2 className="text-[#1d1d1d] text-3xl font-bold text-left">Bowlers</h2>
      <div className="w-full flex items-center flex-wrap pt-6">
        {alBowlers.map((bowler) => (
          <PlayerCard bowler={bowler} key={bowler.id}></PlayerCard>
        ))}
      </div>
    </div>
  );
};

export default PlayerList;
