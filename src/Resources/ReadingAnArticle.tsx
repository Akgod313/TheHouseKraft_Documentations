import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";


function ReadingAnArticle() {
  return (
    <>
    <Navbar />
    <div className="doc_layout">
        <Sidebar />
        <main className="doc_content">
                
        </main>
    </div>
    </>
  )
}

export default ReadingAnArticle