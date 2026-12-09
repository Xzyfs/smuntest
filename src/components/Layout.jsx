import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import SiteMotion from './SiteMotion';
import CustomCursor from './CustomCursor';
import SmoothScroll from './SmoothScroll';
import './Layout.css';

const Layout = ({ children }) => {
    const { pathname } = useLocation();

    return (
        <div className="layout">
            <Navbar />
            <main className="layout__main">
                <div key={pathname} className="page-transition">
                    {children}
                </div>
            </main>
            <Footer />
            <SiteMotion />
            <CustomCursor />
            <SmoothScroll />
        </div>
    );
};

export default Layout;
