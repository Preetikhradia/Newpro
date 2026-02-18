import React, { useEffect, useState } from 'react';
import { getAllSales, addSale } from '../services/salesService';
import type { Sale } from '../types';
import { Plus, DollarSign } from 'lucide-react';
import AddSaleModal from '../components/AddSaleModal';

const Sales = () => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = async () => {
    try {
      const data = await getAllSales();
      // Safety Check: Ensure data is an array before setting it
      if (Array.isArray(data)) {
        setSales(data);
      } else {
        setSales([]);
      }
    } catch (error) {
      console.error("Error loading sales", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (sale: Sale) => {
    await addSale(sale);
    await loadSales();
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Sales Pipeline</h1>
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={20} /> Add Sale
        </button>
      </div>

      <AddSaleModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSave} 
      />

      {loading ? (
        <p className="text-gray-500">Loading sales...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sales.length === 0 ? (
            <p className="text-gray-500 col-span-3 text-center py-8">No active sales found.</p>
          ) : (
            sales.map((sale, index) => (
              <div key={sale.id || index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-gray-800">{sale.customerName || 'Unknown Customer'}</h3>
                    <p className="text-gray-500 text-sm">{sale.date || 'No Date'}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    sale.status === 'Closed-Won' ? 'bg-green-100 text-green-700' : 
                    sale.status === 'Closed-Lost' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {sale.status || 'Draft'}
                  </span>
                </div>
                
                <div className="mt-4 flex items-center text-2xl font-bold text-gray-800">
                  <DollarSign size={20} className="text-gray-400 mr-1" />
                  {/* ✅ THE FIX: Handle null amounts gracefully */}
                  {(sale.amount || 0).toLocaleString()} 
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Sales;