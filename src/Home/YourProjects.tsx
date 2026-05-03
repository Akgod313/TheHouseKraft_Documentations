import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from 'react-router-dom';


const YourProject: React.FC = () => {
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

export default YourProject