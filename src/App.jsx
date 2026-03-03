import { Suspense } from "react";
import "./App.css";
import Players from "./Components/full-team-details-with-player/Players";

import AllTeamList from "./Components/all-team-list-card-view-show/AllTeamList";
import FullTeamDetails from "./Components/FULL-TEAM-DETAILS/FullTeamDetails";


// const allPlayersPromise = fetch("./all-players.json").then((res) => res.json());
function App() {
 

  return (
    <>
      {/* <Suspense fallback={<h1>Full Data Loading......</h1>}>
        <FullTeamDetails></FullTeamDetails>
      </Suspense> */}

      {/* This is sending all Players List promise to Players Component
      <Suspense fallback={<h2>All Players Loading............</h2>}>
        <Players
          allPlayersPromise={allPlayersPromise}
          allTeams={allTeamPromise}
        ></Players>
      </Suspense> */}

      {/* This is sending all team short details promise to AllTeamList Compon */}
     
    </>
  );
}

export default App;
