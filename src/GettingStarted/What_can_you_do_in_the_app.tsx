import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from 'react-router-dom';

const What_can_you_do_in_the_app: React.FC = () => {
  const navigate = useNavigate();

  const handleNext = (): void => {
    navigate('../documentation/AccessAndLogin');
  };

  return (
    <>
      <Navbar />
      <div className="doc_layout">
        <Sidebar />
        <main className="doc_content">
          <h1 className="GettingStarted_DoInApp_Title">Getting Started</h1>
          <p className="GettingStarted_DoInApp_Title_Description">The HouseKraft web app is your central hub...</p>
          <br/>
          <br/>
          <h2 className="GettingStarted_DoInApp_Sub1">What You Can Do in the App</h2>
          <ul style={{ lineHeight: '1.8', marginLeft: '50px' }}>
            <li>Create and customise your interior design project</li>
            <li>Get an AI-generated room-wise quotation instantly</li>
            <li>Explore 3D renders and a Bill of Materials for your home</li>
            <li>Track your project timeline from Quotation to Final Handover</li>
            <li>Visualise room redesigns using Rekraft — the AI image generator</li>
            <li>Browse inspiration galleries and curated design resources</li>
            <li>Raise warranty requests and manage support tickets</li>
            <div className="pagination_group">
                  <button onClick={handleNext} className="NextPageButton">
                    Next Page
                  </button>
                </div>
          </ul>
        </main>
      </div>
    </>
  );
};

export default What_can_you_do_in_the_app;