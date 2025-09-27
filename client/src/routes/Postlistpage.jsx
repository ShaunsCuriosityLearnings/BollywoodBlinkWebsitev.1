import { useState } from "react";
import Postlists from "../components/postlists";
import Sidemenu from "../components/sidemenu";
import { useSearchParams } from "react-router-dom";
import Ads from "../components/ads";

const Postlistpage = () => {
  const [open, setOpen] = useState(false); // <-- add this

  return (
    <div className="">
      <h1 className="mb-4 text-2xl">Bloges / Articles</h1>
      <Ads type="content2"/>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="bg-red-500 text-sm text-white px-4 py-2 rounded-xl mb-4 md:hidden"
      >
        {open ? "Close" : "Filter or Search"}
      </button>
      <div className="flex flex-col-reverse gap-8 md:flex-row">
        <div className="">
          <Postlists />
        </div>
        <div className={`${open ? "block" : "hidden"} md:block`}>
          <Ads type="infeed" />

          <Sidemenu />
        </div>
      </div>
    </div>
  );
};

export default Postlistpage;
