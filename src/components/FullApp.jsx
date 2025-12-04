import React from "react";
import { useRef, useState, useEffect } from "react";
import TodoItems from "./TodoItems";

const FullApp = () => {
  const taskRef = useRef();

  const [taskList, setTaskList] = useState(
    localStorage.getItem("todoslist")
      ? JSON.parse(localStorage.getItem("todoslist"))
      : []
  );

  const addTask = (e) => {
    e.preventDefault();
    const task = taskRef.current.value.trim();
    if (task === "") return;

    const newTodo = {
      id: Date.now(),
      text: task,
      isCompleted: false,
    };

    setTaskList((prevTasks) => [...prevTasks, newTodo]);
    taskRef.current.value = "";
  };

  const deleteTodo = (id) => {
    setTaskList((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTaskList((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  useEffect(() => {
    localStorage.setItem("todoslist", JSON.stringify(taskList));
  }, [taskList]);

  return (
    <section
      className="flex flex-col justify-start mx-auto mt-10 bg-gradient-to-br
       from-purple-500 via-blue-500 to-indigo-600 p-6 rounded-2xl shadow-xl
       w-[90%] sm:w-[60%] lg:w-[35%] h-[80vh]"
    >
      {/* Title */}
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-extrabold text-white drop-shadow-lg">
          TO-DO LIST
        </h1>
      </div>

      {/* Input Box */}
      <form
        className="flex justify-center gap-2 mb-5"
        onSubmit={addTask}
      >
        <input
          ref={taskRef}
          className="p-2 px-4 w-full rounded-full bg-white/30 backdrop-blur-md border border-white/40 
          placeholder-white text-white focus:outline-none focus:border-white"
          type="text"
          placeholder="Enter a task..."
        />
        <button
          type="submit"
          className="bg-white text-purple-600 px-4 py-2 rounded-full font-semibold 
          hover:bg-purple-200 transition shadow"
        >
          Add +
        </button>
      </form>

      {/* Task List */}
      <div className="overflow-y-auto pr-1 h-full">
        {taskList.length === 0 ? (
          <p className="text-white/80 text-center mt-10">
            No tasks yet. Add one!
          </p>
        ) : (
          taskList.map((item) => (
            <TodoItems
              key={item.id}
              text={item.text}
              id={item.id}
              isCompleted={item.isCompleted}
              deleteTodo={deleteTodo}
              toggleTodo={toggleTodo}
            />
          ))
        )}
      </div>
    </section>
  );
};

export default FullApp;
