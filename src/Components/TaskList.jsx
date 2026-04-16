
import React from 'react'
import { HiOutlineDotsVertical } from 'react-icons/hi';
import { RxDragHandleDots2 } from 'react-icons/rx';

function TaskList() {

  
  return (
    <li className="list-row bg-base-300 rounded-xl my-1">
      <div>
        <input
          type="checkbox"
          className="checkbox checkbox-primary checkbox-xs"
        />
      </div>
      <div>
        <div>Task title</div>
        <div className="text-xs uppercase font-semibold opacity-60">
          Remaining Reason
        </div>
      </div>

      <button className="btn btn-square btn-ghost">
        <HiOutlineDotsVertical size={20} />
      </button>

      <button className="btn btn-square btn-ghost">
        <RxDragHandleDots2 size={25} />
      </button>
    </li>
  );
}

export default TaskList