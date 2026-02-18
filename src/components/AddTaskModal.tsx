import React, { useState } from 'react';
import type { Task } from '../types';
import { X } from 'lucide-react';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => Promise<void>;
}

const AddTaskModal = ({ isOpen, onClose, onSave }: AddTaskModalProps) => {
  const [formData, setFormData] = useState<Task>({
    title: '',
    description: '',
    dueDate: '',
    priority: 'Medium',
    status: 'Open',
    assignedTo: 'Me'
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSave(formData);
    setLoading(false);
    onClose();
    // Reset form
    setFormData({ title: '', description: '', dueDate: '', priority: 'Medium', status: 'Open', assignedTo: 'Me' });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md relative">
        <button onClick={onClose} className="absolute top-4 right-4"><X /></button>
        <h2 className="text-xl font-bold mb-4">Add New Task</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            placeholder="Task Title" 
            className="w-full p-2 border rounded" 
            value={formData.title} 
            onChange={e => setFormData({...formData, title: e.target.value})} 
            required 
          />
          <textarea 
            placeholder="Description" 
            className="w-full p-2 border rounded" 
            value={formData.description} 
            onChange={e => setFormData({...formData, description: e.target.value})} 
          />
          <input 
            type="date" 
            className="w-full p-2 border rounded" 
            value={formData.dueDate} 
            onChange={e => setFormData({...formData, dueDate: e.target.value})} 
            required 
          />
          <div className="grid grid-cols-2 gap-4">
            <select 
              className="w-full p-2 border rounded" 
              value={formData.priority} 
              onChange={e => setFormData({...formData, priority: e.target.value as any})}
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
            <select 
              className="w-full p-2 border rounded" 
              value={formData.status} 
              onChange={e => setFormData({...formData, status: e.target.value as any})}
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <button disabled={loading} className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
            {loading ? 'Saving...' : 'Save Task'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;