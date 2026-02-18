import React, { useEffect, useState } from 'react';
import type { Lead } from '../types';
import { X } from 'lucide-react';

interface AddLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (lead: Lead) => Promise<void>;
  initialData?: Lead | null; // ✅ Edit Support
}

const AddLeadModal = ({ isOpen, onClose, onSave, initialData }: AddLeadModalProps) => {
  const [formData, setFormData] = useState<Lead>({
    name: '', email: '', phone: '', company: '', address: '', notes: '', status: 'New'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({ name: '', email: '', phone: '', company: '', address: '', notes: '', status: 'New' });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSave(formData);
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-lg relative">
        <button onClick={onClose} className="absolute top-4 right-4"><X /></button>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">{initialData ? 'Edit Lead' : 'Add New Lead'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input required placeholder="Name" className="p-3 border rounded-lg w-full" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            <input required placeholder="Company" className="p-3 border rounded-lg w-full" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input required placeholder="Email" className="p-3 border rounded-lg w-full" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            <input required placeholder="Phone" className="p-3 border rounded-lg w-full" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
          </div>
          <input placeholder="Address" className="p-3 border rounded-lg w-full" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
          <textarea placeholder="Notes" className="p-3 border rounded-lg w-full h-20" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
          <button disabled={loading} className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700">
            {loading ? 'Saving...' : (initialData ? 'Update Lead' : 'Save Lead')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddLeadModal;