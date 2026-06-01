import React from 'react'
import { roles } from './resources/project-constants'



const UserIndex = React.lazy(() => import('./views/pages/user/UserIndex'))
const DbRequest = React.lazy(() => import('./views/pages/dbRequest/DbRequest'))
const UserForm = React.lazy(() => import('./views/pages/user/UserForm'))
const SchemaLogs = React.lazy(() => import('./views/pages/schemaLogs/SchemaLogs'))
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
const DmlLogs = React.lazy(() => import('./views/pages/dmlLogs/DmlLogs'))
const RiskDashboard = React.lazy(() =>import('./views/pages/riskDashboard/RiskDashoard'))
// const DataQualityDashboard2 = React.lazy(() => import('./views/pages/dataQualityDashboard/MultiStepForm'))

const PiiScanner = React.lazy(() => import('./views/piiScanner/PiiScanner'))
const SecretManager = React.lazy(() => import('./views/pages/secrets/SecretManager'))
const DataProvisioning = React.lazy(() => import('./views/pages/dataProvisioning/DataProvisioning'))
const DatabaseExplorer = React.lazy(() => import('./views/pages/dataExplorer/DatabaseExplorer'))


export const routePaths = {
  PII_SCANNER: '/piiScanner',
  USER_INDEX: '/userIndex',
  DB_REQUEST: '/dbRequest',
  USER_FORM: '/userForm',
  SCHEMA_LOGS: '/schemaLogs',
  PENDING_APPROVALS: '/pendingApprovels',
  MY_REQUESTS: '/myRequests',
  SCHEMA_DRIFT: '/schemaDrift',
  SCHEMA_TIMELINE: '/schemaTimeline',
  METADATA_TABLES: '/metadataTables', 
  METADATA_SYNC: '/metadataSync',
  METADATA_SEARCH: '/metadataSearch',
  SQL_LINTING: '/sqlLinting', 
  SQL_LINTING_LIST: '/sqlLintingList',
  DATA_QUALITY_DASHBOARD: '/dataQualityDashboard',
  DML_LOGS: '/dmlLogs',
  RISK_DASHBOARD: '/riskDashboard',
  SECRETS_MANAGER: '/secretsManager',
  DATA_PROVISIONING: '/dataProvisioning',
  DATA_EXPLORER: '/dataExplorer',
    
};

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: routePaths.PII_SCANNER, name: 'PII Scanner', roles:[roles.admin, roles.editor, roles.viewer] , element: PiiScanner },
  { path: routePaths.USER_INDEX, name: 'UserIndex',roles:[roles.admin, roles.editor, roles.viewer], element: UserIndex },
  { path: routePaths.DB_REQUEST, name: 'DbRequest',roles:[roles.admin, roles.editor, roles.viewer], element: DbRequest },
  { path: routePaths.MY_REQUESTS, name: 'MyRequests',roles:[roles.admin, roles.editor, roles.viewer], element: MyRequests },
  { path: routePaths.USER_FORM, name: 'userForm', roles:[ roles.admin, roles.editor], element: UserForm },
  { path: routePaths.SCHEMA_LOGS, name: 'Schema Logs', roles:[ roles.admin], element: SchemaLogs },
  { path: routePaths.PENDING_APPROVALS, name: 'Pending Approvels', roles:[ roles.admin, roles.editor], element: PendingApprovels },
  { path: routePaths.SCHEMA_TIMELINE, name: 'Schema Timeline', roles:[ roles.admin, roles.editor], element: SchemaTimeline },
  { path: routePaths.SCHEMA_DRIFT, name: 'Schema Drift', roles:[ roles.admin, roles.editor], element: SchemaDrift },
  { path: routePaths.METADATA_SEARCH, name: 'Metadata Search', roles:[ roles.admin, roles.editor], element: MetadataSearch },
  { path: routePaths.METADATA_TABLES, name: 'Metadata Tables', roles:[ roles.admin, roles.editor], element: MetadataTables },
  { path: routePaths.METADATA_SYNC, name: 'Metadata Sync', roles:[ roles.admin, roles.editor], element: MetadataSync },
  { path: routePaths.SQL_LINTING, name: 'SQL Linting', roles:[ roles.admin, roles.editor, roles.viewer], element: SqlLinting },
  { path: routePaths.SQL_LINTING_LIST, name: 'SQL Linting List', roles:[ roles.admin, roles.editor, roles.viewer], element: SqlLintingList },
  { path: routePaths.DATA_QUALITY_DASHBOARD, name: 'Data Quality Dashboard', roles:[ roles.admin, roles.editor, roles.viewer], element: DataQualityDashboard },
  { path: routePaths.DML_LOGS, name: 'DML Logs', roles:[ roles.admin, roles.editor, roles.viewer], element: DmlLogs },
  { path: routePaths.RISK_DASHBOARD, name: 'Risk Dashboard', roles:[roles.admin,roles.editor], element: RiskDashboard },
  { path: routePaths.SECRETS_MANAGER, name: 'Secrets Manager', roles:[roles.admin], element: SecretManager },
  { path: routePaths.DATA_PROVISIONING, name: 'Data Provisioning', roles:[roles.admin], element: DataProvisioning },
  { path: routePaths.DATA_EXPLORER, name: 'Data Explorer', roles:[roles.admin,  roles.editor, roles.viewer], element: DatabaseExplorer },
  // { path: '/DataQualityDashboard2', name: 'Data Quality Dashboard', roles:[.roles.admin], element: DataQualityDashboard },


]

export default routes
