import { Outlet } from 'react-router-dom';
import Topbar from './Topbar';
import Footer from './Footer';


export default function AppLayout() {
    return (
        <div className="min-h-screen flex flex-col relative overflow-hidden">
            {/* Top Navigation */}
            <div className="pt-6 px-6 relative z-30">
                <Topbar />
            </div>

            {/* Main Content */}
            <main className="flex-1 p-6 relative z-10 max-w-[1600px] w-full mx-auto">
                <Outlet />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
}
