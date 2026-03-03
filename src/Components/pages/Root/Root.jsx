import { Outlet } from "react-router";


const Root = () => {
  return (
    <div>
      <div className="bg-[#efefef]">
        <div >
          <Outlet></Outlet>
        </div>
      </div>

    
    </div>
  );
};

export default Root;
