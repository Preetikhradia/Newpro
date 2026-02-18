import React, { useEffect, useState } from 'react';
import { Plus, CheckSquare, Calendar, Trash2 } from 'lucide-react';
import { getAllTasks, addTask, deleteTask } from '../services/taskService';
import type { Task } from '../types';
import AddTaskModal from '../components/AddTaskModal';

const Tasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getAllTasks();
      setTasks(data);
    } catch (error) {
      console.error("Failed to load tasks");
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (confirm('Delete this task?')) {
      await deleteTask(id);
      loadTasks();
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">My Tasks</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={20} /> Add Task
        </button>
      </div>

      <AddTaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={async (task) => { await addTask(task); loadTasks(); }} 
      />

      <div className="grid gap-4">
        {tasks.length === 0 ? <p className="text-gray-500">No tasks found.</p> : tasks.map((task) => (
          <div key={task.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
            <div className="flex items-start gap-4">
              <div className={`p-2 rounded-lg ${task.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                <CheckSquare size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{task.title}</h3>
                <p className="text-gray-500 text-sm">{task.description}</p>
                <div className="flex gap-4 mt-2 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Calendar size={12}/> {task.dueDate}</span>
                  <span className={`px-2 py-0.5 rounded-full ${
                    task.priority === 'High' ? 'bg-red-100 text-red-600' : 
                    task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              </div>
            </div>
            <button onClick={() => handleDelete(task.id)} className="text-red-400 hover:text-red-600 p-2">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;