import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilBell,
  cilCalculator,
  cilChartPie,
  cilCursor,
  cilDescription,
  cilDrop,
  cilExternalLink,
  cilNotes,
  cilPencil,
  cilBarChart,
  cilSpeedometer,
  cilUser,
  cilCheckCircle,
  cilLayers,
  cilHistory,
  cilSync,
  cilTablet,
  cilSearch,
  cilTask ,
  cilCode ,
  cilLoopCircular ,
  cilStorage ,
  cilFork ,
  cilPeople , 
  cilClipboard ,
   

} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'
import { roles } from './resources/project-constants'
import { accessList } from './auth/AccessProvider'


const _nav = [
  {
    component: CNavItem,
    name: 'PII Scanner',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    permission:accessList.canViewDashboard
    // badge: {
    //   color: 'info',
    //   text: 'NEW',
    // },
  },
  
  // {
  //   component: CNavItem,
  //   name: 'Users',
  //   to: '/userIndex',
  //   icon: <CIcon icon={cilPeople} customClassName="nav-icon" />,
  //   permission:accessList.canViewUsers
    
  // },
  // {
  //   component: CNavItem,
  //   name: 'Database Access Requests',
  //   to: '/dbRequest',
  //   icon: <CIcon icon={cilStorage} customClassName="nav-icon" />,
  //   permission:accessList.canRequestDb
    
  // },
  {
    component: CNavItem,
    name: 'My Requests',
    to: '/myRequests',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    permission:accessList.canRequestDb
    
  },
  // {
  //   component: CNavItem,
  //   name: 'Audit Logs',
  //   to: '/auditIndex',
  //   icon: <CIcon icon={cilBarChart} customClassName="nav-icon" />,
  //   // roles: [roles.admin],
  //   permission: accessList.canViewAuditLog
   
    
  // },
  {
    component: CNavItem,
    name: 'Approvals',
    to: '/pendingApprovels',
    icon: <CIcon icon={cilCheckCircle} customClassName="nav-icon" />,
    permission: accessList.canViewApprovels
    
  },
  
  
  
  {
    component: CNavItem,
    name: 'Data Quality',
    to: '/dataQualityDashboard',
    icon: <CIcon icon={cilChartPie} customClassName="nav-icon" />,
    permission: accessList.canViewDataQuality
    
  },
  // {
  //   component: CNavItem,
  //   name: 'Database Audit Logs',
  //   to: '/dbAuditLogs',
  //   icon: <CIcon icon={cilClipboard } customClassName="nav-icon" />,
  //   permission: accessList.isViewerOnly
    
  // },

  {
    component: CNavGroup,
    name: 'Schema Manager',
    // to: '/sqlLintingList',
    icon: <CIcon icon={cilCode} customClassName="nav-icon" />,
    permission: accessList.canAnalyzeSql,
    items: [
      {
        component: CNavItem,
        name: 'Schema Drift',
        to: '/schemaDrift',
        icon: <CIcon icon={cilLoopCircular} customClassName="nav-icon" />,
        permission: accessList.isEditorOnly
        
      },
      {
        component: CNavItem,
        name: 'Schema Timeline',
        to: '/schemaTimeline',
        icon: <CIcon icon={cilFork } customClassName="nav-icon" />,
        permission: accessList.isEditorOnly
        
      },
      
    ],
  },

  {
    component: CNavGroup,
    name: 'Access Manager',
    // to: '/sqlLintingList',
    icon: <CIcon icon={cilCode} customClassName="nav-icon" />,
    permission: accessList.canAnalyzeSql,
    items: [
      {
        component: CNavItem,
        name: 'Users',
        to: '/userIndex',
        icon: <CIcon icon={cilPeople} customClassName="nav-icon" />,
        permission: accessList.canAnalyzeSql,
      },
      {
        component: CNavItem,
        name: 'DB Access Requests',
        to: '/dbRequest',
        icon: <CIcon icon={cilStorage} customClassName="nav-icon" />,
        permission: accessList.canAnalyzeSql,
      },
      
    ],
  },
  {
    component: CNavGroup,
    name: 'Audit & Compliance',
    // to: '/sqlLintingList',
    icon: <CIcon icon={cilCode} customClassName="nav-icon" />,
    permission: accessList.canAnalyzeSql,
    items: [
      {
        component: CNavItem,
        name: 'Schema Logs',
        to: '/auditIndex',
        icon: <CIcon icon={cilBarChart} customClassName="nav-icon" />,
        permission: accessList.canAnalyzeSql,
      },
      {
        component: CNavItem,
        name: 'DML Logs',
        to: '/dbAuditLogs',
        icon: <CIcon icon={cilClipboard } customClassName="nav-icon" />,
        permission: accessList.canAnalyzeSql,
      },
      
    ],
  },
  

  {
    component: CNavItem,
    name: 'Risk Dashboard',
    to: '/riskDashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    permission:accessList.canViewDashboard
    // badge: {
    //   color: 'info',
    //   text: 'NEW',
    // },
  },
  
  {
    component: CNavGroup,
    name: 'SQL Linting',
    // to: '/sqlLintingList',
    icon: <CIcon icon={cilCode} customClassName="nav-icon" />,
    permission: accessList.canAnalyzeSql,
    items: [
      {
        component: CNavItem,
        name: 'List',
        to: '/sqlLintingList',
        icon: <CIcon icon={cilTablet} customClassName="nav-icon" />,
        permission: accessList.canAnalyzeSql,
      },
      {
        component: CNavItem,
        name: 'Analyze SQL',
        to: '/sqlLinting',
        icon: <CIcon icon={cilSearch} customClassName="nav-icon" />,
        permission: accessList.canAnalyzeSql,
      },
      
    ],
  },
  {
    component: CNavGroup,
    name: 'Metadata',
    to: '/metadata',
    icon: <CIcon icon={cilLayers} customClassName="nav-icon" />,
    permission: accessList.isEditorOnly,
    items: [
      {
        component: CNavItem,
        name: 'Tables',
        to: '/metadataTables',
        icon: <CIcon icon={cilTablet} customClassName="nav-icon" />,
        permission: accessList.isEditorOnly,
      },
      {
        component: CNavItem,
        name: 'Search',
        to: '/metadataSearch',
        icon: <CIcon icon={cilSearch} customClassName="nav-icon" />,
        permission: accessList.isEditorOnly,
      },
      {
        component: CNavItem,
        name: 'Sync',
        to: '/metadataSync',
        icon: <CIcon icon={cilSync} customClassName="nav-icon" />,
        permission: accessList.isEditorOnly,
      },
      // {
      //   component: CNavItem,
      //   name: 'Audit Trail',
      //   to: '/audit-trail',
      //   icon: <CIcon icon={cilHistory} customClassName="nav-icon" />,
      //   permission: accessList.isEditorOnly,
      // },
     
    ],
  },

  

]

export default _nav
