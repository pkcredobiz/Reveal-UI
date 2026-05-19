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
  cilTask,
  cilCode,
  cilLoopCircular,
  cilStorage,
  cilFork,
  cilPeople,
  cilClipboard,
  cilLockLocked,
} from '@coreui/icons'

import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'
import { roles } from './resources/project-constants'
import { accessList } from './auth/AccessProvider'
import { routePaths } from './routes'

const _nav = [
  {
    component: CNavItem,
    name: 'PII Scanner',
    to: routePaths.PII_SCANNER,
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    permission: accessList.canViewDashboard,
  },
  {
    component: CNavItem,
    name: 'Secrets Manager',
    to: routePaths.SECRETS_MANAGER,
    icon: <CIcon icon={cilLockLocked} customClassName="nav-icon" />,
    permission: accessList.isAdminOnly,
  },
  {
    component: CNavGroup,
    name: 'Access Manager',
    icon: <CIcon icon={cilCode} customClassName="nav-icon" />,
    permission: accessList.canAnalyzeSql,

    items: [
      
      {
        component: CNavItem,
        name: 'DB Access Requests',
        to: routePaths.DB_REQUEST,
        icon: <CIcon icon={cilStorage} customClassName="nav-icon" />,
        permission: accessList.canAnalyzeSql,
      },
    ],
  },

   {
    component: CNavItem,
    name: 'Data Explorer',
    to: routePaths.DATA_EXPLORER,
    icon: <CIcon icon={cilStorage} customClassName="nav-icon" />,
    permission: accessList.canViewUsers
  },


  // {
  //   component: CNavItem,
  //   name: 'Users',
  //   to: routePaths.USER_INDEX,
  //   icon: <CIcon icon={cilPeople} customClassName="nav-icon" />,
  //   permission: accessList.canViewUsers
  // },

  // {
  //   component: CNavItem,
  //   name: 'Database Access Requests',
  //   to: routePaths.DB_REQUEST,
  //   icon: <CIcon icon={cilStorage} customClassName="nav-icon" />,
  //   permission: accessList.canRequestDb
  // },

 
  // {
  //   component: CNavItem,
  //   name: 'Audit Logs',
  //   to: routePaths.AUDIT_INDEX,
  //   icon: <CIcon icon={cilBarChart} customClassName="nav-icon" />,
  //   permission: accessList.canViewAuditLog
  // },

  

  // {
  //   component: CNavItem,
  //   name: 'Database Audit Logs',
  //   to: routePaths.DB_AUDIT_LOGS,
  //   icon: <CIcon icon={cilClipboard} customClassName="nav-icon" />,
  //   permission: accessList.isViewerOnly
  // },

  {
    component: CNavGroup,
    name: 'Schema Manager',
    icon: <CIcon icon={cilCode} customClassName="nav-icon" />,
    permission: accessList.canAnalyzeSql,

    items: [
      {
        component: CNavItem,
        name: 'Schema Drift',
        to: routePaths.SCHEMA_DRIFT,
        icon: <CIcon icon={cilLoopCircular} customClassName="nav-icon" />,
        permission: accessList.isEditorOnly,
      },

      {
        component: CNavItem,
        name: 'Schema Timeline',
        to: routePaths.SCHEMA_TIMELINE,
        icon: <CIcon icon={cilFork} customClassName="nav-icon" />,
        permission: accessList.isEditorOnly,
      },
    ],
  },
  {
    component: CNavItem,
    name: 'Data Provisioning',
    to: routePaths.DATA_PROVISIONING,
    icon: <CIcon icon={cilPeople} customClassName="nav-icon" />,
    permission: accessList.canAnalyzeSql,
  },
  


  
  {
    component: CNavGroup,
    name: 'Audit & Compliance',
    icon: <CIcon icon={cilCode} customClassName="nav-icon" />,
    permission: accessList.canAnalyzeSql,

    items: [
      {
        component: CNavItem,
        name: 'Schema Logs',
        to: routePaths.SCHEMA_LOGS,
        icon: <CIcon icon={cilBarChart} customClassName="nav-icon" />,
        permission: accessList.canAnalyzeSql,
      },

      {
        component: CNavItem,
        name: 'DML Logs',
        to: routePaths.DML_LOGS,
        icon: <CIcon icon={cilClipboard} customClassName="nav-icon" />,
        permission: accessList.canAnalyzeSql,
      },
    ],
  },

  {
    component: CNavItem,
    name: 'Risk Dashboard',
    to: routePaths.RISK_DASHBOARD,
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    permission: accessList.canViewDashboard,
  },

  {
    component: CNavGroup,
    name: 'SQL Linting',
    icon: <CIcon icon={cilCode} customClassName="nav-icon" />,
    permission: accessList.canAnalyzeSql,

    items: [
      {
        component: CNavItem,
        name: 'List',
        to: routePaths.SQL_LINTING_LIST,
        icon: <CIcon icon={cilTablet} customClassName="nav-icon" />,
        permission: accessList.canAnalyzeSql,
      },

      {
        component: CNavItem,
        name: 'Analyze SQL',
        to: routePaths.SQL_LINTING,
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
        to: routePaths.METADATA_TABLES,
        icon: <CIcon icon={cilTablet} customClassName="nav-icon" />,
        permission: accessList.isEditorOnly,
      },

      {
        component: CNavItem,
        name: 'Search',
        to: routePaths.METADATA_SEARCH,
        icon: <CIcon icon={cilSearch} customClassName="nav-icon" />,
        permission: accessList.isEditorOnly,
      },

      {
        component: CNavItem,
        name: 'Sync',
        to: routePaths.METADATA_SYNC,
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
  {
    component: CNavItem,
    name: 'Data Quality',
    to: routePaths.DATA_QUALITY_DASHBOARD,
    icon: <CIcon icon={cilChartPie} customClassName="nav-icon" />,
    permission: accessList.canViewDataQuality,
  },
  
  {
    component: CNavItem,
    name: 'My Requests',
    to: routePaths.MY_REQUESTS,
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    permission: accessList.canRequestDb,
  },

  
  {
    component: CNavItem,
    name: 'Users',
    to: routePaths.USER_INDEX,
    icon: <CIcon icon={cilPeople} customClassName="nav-icon" />,
    permission: accessList.canAnalyzeSql,
  },

  
  {
    component: CNavItem,
    name: 'Approvals',
    to: routePaths.PENDING_APPROVALS,
    icon: <CIcon icon={cilCheckCircle} customClassName="nav-icon" />,
    permission: accessList.canViewApprovels,
  },

  

]

export default _nav