import React, { useEffect, useState } from 'react';
import { getAllCustomers, addCustomer, updateCustomer, deleteCustomer } from '../services/customerService';
import type { Customer } from '../types';
import { Plus, Edit, Trash2 } from 'lucide-react';
import AddCustomerModal from '../components/AddCustomerModal';
import CustomerDetailsModal from '../components/CustomerDetailsModal';
import { useAuth } from '../context/AuthContext';

const Customers = () => {
  const { user } = useAuth();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [viewCustomer, setViewCustomer] = useState<Customer | null>(null);

  const isAdmin = user?.role === 'ROLE_ADMIN';

  useEffect(() => { loadCustomers(); }, []);

  const loadCustomers = async () => {
    try { setCustomers(await getAllCustomers()); } catch (e) { console.error(e); }
  };

  const handleSave = async (data: Customer) => {
    if (editingCustomer && editingCustomer.id) {
      await updateCustomer(editingCustomer.id, data);
    } else {
      await addCustomer(data);
    }
    await loadCustomers();
    setIsModalOpen(false);
    setEditingCustomer(null);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      await deleteCustomer(id);
      await loadCustomers();
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Customers</h1>
        <button onClick={() => { setEditingCustomer(null); setIsModalOpen(true); }} className="bg-green-600 text-white px-4 py-2 rounded flex gap-2 hover:bg-green-700">
          <Plus size={20} /> Add Customer
        </button>
      </div>

      <AddCustomerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} initialData={editingCustomer} />
      <CustomerDetailsModal isOpen={!!viewCustomer} onClose={() => setViewCustomer(null)} customer={viewCustomer} />

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="p-4 text-gray-600">Name</th>
              <th className="p-4 text-gray-600">Company</th>
              <th className="p-4 text-gray-600">Email</th>
              <th className="p-4 text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="p-4 font-medium">{c.name}</td>
                <td className="p-4 text-gray-600">{c.company}</td>
                <td className="p-4 text-gray-600">{c.email}</td>
                <td className="p-4 flex gap-3">
                  <button onClick={() => setViewCustomer(c)} className="text-blue-600 hover:underline">View</button>
                  <button onClick={() => { setEditingCustomer(c); setIsModalOpen(true); }} className="text-green-600"><Edit size={18} /></button>
                  {isAdmin && (
                    <button onClick={() => handleDelete(c.id!)} className="text-red-500"><Trash2 size={18} /></button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default Customers;