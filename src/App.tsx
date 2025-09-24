import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Jobs from './pages/Jobs';
import Dashboard from './pages/Dashboard';
import Applicants from './pages/Applicants';
import Applicant from './pages/Applicant';
import Approvals from './pages/Approvals';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/jobs" replace />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/approvals" element={<Approvals />} />
            <Route path="/applicants/:jobId" element={<Applicants />} />
            <Route path="/applicant/:applicantId" element={<Applicant />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;