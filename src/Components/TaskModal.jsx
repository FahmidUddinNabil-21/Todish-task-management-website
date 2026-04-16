import React from 'react'
import CreateTask from './CreateTask';

function TaskModal() {
  return (
    <div>
      {/* You can open the modal using document.getElementById('ID').showModal() method */}

      <dialog id="my_modal_3" className="modal  ">
        <div className="modal-box bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>
          <CreateTask />
        </div>
      </dialog>
    </div>
  );
}

export default TaskModal