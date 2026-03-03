import { createBrowserRouter } from "react-router";
import Root from '../Components/pages/Root/Root.jsx'
import Home from '../Components/pages/Home/Home.jsx'
import FullTeamDetails from "../Components/FULL-TEAM-DETAILS/FullTeamDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    // errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/team-details/:teamName",
        Component: FullTeamDetails,
        loader: () => fetch("/all-players.json"),
        errorElement: <div>দুঃখিত! লোড করতে সমস্যা হয়েছে।</div>,
      },
    ],
  },
]);
