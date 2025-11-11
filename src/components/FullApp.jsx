import React from "react";
import { useRef, useState, useEffect } from "react";
import TodoItems from "./TodoItems";
const FullApp = () => {
  // initializing ref and states
  const taskRef = useRef();
  const [taskList, setTaskList] = useState(
    localStorage.getItem("todoslist")
      ? JSON.parse(localStorage.getItem("todoslist"))
      : []
  );

  const addTask = (e) => {
    e.preventDefault();
    const task = taskRef.current.value.trim();
    if (task === "") {
      return null;
    }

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
    setTaskList((prevTodos) => {
      return prevTodos.map((todos) => {
        if (todos.id === id) {
          return { ...todos, isCompleted: !todos.isCompleted };
        }
        return todos;
      });
    });
  };

  useEffect(() => {
    localStorage.setItem("todoslist", JSON.stringify(taskList));
  }, [taskList]);

  return (
    <section className="flex flex-col justify-self-center rounded-lg bg-linear-to-r from-blue-400 to-purple-500 p-6 mt-2 shadow-md w-[40%] h-[70vh]">
      {/* Title Section */}
      <div className="mb-4 items-center text-center ">
        <h1 className="text-xl font-bold text-purple-500">TO-DO LIST</h1>
      </div>
      {/* Input Section */}
      <div className="mt-2 ">
        <form className="flex justify-center" onSubmit={addTask}>
          <input
            ref={taskRef}
            id="taskinp"
            className="p-2 border-2 border-black rounded-full focus:outline-0 focus:border-purple-500"
            type="text"
            placeholder="Enter a Task"
          />
          <button
            type="submit"
            className="w-auto hover:bg-purple-400 cursor-pointer p-2 rounded-md"
          >
            Add+
          </button>
        </form>
      </div>
      {/*Task list section*/}
      {taskList.map((item, index) => {
        return (
          <TodoItems
            key={index}
            text={item.text}
            id={item.id}
            isCompleted={item.isCompleted}
            deleteTodo={deleteTodo}
            toggleTodo={toggleTodo}
          />
        );
      })}
    </section>
  );
};

export default FullApp;
