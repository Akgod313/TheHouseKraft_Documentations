import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from 'react-router-dom';

const AppNavigationOverview: React.FC = () => {
  const navigate = useNavigate();

  const handleNext = (): void => {
    navigate('../documentation/YourProject');
  };

  const handlePrev = (): void => {
    navigate('../documentation/AccessAndLogin')
  }

  return (
    <>
    <Navbar />
    <div className="doc_layout">
        <Sidebar />
        <main className="doc_content">
                <h1 className="GettingStarted_AppNavi_Title">App Navigation Overview</h1>
                <p>The left sidebar is always visible and gives you access to every section of the app:</p>
                
                <div className="AppNavi_Table_Container">
                  <table className="AppNavi_Table">
                    <thead>
                      <tr>
                        <th>Section</th>
                        <th>What It Does</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr>
                        <td>Home</td>
                        <td>Your dashboard — see active projects, timeline, and quick access to Rekraft</td>
                      </tr>
                      <tr>
                        <td>New Project</td>
                        <td>Start a new interior design project and get a quotation</td>
                      </tr>
                      <tr>
                        <td>All Projects</td>
                        <td>View all your projects across two tabs: My Orders and Drafts</td>
                      </tr>
                      <tr>
                        <td>Inspirations</td>
                        <td>Browse curated and AI-generated interior design photos</td>
                      </tr>
                      <tr>
                        <td>Rekraft</td>
                        <td>AI-powered room visualiser — upload a photo and redesign it instantly</td>
                      </tr>
                      <tr>
                        <td>Resources</td>
                        <td>Read design guides and articles from TheHouseKraft blog</td>
                      </tr>
                      <tr>
                        <td>Support</td>
                        <td>Raise queries, view warranties, access FAQ, and contact the team</td>
                      </tr>
                    </tbody>
                  </table>

                </div>
                
                <div className="AccAndLogin_Note">
                  <div className="AccAndLogin_Note_Title">
                    <strong>Note:</strong> 
                  </div>
                  <p>The app is currently in Beta. If you encounter any issues, click the Submit Feedback link in the yellow banner at the top of any page.</p>
                </div>
                
                <div className="pagination_group">
                  <button onClick={handlePrev} className="PrevPageButton"> 
                    Previous Page
                  </button>
                  <button onClick={handleNext} className="NextPageButton">
                    Next Page
                  </button>
                </div>
        </main>
    </div>
    </>
  )
}

export default AppNavigationOverview