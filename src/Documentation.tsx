import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

function Documentation() {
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

export default Documentation