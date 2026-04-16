import React from 'react'

function CreateTask() {
  return (
    <>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">New Todo</legend>

        <label className="label">Title</label>
        <input type="text" className="input" placeholder="Enter Title" />

        <label className="label">Description</label>
        <input type="text" className="input" placeholder="Enter description" />

        <label className="label">Pick Date</label>

        <input type="time" className="input" />

        <button className='btn btn-neutral mt-3'>Create Task</button>


       
      </fieldset>
    </>
  );
}

export default CreateTask