import { Suspense } from "react";
import AllTeamList from "../../all-team-list-card-view-show/AllTeamList";

const allTeamPromise = fetch("./team-details.json").then((res) => res.json());


const Home = () => {
  return <div>
     <Suspense fallback={<h2>Loading/.....</h2>}>
        <AllTeamList
          allTeamPromise={allTeamPromise}
      
        ></AllTeamList>
      </Suspense>
  </div>;
};

export default Home;
