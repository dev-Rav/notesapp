import React, { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);
  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);

    setTitle("");
    setDetails("");
  };
  const deleteNote =(idx) =>{
    const copyTask = [...task];
    copyTask.splice(idx,1);
    setTask(copyTask);

  }

  return (
    <div className="min-h-screen lg:flex bg-black text-white overflow-y-auto">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-4 lg:w-1/2 flex-col items-start p-10 "
      >
        <h1 className="text-4xl font-bold">Add Your Task</h1>
        {/* first task */}
        <input
          type="text"
          placeholder="Enter task Heading"
          className="px-5 w-full py-2 border-2 rounded outline-none"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        {/* secound task details */}
        <textarea
          placeholder="Enter details"
          name=""
          id=""
          className="px-5 min-h-[50vh] w-full py-2 border-2 rounded outline-none resize-y"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>
        <button className="bg-white active:bg-black w-full outline-none text-black py-2 rounded">
          Add Task
        </button>
      </form>
      <div className=" lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Your Notes</h1>
        <div className="flex flex-wrap items-start justify-start h-[90%] gap-5 mt-8  overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="bg-cover flex justify-between py-9 px-4 flex-col items-start h-52 w-42 rounded-2xl bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]"
              >
                <div>
                  <h3 className="leading-tight text-lg text-gray-900 font-bold">
                    {elem.title}
                  </h3>
                  <p className="mt-2 leading-tight text-xs font-semibold text-gray-600">
                    {elem.details}
                  </p>
                </div>
                <button onClick = {()=>{
                  deleteNote(idx);
                }} className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white">DELETE</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
