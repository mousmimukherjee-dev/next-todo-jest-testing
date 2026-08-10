import React from 'react'
import { todos} from "@/data/todosData"
import { Trash } from 'lucide-react'
import { todosProps } from '@/types/types'


interface TodoProps{

  task:todosProps[],
  setTask: React.Dispatch<React.SetStateAction<todosProps[]>>
}

export const ToDos = ({task , setTask}:TodoProps) => {

  const handelDel=(id:string)=>{
   
    setTask(task.filter((item) =>  item.id !== id))

  }
  return (
    <div className='flex justify-center mt-10'>

      <ul>
       {task.map((todo)=>{

        return <li key={todo.id} className='flex justify-between border border-amber-600 text-black  px-3 py-2 rounded-sm m-2 w-84 '>{todo.task} <button aria-label="Delete task" className='text-amber-600 cursor-pointer' onClick={()=>handelDel(todo.id)}><Trash /></button></li>
      })}

      </ul>
      
      </div>
  )
}
