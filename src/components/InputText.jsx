import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setResults } from "../redux/feature/ListSlice";

const InputText = () => {

const [listData, setListData] = useState('')

const dispatch = useDispatch()

const handdleSubmit = (e)=>{
    e.preventDefault();
    dispatch(setResults(listData))
    setListData('')
}
  return (
    <div >
      <form onSubmit={(e)=>handdleSubmit(e)} action="" className="flex gap-3">
        <input required value={listData} onChange={(e)=> setListData(e.target.value)} type="text" placeholder="Write Here" className="border w-full rounded-lg px-3 py-3 bg-gray-200"/>
        <button className="text-white rounded-lg px-12 py-3 bg-green-500 active:scale-95">Add</button>
      </form>
    </div>
  );
};

export default InputText;
