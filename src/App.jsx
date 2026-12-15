import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Secretariat from './pages/Secretariat';
import Committees from './pages/Committees';
import CommitteeDetail from './pages/CommitteeDetail';
import EssayCompetition from './pages/EssayCompetition';
import Contact from './pages/Contact';
import Sponsors from './pages/Sponsors';
import Resources from './pages/Resources';
import CommitteeResources from './pages/CommitteeResources';
import ConferenceDetails from './pages/ConferenceDetails';
import Letter from './pages/Letter';
import Registration from './pages/Registration';
import './index.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/secretariat" element={<Secretariat />} />
          <Route path="/committees" element={<Committees />} />
          <Route path="/committees/:committeeId" element={<CommitteeDetail />} />
          <Route path="/essay-competition" element={<EssayCompetition />} />
          <Route path="/conference-details" element={<ConferenceDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:committeeId" element={<CommitteeResources />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/letter/:role" element={<Letter />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
