import React, { useState, useEffect } from 'react';
import { CompanyService } from '../services/api';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const Companies = () => {
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [currentCompany, setCurrentCompany] = useState(null);
    const [formData, setFormData] = useState({
        company_name: '',
        address: '',
        supervisor_name: '',
        supervisor_phone: ''
    });

    useEffect(() => {
        fetchCompanies();
    }, []);

    const fetchCompanies = async () => {
        try {
            const res = await CompanyService.getAll();
            setCompanies(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching companies:', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (currentCompany) {
                await CompanyService.update(currentCompany.id, formData);
            } else {
                await CompanyService.create(formData);
            }
            setShowModal(false);
            setFormData({ company_name: '', address: '', supervisor_name: '', supervisor_phone: '' });
            setCurrentCompany(null);
            fetchCompanies();
        } catch (error) {
            alert(error.response?.data?.error || 'Operation failed');
        }
    };

    const handleEdit = (company) => {
        setCurrentCompany(company);
        setFormData({
            company_name: company.company_name,
            address: company.address,
            supervisor_name: company.supervisor_name,
            supervisor_phone: company.supervisor_phone
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this company?')) {
            try {
                await CompanyService.delete(id);
                fetchCompanies();
            } catch (error) {
                alert('Delete failed');
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Companies Management</h2>
                <button
                    onClick={() => { setCurrentCompany(null); setFormData({ company_name: '', address: '', supervisor_name: '', supervisor_phone: '' }); setShowModal(true); }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
                >
                    <Plus size={20} /> Add Company
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                            <th className="px-6 py-4">Company Name</th>
                            <th className="px-6 py-4">Address</th>
                            <th className="px-6 py-4">Supervisor</th>
                            <th className="px-6 py-4">Phone</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {loading ? (
                            <tr><td colSpan="5" className="text-center py-8 text-gray-500">Loading...</td></tr>
                        ) : companies.length === 0 ? (
                            <tr><td colSpan="5" className="text-center py-8 text-gray-500">No companies found</td></tr>
                        ) : companies.map((c) => (
                            <tr key={c.id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 font-medium text-gray-700">{c.company_name}</td>
                                <td className="px-6 py-4 text-gray-600">{c.address}</td>
                                <td className="px-6 py-4 text-gray-600">{c.supervisor_name}</td>
                                <td className="px-6 py-4 text-gray-600">{c.supervisor_phone}</td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-center gap-3">
                                        <button onClick={() => handleEdit(c)} className="text-blue-600 hover:text-blue-800"><Edit2 size={18} /></button>
                                        <button onClick={() => handleDelete(c.id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl w-full max-w-md p-6 shadow-xl">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">{currentCompany ? 'Edit Company' : 'Add New Company'}</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                                <input required name="company_name" value={formData.company_name} onChange={handleInputChange} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                <input required name="address" value={formData.address} onChange={handleInputChange} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Supervisor Name</label>
                                <input required name="supervisor_name" value={formData.supervisor_name} onChange={handleInputChange} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Supervisor Phone</label>
                                <input required name="supervisor_phone" value={formData.supervisor_phone} onChange={handleInputChange} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition mt-4">
                                {currentCompany ? 'Update' : 'Save'} Company
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Companies;
