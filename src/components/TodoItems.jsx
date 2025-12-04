import React from "react";
import tickImage from "../assets/tick.png";
import deleteImage from "../assets/delete.png";
import uncheckImage from "../assets/uncheck.png";

const TodoItems = ({ text, id, deleteTodo, isCompleted, toggleTodo }) => {
  return (
    <div className="flex items-center justify-between bg-white/20 backdrop-blur-md px-4 py-3 rounded-xl shadow-sm mb-3 transition hover:scale-[1.02] hover:bg-white/30">
      
      <div
        onClick={() => toggleTodo(id)}
        className="flex items-center gap-3 cursor-pointer"
      >
        <img
          src={isCompleted ? tickImage : uncheckImage}
          alt="tick img"
          className="w-6 h-6 flex-shrink-0"
        />
        <p
          className={`font-semibold text-white text-sm sm:text-base ${
            isCompleted ? "line-through opacity-60" : ""
          }`}
        >
          {text}
        </p>
      </div>

      <img
        onClick={() => deleteTodo(id)}
        src={deleteImage}
        alt="delete icon"
        className="w-6 h-6 cursor-pointer hover:scale-110 transition"
      />
    </div>
  );
};

export default TodoItems;
