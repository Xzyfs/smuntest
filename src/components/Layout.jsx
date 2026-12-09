import Navbar from './Navbar';
import Footer from './Footer';
import FisheyeLens from './FisheyeLens';
import SiteMotion from './SiteMotion';
import CustomCursor from './CustomCursor';
import SmoothScroll from './SmoothScroll';
import './Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <Navbar />
            <main className="layout__main">
                {children}
            </main>
            <Footer />
            <FisheyeLens />
            <SiteMotion />
            <CustomCursor />
            <SmoothScroll />
        </div>
    );
};

export default Layout;
