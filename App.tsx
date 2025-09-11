import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Attendance from './components/Attendance';
import Students from './components/Students';
import News from './components/News';
import Documents from './components/Documents';
import Elections from './components/Elections';
import ElectionView from './components/ElectionView';
import Positions from './components/Positions';
import Downloads from './components/Downloads';
import UserManagement from './components/UserManagement';
import { View, Election } from './types';
import Toaster from './components/Toast';
import { PRESIDENT_ONLY_ROLES } from './constants';

const AppContent: React.FC = () => {
    const { currentUser } = useAuth();
    const [currentView, setCurrentView] = useState<View>('dashboard');
    const [selectedElection, setSelectedElection] = useState<Election | null>(null);
    const [isSidebarOpen, setSidebarOpen] = useState(true);

    // State for persistent student filters
    const [studentFilters, setStudentFilters] = useState({ curso: '', turno: '', modalidad: '' });
    const [studentSearchTerm, setStudentSearchTerm] = useState('');
    const [studentCurrentPage, setStudentCurrentPage] = useState(1);

    // State for persistent user management search
    const [userMgmtSearchTerm, setUserMgmtSearchTerm] = useState('');

    if (!currentUser) {
        return <Login />;
    }
    
    const handleSetView = (view: View) => {
        if (view === 'userManagement' && !PRESIDENT_ONLY_ROLES.includes(currentUser.role)) {
            setCurrentView('dashboard'); // Prevent access and redirect
            return;
        }
        setSelectedElection(null); // Reset election view when changing main view
        setCurrentView(view);
    }

    const renderView = () => {
        if (currentView === 'elections' && selectedElection) {
            return <ElectionView election={selectedElection} onBack={() => setSelectedElection(null)} />;
        }

        switch (currentView) {
            case 'dashboard':
                return <Dashboard setView={handleSetView} />;
            case 'attendance':
                return <Attendance />;
            case 'students':
                return <Students 
                            filters={studentFilters}
                            setFilters={setStudentFilters}
                            searchTerm={studentSearchTerm}
                            setSearchTerm={setStudentSearchTerm}
                            currentPage={studentCurrentPage}
                            setCurrentPage={setStudentCurrentPage}
                        />;
            case 'news':
                return <News />;
            case 'documents':
                return <Documents />;
            case 'elections':
                return <Elections onSelectElection={setSelectedElection} />;
            case 'positions':
                return <Positions />;
            case 'downloads':
                return <Downloads />;
            case 'userManagement':
                 return PRESIDENT_ONLY_ROLES.includes(currentUser.role) 
                    ? <UserManagement
                        searchTerm={userMgmtSearchTerm}
                        setSearchTerm={setUserMgmtSearchTerm}
                      /> 
                    : <Dashboard setView={handleSetView} />;
            default:
                return <Dashboard setView={handleSetView} />;
        }
    };

    return (
        <div className="flex h-screen bg-transparent font-sans">
            <Sidebar currentView={currentView} setView={handleSetView} isOpen={isSidebarOpen} setOpen={setSidebarOpen} />
            <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-72' : 'ml-24'}`}>
                <Header sidebarOpen={isSidebarOpen} toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
                <main className="flex-1 p-6 md:p-10 overflow-y-auto">
                    {renderView()}
                </main>
            </div>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <AuthProvider>
            <ToastProvider>
                 <AppContent />
                 <Toaster />
            </ToastProvider>
        </AuthProvider>
    );
};

export default App;