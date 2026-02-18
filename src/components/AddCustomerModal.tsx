import React, { useEffect, useState } from 'react';
import type { Customer } from '../types';
import { X } from 'lucide-react';

interface AddCustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (customer: Customer) => Promise<void>;
  initialData?: Customer | null; // ✅ Edit Support
}

const AddCustomerModal = ({ isOpen, onClose, onSave, initialData }: AddCustomerModalProps) => {
  const [formData, setFormData] = useState<Customer>({
    name: '', email: '', phone: '', company: '', address: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({ name: '', email: '', phone: '', company: '', address: '' });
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
        <h2 className="text-2xl font-bold mb-6 text-gray-800">{initialData ? 'Edit Customer' : 'Add New Customer'}</h2>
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
          <button disabled={loading} className="w-full bg-green-600 text-white p-3 rounded-lg font-bold hover:bg-green-700">
            {loading ? 'Saving...' : (initialData ? 'Update Customer' : 'Save Customer')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCustomerModal;