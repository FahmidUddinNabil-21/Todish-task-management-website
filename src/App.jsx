import Login from './Components/Login';
import Navbar from './Components/Navbar';
import CreateTask from './Components/CreateTask';
import Search from './Components/Search';
import TaskModal from './Components/TaskModal';
import { DayPicker } from 'react-day-picker';
import Accordian from './Components/Accordian'
import Card from './Components/Card';
import TaskList from './Components/TaskList';
import Checkbox from './Components/Checkbox';
import Draggable from './Components/Draggable';
import { useDraggable } from '@dnd-kit/react';
import { CiCirclePlus } from 'react-icons/ci';
import { FaPlus } from 'react-icons/fa';

function App() {
  

  
  return (
    <>
        <Navbar />
      <div className="container">

        <div className="container flex items-center justify-center mx-auto py-5 flex-col lg:px-20 px-5">
          {/* //top cards */}
          <div className="container grid grid-cols-1 lg:grid-cols-2 lg:w-200   gap-10">
            <Card color="bg-blue-400" text="Today" count="6" />
            <Card color="bg-green-400" text="Scheduled" count="4" />
            <Card color="bg-pink-400" text="All" count="4" />
            <Card color="bg-red-400" text="Overdue" count="6" />
          </div>
          <div className="divider"></div>

          <div className="container w-200">
            <ul className="list bg-base-100 rounded-box shadow-md px-10 my-5 py-5">
              <div className="pb-2 flex justify-between items-center ">
                <h1 className="text-xs opacity-60 tracking-wide">
                  Todays Tasks
                </h1>
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    document.getElementById('my_modal_3').showModal()
                  }
                >
                  New task
                  <FaPlus size={12} />
                </button>
              </div>
              <TaskList />
              <TaskList />
              <TaskList />
              <TaskList />
            </ul>
          </div>
        </div>
        

        <TaskModal />
        
      </div>
    </>
  );
}

export default App