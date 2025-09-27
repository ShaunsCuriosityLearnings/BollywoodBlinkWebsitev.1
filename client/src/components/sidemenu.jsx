import { useSearchParams } from "react-router-dom";
import Search from "./search";

const Sidemenu = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // update sort query param
  const handleFilterChange = (e) => {
    const value = e.target.value;
    const params = Object.fromEntries(searchParams.entries());

    if (params.sort !== value) {
      params.sort = value;
      // if you want to reset pagination when changing filters:
      delete params.page;
      setSearchParams(params);
    }
  };

  // update category query param (pass "all" to clear it)
  const handleCategoryChange = (category) => {
    const params = Object.fromEntries(searchParams.entries());

    if (category === "all" || category === "general" || !category) {
      delete params.cat;
    } else {
      params.cat = category;
    }

    // reset pagination when changing filters:
    delete params.page;
    setSearchParams(params);
  };

  const currentSort = searchParams.get("sort") || "";
  const currentCat = searchParams.get("cat") || "";

  return (
    <div className="top-0 h-max sticky">
      <h1 className="mt-7 text-xl font-medium">Search</h1>
      <Search />

      <h1 className="mt-7 mb-7 text-xl font-medium">Filter</h1>
      <div className="flex flex-col gap-2 text-sm">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="sort"
            onChange={handleFilterChange}
            value="newest"
            checked={currentSort === "newest"}
            className="appearance-none w-4 h-4 border-[1.5px] border-red-500 cursor-pointer rounded-sm checked:bg-red-700"
          />
          Newest
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="sort"
            onChange={handleFilterChange}
            value="popular"
            checked={currentSort === "popular"}
            className="appearance-none w-4 h-4 border-[1.5px] border-red-500 cursor-pointer rounded-sm checked:bg-red-700"
          />
          Most Popular
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="sort"
            onChange={handleFilterChange}
            value="trending"
            checked={currentSort === "trending"}
            className="appearance-none w-4 h-4 border-[1.5px] border-red-500 cursor-pointer rounded-sm checked:bg-red-700"
          />
          Trending
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="sort"
            onChange={handleFilterChange}
            value="oldest"
            checked={currentSort === "oldest"}
            className="appearance-none w-4 h-4 border-[1.5px] border-red-500 cursor-pointer rounded-sm checked:bg-red-700"
          />
          Oldest
        </label>
      </div>

      <h1 className="mt-7 text-xl font-medium">Categories</h1>
      <div className="flex flex-col gap-3 text-sm">
        <span
          className={`underline cursor-pointer ${!currentCat ? "font-bold" : ""}`}
          onClick={() => handleCategoryChange("all")}
        >
          All
        </span>
        <span
          className={`underline cursor-pointer ${currentCat === "tv" ? "font-bold" : ""}`}
          onClick={() => handleCategoryChange("tv")}
        >
          TV Shows
        </span>
        <span
          className={`underline cursor-pointer ${currentCat === "bollywood" ? "font-bold" : ""}`}
          onClick={() => handleCategoryChange("bollywood")}
        >
          Bollywood
        </span>
        <span
          className={`underline cursor-pointer ${currentCat === "movies" ? "font-bold" : ""}`}
          onClick={() => handleCategoryChange("movies")}
        >
          Movies
        </span>
        <span
          className={`underline cursor-pointer ${currentCat === "releases" ? "font-bold" : ""}`}
          onClick={() => handleCategoryChange("releases")}
        >
          Releases
        </span>
        <span
          className={`underline cursor-pointer ${currentCat === "politics" ? "font-bold" : ""}`}
          onClick={() => handleCategoryChange("politics")}
        >
          Politics
        </span>
        <span
          className={`underline cursor-pointer ${currentCat === "reviews" ? "font-bold" : ""}`}
          onClick={() => handleCategoryChange("reviews")}
        >
          Reviews
        </span>
        <span
          className={`underline cursor-pointer ${currentCat === "lifestyle" ? "font-bold" : ""}`}
          onClick={() => handleCategoryChange("lifestyle")}
        >
          Lifestyle
        </span>
      </div>
    </div>
  );
};

export default Sidemenu;
