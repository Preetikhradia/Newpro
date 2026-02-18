import React, { useState } from 'react';
import type { Sale } from '../types'; // ✅ Import Sale, not Customer
 // ✅ Import Sale, not Customer
import { X } from 'lucide-react';

interface AddSaleModalProps {
  isOpen: boolean;
  onClose: () => void;
  // ✅ FIX: Expect a Sale, not a Customer
  onSave: (sale: Sale) => Promise<void>; 
}

const AddSaleModal = ({ isOpen, onClose, onSave }: AddSaleModalProps) => {
  const [formData, setFormData] = useState<Sale>({
    customerName: '',
    amount: 0,
    status: 'Proposal',
    date: new Date().toISOString().split('T')[0]
  });
  const [loading, setLoading] = useState(false);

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
      <div className="bg-white p-6 rounded-xl w-full max-w-md relative">
        <button onClick={onClose} className="absolute top-4 right-4"><X /></button>
        <h2 className="text-xl font-bold mb-4">Add New Sale</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            placeholder="Customer Name" 
            className="w-full p-2 border rounded" 
            value={formData.customerName} 
            onChange={e => setFormData({...formData, customerName: e.target.value})} 
            required 
          />
          <input 
            type="number" 
            placeholder="Amount" 
            className="w-full p-2 border rounded" 
            value={formData.amount} 
            onChange={e => setFormData({...formData, amount: Number(e.target.value)})} 
            required 
          />
          <select 
            className="w-full p-2 border rounded" 
            value={formData.status} 
            onChange={e => setFormData({...formData, status: e.target.value as any})}
          >
            <option value="Proposal">Proposal</option>
            <option value="Negotiation">Negotiation</option>
            <option value="Closed-Won">Closed-Won</option>
            <option value="Closed-Lost">Closed-Lost</option>
          </select>
          <button disabled={loading} className="w-full bg-blue-600 text-white p-2 rounded">
            {loading ? 'Saving...' : 'Save Sale'}
          </button>
        </form>
      </div>
    </div>
  );
};

// ✅ EXPORT DEFAULT IS REQUIRED
export default AddSaleModal;