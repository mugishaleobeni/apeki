import React, { useState, useEffect } from 'react';
import { StudentService, CompanyService, InternshipService } from '../services/api';

const StatCards = () => {
    const [stats, setStats] = useState({
        students: 0,
        companies: 0,
        internships: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [students, companies, internships] = await Promise.all([
                    StudentService.getAll(),
                    CompanyService.getAll(),
                    InternshipService.getAll()
                ]);
                setStats({
                    students: students.data.length,
                    companies: companies.data.length,
                    internships: internships.data.length
                });
            } catch (error) {
                console.error('Error fetching stats:', error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Total Students */}
            <div className="bg-white p-6 shadow-sm border border-gray-100 relative overflow-hidden h-32 flex flex-col justify-center">
                <p className="text-gray-500 font-medium text-sm">Total Students</p>
                <h3 className="text-4xl font-bold text-green-600">{stats.students}</h3>
                <div className="absolute bottom-0 right-0 h-1 bg-green-500 w-1/2"></div>
            </div>

            {/* Total Companies */}
            <div className="bg-white p-6 shadow-sm border border-gray-100 relative overflow-hidden h-32 flex flex-col justify-center">
                <p className="text-gray-500 font-medium text-sm">Total Companies</p>
                <h3 className="text-4xl font-bold text-red-600">{stats.companies}</h3>
                <div className="absolute bottom-0 right-0 h-1 bg-red-500 w-1/2"></div>
            </div>

            {/* Total Internship */}
            <div className="bg-white p-6 shadow-sm border border-gray-100 relative overflow-hidden h-32 flex flex-col justify-center">
                <p className="text-gray-500 font-medium text-sm">Total Internship</p>
                <h3 className="text-4xl font-bold text-blue-600">{stats.internships}</h3>
                <div className="absolute bottom-0 right-0 h-1 bg-blue-600 w-3/4"></div>
            </div>
        </div>
    );
};

export default StatCards;
