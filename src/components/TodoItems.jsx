import React from "react";
import tickImage from "../assets/tick.png";
import deleteImage from "../assets/delete.png";
import uncheckImage from "../assets/uncheck.png";
const TodoItems = ({ text, id, deleteTodo, isCompleted, toggleTodo }) => {
  return (
    <div className="flex items-center justify-between">
      <div
        onClick={() => toggleTodo(id)}
        className="flex gap-2  rounded-full p-2 "
      >
        <img
          src={isCompleted ? tickImage : uncheckImage}
          alt="tick img"
          className=" w-5 rounded-full cursor-pointer"
        />
        <p className={`font-semibold ${isCompleted ? "line-through" : ""}`}>
          {text}
        </p>
      </div>

      <img
        onClick={() => deleteTodo(id)}
        src={deleteImage}
        alt="delete img"
        className=" w-6 cursor-pointer ml-10"
      />
    </div>
  );
};

export default TodoItems;
