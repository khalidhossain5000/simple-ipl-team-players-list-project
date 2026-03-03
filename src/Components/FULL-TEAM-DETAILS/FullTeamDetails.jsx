import React, { Suspense } from "react";
import { useLoaderData, useParams } from "react-router";
import TeamHeader from "./TeamHeader";
import PlayerList from "../PlayerListTeamWise/PlayerList";
//THIS COMPONENT WILL SHOW ALL FULL TEAM LIST WITH THEIR PLAYERS AFTER CLICKING ON THE CARD //এখণ এগুলা দেখানোর জন্য আমার ঐ ডাটা গুলা লাগবে JEGULA ASBE CARD ER UPRO CILICK KORAR POR. MANE CLICK KORAR POR AMAR 2 TA DATA LAGBE I.TEAM DETAILS SHORT AND NUMBER 2 IS ALL TEAM PLAYER LIST EKHON HOW TO DO THAT.

const allTeamPromise = fetch("/team-details.json").then((res) => res.json());
// const playerListPromise = fetch("/all-players.json").then((res) => res.json());
const FullTeamDetails = () => {
  const { teamName } = useParams();
  // const shortName = teamName.split(" ")[0].toLowerCase();
  const shortName = teamName.split(" ");

  const allPlayers = useLoaderData();
const cityName = shortName[shortName.length - 1].toLocaleLowerCase();
  // const currentTeamPlayers = allPlayers.filter(
  //   (player) => player.team.toLowerCase() === shortName,
  // );
  const currentTeamPlayers = allPlayers.filter(
    (player) => player.team.toLowerCase() === cityName,
  );

  console.log(currentTeamPlayers, "this is current team players data",allPlayers,shortName);
  return (
    <div>
      <header className="">
        <Suspense
          fallback={
            <h2 className="py-22 bg-red-600 text-4xl font-bold flex items-center justify-center animate-bounce">
              All team is loadinggg.........
            </h2>
          }
        >
          <TeamHeader
            shortName={teamName}
            allTeamPromise={allTeamPromise}
          ></TeamHeader>
        </Suspense>
      </header>
     <main
  className="
    relative z-50
    bg-[#f0f2f8]
   
    bg-[url('https://documents.iplt20.com/ipl/assets/images/rounded_spiral-bottom-section-bg.png')]
    bg-repeat-y
    bg-[length:120%]
    bg-center
    bg-top
  w-full
  "
>
        

        <PlayerList currentTeamPlayers={currentTeamPlayers}></PlayerList>
      </main>
    </div>
  );
};

export default FullTeamDetails;
