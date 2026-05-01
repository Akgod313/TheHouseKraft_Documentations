import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from 'react-router-dom';


const AccessAndLogin: React.FC = () => {
  const navigate = useNavigate();

  const handleNext = (): void => {
    navigate('../documentation/AppNavigationOverview');
  };

  const handlePrev = (): void => {
    navigate('../documentation/What_can_you_do_in_the_app')
  }

  return (
    <>
    <Navbar />
    <div className="doc_layout">
        <Sidebar />
        <main className="doc_content">
                <h1 className="GettingStarted_AccAndLogin_Title">Access & Login</h1>
                <p className="GettingStarted_AccAndLogin_desc">The app uses mobile number-based OTP authentication — no password required.</p>
        </main>
        <button onClick={handleNext} 
        className="NextPageButton AccAndLogin">
          Next Page
        </button>
        <button onClick={handlePrev} className="PrevPageButton AccAndLoginPrev"> 
          Previous Page
        </button>
    </div>
    </>
  )
}

export default AccessAndLogin