import React from 'react';
import type { Customer } from '../types';
import { X, User, Building, Mail, Phone, MapPin } from 'lucide-react';

interface CustomerDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer | null;
}

const CustomerDetailsModal = ({ isOpen, onClose, customer }: CustomerDetailsModalProps) => {
  if (!isOpen || !customer) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md relative overflow-hidden">
        <div className="bg-green-600 p-6 flex justify-between items-center text-white">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <User className="text-green-200" /> {customer.name}
          </h2>
          <button onClick={onClose}><X size={24} /></button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center gap-3">
            <Building className="text-gray-400" />
            <div><p className="text-xs text-gray-500">Company</p><p className="font-semibold">{customer.company}</p></div>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="text-gray-400" />
            <div><p className="text-xs text-gray-500">Email</p><p>{customer.email}</p></div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-gray-400" />
            <div><p className="text-xs text-gray-500">Phone</p><p>{customer.phone}</p></div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="text-gray-400" />
            <div><p className="text-xs text-gray-500">Address</p><p>{customer.address || 'N/A'}</p></div>
          </div>
        </div>

        <div className="bg-gray-50 p-4 text-right">
          <button onClick={onClose} className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300">Close</button>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetailsModal;