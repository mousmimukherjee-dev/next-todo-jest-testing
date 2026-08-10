"use client";

import React, { useState } from "react";
import { todosProps } from "@/types/types";
import { v4 as uuidv4 } from 'uuid';
import { ToDos } from "../ToDos/ToDos";
uuidv4();

const Addtask = () => {
  const [value, setValue] = useState("");
  const [task, setTask] = useState<todosProps[]>([]);

  const handelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const handelAddTask=()=>{

    setTask([...task,{id: uuidv4() , task : value}    ])
    setValue("")
  }

  return (
    <div className="flex flex-col" >
    <div className="flex justify-center items-center mt-9">
      <form>
        <input
          type="text"
          placeholder="Add your task here..."
          value={value}
          onChange={handelChange}
          data-testid="task"
          className="border border-amber-600 text-black  px-3 py-2 rounded-sm m-2"
        />
      </form>
      <button
        aria-label="add"
        className="bg-amber-600 px-5 py-2 rounded-sm m-2 cursor-pointer"
        onClick={handelAddTask}
      >
        Add
      </button>
      
    </div>
     <ToDos task={task} setTask={setTask}/>
    </div>
    
  );
};

export default Addtask;
