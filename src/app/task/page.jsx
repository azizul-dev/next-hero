import TasksCart from '@/components/TasksCart';
import { getTasks } from '@/lib/tasks';
import React from 'react';

const TaskPage = async () => {
    const tasks = await getTasks();
    return (
        <div>
           <h2>{tasks.length}</h2> 
           <div>
            {
                tasks.map(task => <TasksCart key={task.id} task={task}/>)
            }
           </div>
        </div>
    );
};

export default TaskPage;