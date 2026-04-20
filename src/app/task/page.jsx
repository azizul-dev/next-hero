import AddTask from '@/components/AddTask';
import TasksCart from '@/components/TasksCart';
import { createATask } from '@/lib/actions';
import { getTasks } from '@/lib/tasks';
import React from 'react';

const TaskPage = async () => {
    const tasks = await getTasks();
    return (
        <div className=' grid grid-cols-3 gap-4 pt-8'>
           <h2>{tasks.length}</h2> 
           <AddTask createATask={createATask}/>
           <div>
            {
                tasks.map(task => <TasksCart key={task.id} task={task}/>)
            }
           </div>
        </div>
    );
};

export default TaskPage;