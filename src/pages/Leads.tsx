import React, { useEffect, useState } from 'react';
import { getAllLeads, addLead, updateLead, deleteLead } from '../services/leadService';
import type { Lead } from '../types';
import { Plus, Edit, Trash2, ShieldAlert } from 'lucide-react';
import AddLeadModal from '../components/AddLeadModal';
import LeadDetailsModal from '../components/LeadDetailsModal';
import { useAuth } from '../context/AuthContext';

const Leads = () => {
  const { user } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [viewLead, setViewLead] = useState<Lead | null>(null);

  // 🔍 DEBUG: Log the exact user object to Console
  console.log("Current User:", user); 
  console.log("User Role:", user?.role);

  // ✅ CHECK BOTH FORMATS (Just in case backend sends "ADMIN" instead of "ROLE_ADMIN")
  const isAdmin = user?.role === 'ROLE_ADMIN' || user?.role === 'ADMIN';

  useEffect(() => { loadLeads(); }, []);

  const loadLeads = async () => {
    try { setLeads(await getAllLeads()); } 
    catch (e) { console.error(e); } 
    finally { setLoading(false); }
  };

  const handleSave = async (leadData: Lead) => {
    if (editingLead && editingLead.id) {
      await updateLead(editingLead.id, leadData);
    } else {
      await addLead(leadData);
    }
    await loadLeads();
    setIsModalOpen(false);
    setEditingLead(null);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      await deleteLead(id);
      await loadLeads();
    }
  };

  return (
    <div className="p-6">
      {/* 🔴 DEBUG BAR: Remove this later */}
      <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-6 rounded shadow-sm flex items-center gap-3">
        <ShieldAlert size={24} />
        <div>
          <p className="font-bold">Debug Info:</p>
          <p>Logged in as: <strong>{user?.email}</strong></p>
          <p>Detected Role: <strong>{user?.role}</strong> (Is Admin? {isAdmin ? 'YES' : 'NO'})</p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Leads Management</h1>
        <button onClick={() => { setEditingLead(null); setIsModalOpen(true); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex gap-2 hover:bg-blue-700">
          <Plus size={20} /> Add New Lead
        </button>
      </div>

      <AddLeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} initialData={editingLead} />
      <LeadDetailsModal isOpen={!!viewLead} onClose={() => setViewLead(null)} lead={viewLead} />

      {loading ? <p>Loading...</p> : (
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
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="p-4 font-medium">{lead.name}</td>
                  <td className="p-4 text-gray-600">{lead.company}</td>
                  <td className="p-4 text-gray-600">{lead.email}</td>
                  <td className="p-4 flex gap-3">
                    <button onClick={() => setViewLead(lead)} className="text-blue-600 hover:underline">View</button>
                    
                    {/* ✅ SHOW BUTTONS IF ADMIN */}
                    {isAdmin && (
                      <>
                        <button onClick={() => { setEditingLead(lead); setIsModalOpen(true); }} className="text-green-600"><Edit size={18} /></button>
                        <button onClick={() => handleDelete(lead.id!)} className="text-red-500"><Trash2 size={18} /></button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
export default Leads;