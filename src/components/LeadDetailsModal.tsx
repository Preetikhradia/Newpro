import React from 'react';
import type { Lead } from '../types';
import { X, User, Building, Mail, Phone, MapPin, FileText } from 'lucide-react';

interface LeadDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
}

const LeadDetailsModal = ({ isOpen, onClose, lead }: LeadDetailsModalProps) => {
  if (!isOpen || !lead) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg relative overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 p-6 flex justify-between items-center text-white">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <User className="text-blue-200" /> {lead.name}
          </h2>
          <button onClick={onClose} className="hover:bg-blue-700 p-1 rounded transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-1">
                <Building size={16} /> Company
              </label>
              <p className="text-gray-900 font-semibold">{lead.company}</p>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-1">
                <Mail size={16} /> Email
              </label>
              <p className="text-gray-900">{lead.email}</p>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-1">
                <Phone size={16} /> Phone
              </label>
              <p className="text-gray-900">{lead.phone}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 mb-1">Status</label>
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-bold">
                {lead.status || 'New'}
              </span>
            </div>
          </div>

          {/* Full Width Sections */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-1">
              <MapPin size={16} /> Address
            </label>
            <p className="text-gray-900 bg-gray-50 p-3 rounded-lg border border-gray-100">
              {lead.address || 'No address provided'}
            </p>
          </div>

          <div>
             <label className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-1">
              <FileText size={16} /> Notes
            </label>
            <p className="text-gray-700 bg-yellow-50 p-3 rounded-lg border border-yellow-100 italic">
              {lead.notes || 'No notes available.'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 flex justify-end">
          <button onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 font-medium">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeadDetailsModal;