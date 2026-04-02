import React from 'react'
import { roles } from './resources/project-constants'


const UserIndex = React.lazy(() => import('./views/pages/user/UserIndex'))
const DbRequest = React.lazy(() => import('./views/pages/dbRequest/DbRequest'))
const UserForm = React.lazy(() => import('./views/pages/user/UserForm'))
const AuditIndex = React.lazy(() => import('./views/pages/audit/AuditIndex'))
const PendingApprovels = React.lazy(() => import('./views/pages/approvalRequests/PendingApprovels'))
const MyRequests = React.lazy(() => import('./views/pages/approvalRequests/MyRequests'))
const SchemaDrift = React.lazy(() => import('./views/pages/schemaDrift/SchemaDrift'))
const SchemaTimeline = React.lazy(() => import('./views/pages/schemaDrift/SchemaTimeline'))

const MetadataTables = React.lazy(() => import('./views/pages/metadata/MetadataTables'))
const MetadataSync = React.lazy(() => import('./views/pages/metadata/MetadataSync'))
const MetadataSearch = React.lazy(() => import('./views/pages/metadata/MetadataSearch'))
const SqlLinting = React.lazy(() => import('./views/pages/sqlLinting/SqlLinting'))
const SqlLintingList = React.lazy(() => import('./views/pages/sqlLinting/SqlLintingList'))

const DataQualityDashboard = React.lazy(() => import('./views/pages/dataQualityDashboard/MultiStepForm'))
const DbAuditLogs = React.lazy(() => import('./views/pages/dbAudit/dbAudit'))
const RiskDashboard = React.lazy(() =>import('./views/pages/riskDashboard/RiskDashoard'))
// const DataQualityDashboard2 = React.lazy(() => import('./views/pages/dataQualityDashboard/MultiStepForm'))

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', roles:[roles.admin, roles.editor, roles.viewer] , element: Dashboard },
  { path: '/userIndex', name: 'UserIndex',roles:[roles.admin, roles.editor, roles.viewer], element: UserIndex },
  { path: '/dbRequest', name: 'DbRequest',roles:[roles.admin, roles.editor, roles.viewer], element: DbRequest },
  { path: '/myRequests', name: 'MyRequests',roles:[roles.admin, roles.editor, roles.viewer], element: MyRequests },
  { path: '/userForm', name: 'userForm', roles:[ roles.admin, roles.editor], element: UserForm },
  { path: '/auditIndex', name: 'Audit Index', roles:[ roles.admin], element: AuditIndex },
  { path: '/pendingApprovels', name: 'Pending Approvels', roles:[ roles.admin, roles.editor], element: PendingApprovels },
  { path: '/schemaTimeline', name: 'Schema Timeline', roles:[ roles.admin, roles.editor], element: SchemaTimeline },
  { path: '/schemaDrift', name: 'Schema Drift', roles:[ roles.admin, roles.editor], element: SchemaDrift },
  { path: '/metadataSearch', name: 'Metadata Search', roles:[ roles.admin, roles.editor], element: MetadataSearch },
  { path: '/metadataTables', name: 'Metadata Tables', roles:[ roles.admin, roles.editor], element: MetadataTables },
  { path: '/metadataSync', name: 'Metadata Sync', roles:[ roles.admin, roles.editor], element: MetadataSync },
  { path: '/sqlLinting', name: 'SQL Linting', roles:[ roles.admin, roles.editor, roles.viewer], element: SqlLinting },
  { path: '/sqlLintingList', name: 'SQL Linting List', roles:[ roles.admin, roles.editor, roles.viewer], element: SqlLintingList },
  { path: '/dataQualityDashboard', name: 'Data Quality Dashboard', roles:[ roles.admin, roles.editor, roles.viewer], element: DataQualityDashboard },
  { path: '/dbAuditLogs', name: 'DB Audit Logs', roles:[ roles.admin, roles.editor, roles.viewer], element: DbAuditLogs },
  { path: '/riskDashboard', name: 'Risk Dashboard', roles:[ roles.admin, roles.editor, roles.viewer], element: RiskDashboard },
  // { path: '/DataQualityDashboard2', name: 'Data Quality Dashboard', roles:[ roles.admin], element: DataQualityDashboard },


]

export default routes
