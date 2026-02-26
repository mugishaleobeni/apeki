import React, { useState, useEffect } from 'react';
import { InternshipService } from '../services/api';

const InternshipTable = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInternships = async () => {
            try {
                const res = await InternshipService.getAll();
                setData(res.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching internships:', error);
                setLoading(false);
            }
        };
        fetchInternships();
    }, []);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Ongoing':
                return 'bg-green-500 text-white hover:bg-green-600';
            case 'Completed':
                return 'bg-orange-500 text-white hover:bg-orange-600';
            case 'Pending':
                return 'bg-blue-600 text-white hover:bg-blue-700';
            default:
                return 'bg-gray-500 text-white';
        }
    };

    return (
        <div className="bg-white shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-50">
                <h3 className="text-lg font-bold text-gray-800">Internship Summary</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                            <th className="px-6 py-4">Student Name</th>
                            <th className="px-6 py-4">Company</th>
                            <th className="px-6 py-4 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {loading ? (
                            <tr><td colSpan="3" className="text-center py-8 text-gray-500">Loading...</td></tr>
                        ) : data.length === 0 ? (
                            <tr><td colSpan="3" className="text-center py-8 text-gray-500">No internship data found</td></tr>
                        ) : data.map((item, index) => (
                            <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4 text-sm font-semibold text-gray-700">{item.firstname} {item.lastname}</td>
                                <td className="px-6 py-4 text-sm text-gray-500 font-medium">{item.company_name}</td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <button className={`${getStatusStyle(item.status)} px-4 py-1.5 rounded-md text-sm font-semibold transition-colors`}>
                                            {item.status}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InternshipTable;
