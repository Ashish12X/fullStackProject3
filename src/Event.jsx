import { useState } from "react";

export default function Event() {
  const [value, setValue] = useState("");
  const [list, setList] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if(!value.trim()) return;
    setList([...list, value]);
    setValue("");
  };
  const handleDelete = (idx) => {
    setList(list.filter((_, index) => index !== idx));
  }
  return (
    <div className="w-full h-screen flex flex-col justify-center items-center">
      <h1 className="text-2xl font-bold mb-4">To Do APP</h1>
      <form className="flex flex-col items-center mb-5" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a task"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="border border-gray-300 rounded-md px-4 py-2 mb-4 w-100 bg-white"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Add Task
        </button>
      </form>
      <ul>
        {list.map((task, index) => (
          <li
            key={index}
            className="border border-gray-300 rounded-md px-4 py-2 mb-2 w-164 bg-white"
          >
            {task}
            <span
              className="ml-2 text-red-500 cursor-pointer absolute right-120"
              onClick={() => handleDelete(index)}
            >
              Delete
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
