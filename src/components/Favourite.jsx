import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFavourite } from "../redux/feature/FavoriteSlice";

const Favourite = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.favourite);
  
  console.log(items);
  

if (items.length === 0) {
  return <h1 className="text-center text-4xl font-bold">No favourites yet.</h1>;
}

  return (
    <div className="flex flex-col gap-3 w-full px-5">
      {items.map((items, index) => (
        <div
          key={index}
          className="flex items-center justify-between p-3 rounded-lg border w-full bg-pink-300 px-5"
        >
          <h1 className="w-full">{items}</h1>

          <div className="flex gap-3 text-white">
            <button
              onClick={() => dispatch(removeFavourite(items))} 
              className="px-3 py-2 bg-red-700 rounded-lg"
            >
              REMOVE
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Favourite;