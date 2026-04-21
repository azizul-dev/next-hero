import AddTask from '@/components/AddTask';
import TasksCart from '@/components/TasksCart';
import { createATask } from '@/lib/actions';
import { getTasks } from '@/lib/tasks';
import { Button } from '@heroui/react';
import Link from 'next/link';
import React from 'react';

const TaskPage = async () => {
    const tasks = await getTasks();
    return (
        <div className=' grid grid-cols-3 gap-4 pt-8'>
           <h2>{tasks.length}</h2> 
           <AddTask createATask={createATask}/>
           <Link href="/task/new">
           <Button variant='secondary'>Add Task</Button>
           </Link>
           <div className=' grid grid-cols-3 gap-4 pt-8'>
            {
                tasks.map(task => <TasksCart key={task.id} task={task}/>)
            }
           </div>
        </div>
    );
};

export default TaskPage;