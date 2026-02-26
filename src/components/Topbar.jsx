import React from 'react';
import { Bell, HelpCircle, XCircle, User } from 'lucide-react';

const Topbar = () => {
    return (
        <header className="h-20 bg-white border-b border-gray-100 px-8 flex items-center justify-between">
            <h2 className="text-xl font-bold text-blue-700">Dashboard</h2>

            <div className="flex items-center gap-6">
                <button className="text-gray-400 hover:text-blue-700 transition-colors">
                    <Bell size={22} />
                </button>
                <button className="text-gray-400 hover:text-blue-700 transition-colors">
                    <HelpCircle size={22} />
                </button>
                <button className="text-gray-400 hover:text-blue-700 transition-colors">
                    <XCircle size={22} />
                </button>

                <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 border-2 border-blue-100">
                        <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
