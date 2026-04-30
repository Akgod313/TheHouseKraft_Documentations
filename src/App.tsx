import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Documentation from './Documentation'
import WhatInTheApp from './GettingStarted/What_can_you_do_in_the_app'
import AccessAndLogin from './GettingStarted/AccessAndLogin'
import AppNavigationOverview from './GettingStarted/AppNavigationOverview'
import YourProject from './Home/YourProjects'
import RightPanelWidgets from './Home/RightPanelWidgets'
import Credits from './Home/Credits'
import ProjectSetup from './CreatingANewProject/ProjectSetupPhase1'
import SixStageProject from './CreatingANewProject/SixStageProject'
import MyOrders from './AllProjects/MyOrders'
import Drafts from './AllProjects/Drafts'
import GalleryTabs from './Inspirations/GalleryTabs'
import Filters from './Inspirations/Filters'
import AddingInspirations from './Inspirations/AddingInspirations'
import GenerateRoomDesigns from './Rekraft/How_To_Generate_A_Room_Design'
import DesignStyels from './Rekraft/DesignStyles'
import TextToImageMode from './Rekraft/TextToImageMode'
import InspirationPanel from './Rekraft/InspirationPanel'
import WhatsAvailable from './Resources/WhatsAvailable'
import ReadingAnArticle from './Resources/ReadingAnArticle'
import SupportOptions from './Support/SupportOptions'
import WarrantyRequest from './Support/RaisingWarrantyRequest'
import GeneralSupport from './Support/RaisingGeneralSupport'
import Lifecycle from './ProjectLifeCycle/Lifecycle'
import TermReference from './ProjectLifeCycle/KeyTermsReference'
import BestResults from './TipsAndTroubleShoot/BestResultsFromRekraft'
import ManagingCredits from './TipsAndTroubleShoot/ManagingCredits'
import IssuesAndSolutions from './TipsAndTroubleShoot/IssuesAndSolutions'
import ContactAndSupport from './TipsAndTroubleShoot/ContactAndSupport'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"/>
        <Route path="/documentation" element={<Documentation />} />
        <Route path="/documentation/WhatCanYouDoInTheApp" element={<WhatInTheApp/>} /> 
        <Route path="/documentation/AccessAndLogin" element={<AccessAndLogin/>}/>
        <Route path="/documentation/AppNavigationOverview" element={<AppNavigationOverview/>}/>
        <Route path="/documentation/YourProject" element={<YourProject/>}/>
        <Route path="/documentation/RightPanelWidgets" element={<RightPanelWidgets/>}/>
        <Route path="/documentation/Credits" element={<Credits/>}/>
        <Route path="/documentation/ProjectSetup" element={<ProjectSetup/>}/>
        <Route path="/documentation/SixStageProject" element={<SixStageProject/>}/>
        <Route path="/documentation/MyOrders" element={<MyOrders/>}/>
        <Route path="/documentation/Drafts" element={<Drafts/>}/>
        <Route path="/documentation/GalleryTabs" element={<GalleryTabs/>}/>
        <Route path="/documentation/Filters" element={<Filters/>}/>
        <Route path="/documentation/AddingInspirations" element={<AddingInspirations/>}/>
        <Route path="/documentation/GenerateRoomDesigns" element={<GenerateRoomDesigns/>}/>
        <Route path="/documentation/DesignStyles" element={<DesignStyels/>}/>
        <Route path="/documentation/TextToImageMode" element={<TextToImageMode/>}/>
        <Route path="/documentation/InspirationPanel" element={<InspirationPanel/>}/>
        <Route path="/documentation/WhatsAvailable" element={<WhatsAvailable/>}/>
        <Route path="/documentation/ReadingAnArticle" element={<ReadingAnArticle/>}/>
        <Route path="/documentation/SupportOptions" element={<SupportOptions/>}/>
        <Route path="/documentation/WarrantyRequest" element={<WarrantyRequest/>}/>
        <Route path="/documentation/GeneralSupport" element={<GeneralSupport/>}/>
        <Route path="/documentation/Lifecycle" element={<Lifecycle/>}/>
        <Route path="/documentation/TermReference" element={<TermReference/>}/>
        <Route path="/documentation/BestResults" element={<BestResults/>}/>
        <Route path="/documentation/ManagingCredits" element={<ManagingCredits/>}/>
        <Route path="/documentation/IssuesAndSolutions" element={<IssuesAndSolutions/>}/>
        <Route path="/documentation/ContactAndSupport" element={<ContactAndSupport/>}/>
      </Routes>
      
    </>
  )
}

export default App