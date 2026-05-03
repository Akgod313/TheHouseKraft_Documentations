import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from 'react-router-dom';


const AccessAndLogin: React.FC = () => {
  const navigate = useNavigate();

  const handleNext = (): void => {
    navigate('../documentation/AppNavigationOverview');
  };

  const handlePrev = (): void => {
    navigate('../documentation/WhatCanYouDoInTheApp')
  }

  return (
    <>
    <Navbar />
    <div className="doc_layout">
        <Sidebar />
        <main className="doc_content">
                <h1 className="GettingStarted_AccAndLogin_Title">Access & Login</h1>
                <p className="GettingStarted_AccAndLogin_desc">The app uses mobile number-based OTP authentication — no password required.</p>
                <br/>
                <br/>
                <ol className="GettingStarted_AppNavi_OrderedList">
                  <li className="step_box">
                    <strong>Open the app</strong>
                    <p>Go to app.thehousekraft.com in your browser.</p>
                  </li>
                  <li className="step_box">
                    <strong>Enter your mobile number</strong>
                    <p>Type your registered Indian mobile number on the login screen.</p>
                  </li>
                  <li className="step_box">
                    <strong>Verify with OTP</strong>
                    <p>Enter the one-time password sent to your phone via SMS.</p>
                  </li>
                  <li className="step_box">
                    <strong>You're in</strong>
                    <p>You'll be taken directly to your Home dashboard.</p>
                  </li>
                </ol>

                <div className="AccAndLogin_Note">
                  <div className="AccAndLogin_Note_Title">
                    <strong>Note:</strong> 
                  </div>
                  <p>Your login session is saved in your browser. You won't need to log in again on the same device unless you clear your browser data.</p>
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

export default AccessAndLogin