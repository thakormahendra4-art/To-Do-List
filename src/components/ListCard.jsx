import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { removeTodoFromeList, updateResult } from "../redux/feature/listSlice";
import { addFavourite } from "../redux/feature/favoriteSlice";

const ListCard = ({ item, index }) => {
  const dispatch = useDispatch();

  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const removeTodo = (index) => {
    dispatch(removeTodoFromeList(index)); 
  };

  const startEdit = (index, currentValue) => {
    setEditingIndex(index);      
    setEditText(currentValue);
  };

  const saveEdit = (index) => {
    dispatch(updateResult({ index, value: editText }));
    setEditingIndex(null);
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg border w-full bg-pink-300 ">
      <h1 className="w-full">{item}</h1>

      <div className="flex gap-3 text-white">
        <button 
        onClick={()=> dispatch(addFavourite(item))}
        className="px-3 py-2 bg-red-700 rounded-lg active:scale-95">
          FAVOURITE
        </button>
        {editingIndex === index ? (
          <>
            <input
              className="w-90 bg-white text-black rounded-lg pl-3 outline-none"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
            />
            <button
              onClick={() => saveEdit(index)}
              className="px-3 py-2 bg-red-500 rounded-lg"
            >
              Save
            </button>
          </>
        ) : (
          <button
            onClick={() => startEdit(index, item)} 
            className="px-3 py-2 bg-red-500 rounded-lg"
          >
            Edit
          </button>
        )}

        
        <button
          onClick={() => removeTodo(index)} 
          className="px-3 py-2 bg-red-700 rounded-lg"
        >
          DELETE
        </button>
      </div>
    </div>
  );
};

export default ListCard;