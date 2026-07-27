import React from "react";
import { useSelector } from "react-redux";
import ListCard from "./ListCard";

const Listgride = () => {


  const { results } = useSelector((store) => store.list);

  JSON.parse(localStorage.getItem('favorites')) || []


  return (
    <div className="flex justify-between w-full flex-wrap gap-6 overflow-auto p-4">
      {results == [] ? "": (results.map((item,idx)=>{
        return <ListCard key={idx} item={item} index={idx}/>
      })) }
    </div>
  );
}; 

export default Listgride;
