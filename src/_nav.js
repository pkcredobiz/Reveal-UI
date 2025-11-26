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
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'
import { roles } from './resources/project-constants'
import { accessList } from './auth/AccessProvider'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    permission:accessList.canViewDashboard
    // badge: {
    //   color: 'info',
    //   text: 'NEW',
    // },
  },
  {
    component: CNavItem,
    name: 'Users',
    to: '/userIndex',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    permission:accessList.canViewUsers
    
  },
  {
    component: CNavItem,
    name: 'Database Access Requests',
    to: '/dbRequest',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    permission:accessList.canRequestDb
    
  },
  {
    component: CNavItem,
    name: 'My Requests',
    to: '/myRequests',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    permission:accessList.canRequestDb
    
  },
  {
    component: CNavItem,
    name: 'Audit Logs',
    to: '/auditIndex',
    icon: <CIcon icon={cilBarChart} customClassName="nav-icon" />,
    // roles: [roles.admin],
    permission: accessList.canViewAuditLog
   
    
  },
  {
    component: CNavItem,
    name: 'Approvals',
    to: '/pendingApprovels',
    icon: <CIcon icon={cilCheckCircle} customClassName="nav-icon" />,
    permission: accessList.canViewApprovels
    
  },
  

]

export default _nav
