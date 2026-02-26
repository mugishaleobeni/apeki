import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Building2, Briefcase, GraduationCap } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
        { icon: <Users size={20} />, label: 'Student', path: '/student' },
        { icon: <Building2 size={20} />, label: 'Companies', path: '/companies' },
        { icon: <Briefcase size={20} />, label: 'Internship', path: '/internship' },
    ];

    return (
        <div className="w-64 min-h-screen text-white flex flex-col sticky top-0" style={{ backgroundColor: '#1D86DB' }}>
            <div className="p-6">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-bold tracking-tight">TVET</h1>
                    <p className="text-xs font-medium opacity-80 uppercase leading-tight">
                        Internship-management system
                    </p>
                </div>
            </div>

            <nav className="flex-1 px-4 mt-4">
                <ul className="space-y-2">
                    {navItems.map((item, index) => (
                        <li key={index}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `w-full flex items-center gap-3 px-4 py-3 transition-colors ${isActive
                                        ? 'text-white font-semibold shadow-sm'
                                        : 'hover:bg-white/10 font-medium'
                                    }`
                                }
                                style={({ isActive }) =>
                                    isActive ? { backgroundColor: '#4CA5ED' } : {}
                                }
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="p-6 mt-auto">
                <div className="flex items-center gap-2 opacity-60">
                    <GraduationCap size={20} />
                    <span className="text-sm font-medium">v1.2.4</span>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
