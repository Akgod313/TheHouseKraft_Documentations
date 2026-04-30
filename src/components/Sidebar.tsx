import { useLocation, Link } from 'react-router-dom'


type SidebarLink = {
  label: string
  href: string
}

type SidebarSection = {
  title: string
  links: SidebarLink[]
}

const sections: SidebarSection[] = [
  {
    title: 'Getting Started',
    links: [
      { label: 'What You Can Do in the App',  href: '/documentation/WhatCanYouDoInTheApp' },
      { label: 'Access & Login',  href: '/documentation/AccessAndLogin' },
      { label: 'App Navigation Overview',   href: '/documentation/AppNavigationOverview' },
    ]
  },
  {
    title: 'Home',
    links: [
      { label: 'Your Projects', href: '/documentation/YourProject' },
      { label: 'Right Panel Widgets',    href: '/documentation/RightPanelWidgets' },
      { label: 'Credits', href:'/documentation/Credits'}
    ]
  },
  {
    title: 'Creating a new project',
    links: [
        { label: 'Project Setup — Stage 1: Floor Plan', href: '/documentation/ProjectSetup' },
        { label: 'The Six-Stage Project Wizard', href: '/documentation/SixStageProject' },
    ]
  },
  {
    title: 'All Projects',
    links: [
        { label: 'My Orders', href: '/documentation/MyOrders' },
        { label: 'Drafts', href: '/documentation/Drafts' },
    ]
  },
  {
    title: 'Inspirations',
    links: [
        { label: 'Gallery Tabs', href: '/documentation/GalleryTabs' },
        { label: 'Filters', href: '/documentation/Filters' },
        { label: 'Adding inspirations', href: '/documentation/AddingInspirations' },
    ]
  },
  {
    title: 'Rekraft — AI Room Visualiser',
    links: [
        { label: 'How to Generate a Room Design', href: '/documentation/GenerateRoomDesigns' },
        { label: 'Design Styles Available', href: '/documentation/DesignStyles' },
        { label: 'Text to Image Mode', href: '/documentation/TextToImageMode' },
        { label: 'Inspiration Panel', href: '/documentation/InspirationPanel' },
    ]
  },
  {
    title: 'Resources',
    links: [
        { label: "What's Available", href: '/documentation/WhatsAvailable' },
        { label: 'Reading an Article', href: '/documentation/ReadingAnArticle' },
    ]
  },
  {
    title: 'Support',
    links: [
        { label: 'Support Options', href: '/documentation/SupportOptions' },
        { label: 'Raising a Warranty Request', href: '/documentation/WarrantyRequest' },
        { label: 'Raising a General Support Query', href: '/documentation/GeneralSupport' },
    ]
  },
  {
    title: 'Project Lifecycle — End to End',
    links: [
        { label: 'Lifecycle', href: '/documentation/Lifecycle' },
        { label: 'Key Terms Reference', href: '/documentation/TermReference' },
    ]
  },
  {
    title: 'Tips & Troubleshooting',
    links: [
        { label: 'Getting the Best Results from Rekraft', href: '/documentation/BestResults' },
        { label: 'Managing Your Credits', href: '/documentation/ManagingCredits' },
        { label: 'Common Issues & Solutions', href: '/documentation/IssuesAndSolutions' },
        { label: 'Contact & Support', href: '/documentation/ContactAndSupport' },
    ]
  },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside className="sidebar">
      {sections.map((section) => (
        <div key={section.title}>
          <p className="sidebar_title">{section.title}</p>
          {section.links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`sidebar_link ${location.pathname === link.href ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      ))}
    </aside>
  )
}