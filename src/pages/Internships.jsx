import React, { useState, useEffect } from 'react';
import { InternshipService, StudentService, CompanyService } from '../services/api';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const Internships = () => {
    const [internships, setInternships] = useState([]);
    const [students, setStudents] = useState([]);
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [currentInternship, setCurrentInternship] = useState(null);
    const [formData, setFormData] = useState({
        student_id: '',
        company_id: '',
        start_date: '',
        end_date: '',
        status: 'Ongoing'
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [intRes, stuRes, compRes] = await Promise.all([
                InternshipService.getAll(),
                StudentService.getAll(),
                CompanyService.getAll()
            ]);
            setInternships(intRes.data);
            setStudents(stuRes.data);
            setCompanies(compRes.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (currentInternship) {
                await InternshipService.update(currentInternship.id, formData);
            } else {
                await InternshipService.create(formData);
            }
            setShowModal(false);
            setFormData({ student_id: '', company_id: '', start_date: '', end_date: '', status: 'Ongoing' });
            setCurrentInternship(null);
            fetchData();
        } catch (error) {
            alert(error.response?.data?.error || 'Assignment failed');
        }
    };

    const handleEdit = (internship) => {
        setCurrentInternship(internship);
        setFormData({
            student_id: internship.student_id,
            company_id: internship.company_id,
            start_date: internship.start_date.split('T')[0],
            end_date: internship.end_date.split('T')[0],
            status: internship.status
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this internship assignment?')) {
            try {
                await InternshipService.delete(id);
                fetchData();
            } catch (error) {
                alert('Delete failed');
            }
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Ongoing': return 'bg-green-500 hover:bg-green-600';
            case 'Completed': return 'bg-orange-500 hover:bg-orange-600';
            case 'Pending': return 'bg-blue-600 hover:bg-blue-700';
            default: return 'bg-gray-500';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Internships Management</h2>
                <button
                    onClick={() => { setCurrentInternship(null); setFormData({ student_id: '', company_id: '', start_date: '', end_date: '', status: 'Ongoing' }); setShowModal(true); }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
                >
                    <Plus size={20} /> Assign Internship
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                            <th className="px-6 py-4">Student</th>
                            <th className="px-6 py-4">Company</th>
                            <th className="px-6 py-4">Dates</th>
                            <th className="px-6 py-4 text-center">Status</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {loading ? (
                            <tr><td colSpan="5" className="text-center py-8 text-gray-500">Loading...</td></tr>
                        ) : internships.length === 0 ? (
                            <tr><td colSpan="5" className="text-center py-8 text-gray-500">No internships found</td></tr>
                        ) : internships.map((i) => (
                            <tr key={i.id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 font-medium text-gray-700">{i.firstname} {i.lastname}</td>
                                <td className="px-6 py-4 text-gray-600">{i.company_name}</td>
                                <td className="px-6 py-4 text-xs text-gray-500">
                                    {new Date(i.start_date).toLocaleDateString()} - {new Date(i.end_date).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <span className={`${getStatusColor(i.status)} text-white px-4 py-1 rounded-md text-sm font-semibold`}>
                                            {i.status}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-center gap-3">
                                        <button onClick={() => handleEdit(i)} className="text-blue-600 hover:text-blue-800"><Plus size={18} className="rotate-45 hidden" /><Edit2 size={18} /></button>
                                        <button onClick={() => handleDelete(i.id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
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
                            <h3 className="text-xl font-bold">{currentInternship ? 'Edit Assignment' : 'Assign New Internship'}</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Student</label>
                                <select required name="student_id" value={formData.student_id} onChange={handleInputChange} className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="">Select Student</option>
                                    {students.map(s => <option key={s.id} value={s.id}>{s.firstname} {s.lastname}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                                <select required name="company_id" value={formData.company_id} onChange={handleInputChange} className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="">Select Company</option>
                                    {companies.map(c => <option key={c.id} value={c.id}>{c.company_name}</option>)}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                                    <input required type="date" name="start_date" value={formData.start_date} onChange={handleInputChange} className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                                    <input required type="date" name="end_date" value={formData.end_date} onChange={handleInputChange} className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select name="status" value={formData.status} onChange={handleInputChange} className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="Ongoing">Ongoing</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Pending">Pending</option>
                                </select>
                            </div>
                            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition mt-4">
                                {currentInternship ? 'Update' : 'Assign'} Internship
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Internships;
