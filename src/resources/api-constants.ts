import { apiBaseUrl } from "./project-constants"

export const apiUrls = {
    processTables : apiBaseUrl + `processTables`,
    getScanResultByFile : apiBaseUrl + `fileScan`,
    processTablesSelected : apiBaseUrl + `processTablesSelected`,
    getDbList : apiBaseUrl + `databaseList`,
    getDatabaseLastScan : apiBaseUrl + `lastProcessed`,
    getUsers : apiBaseUrl + `auth/users?admin_email=admin@example.com`,
    login : apiBaseUrl + `auth/login`,
    createUser : apiBaseUrl + `auth/add-user`,
    updateUser : apiBaseUrl + `auth/update-user`,
    deleteUser : apiBaseUrl + `auth/delete-user`,
    updateSensitivity : apiBaseUrl + `auth/updateSensitivity`,
    getAudit : apiBaseUrl + `auth/audit-logs`,
    markNonPii : apiBaseUrl + `markNonPII`,
    updatePiiSensitivity : apiBaseUrl + `setSensitivity`,
    pendingApprovels : apiBaseUrl + `pendingApprovals`,
    pendingMarkRequests : apiBaseUrl + `markNonPII`,
    approvearkNonPiiRequest : apiBaseUrl + `approveAction`,
    getDatabaseRequestApi : apiBaseUrl + `requestDbAccess`,
    getListDbRequestsUrl : apiBaseUrl + `myDbAccessRequests`,
    getRequestedDbPasswordUrl : apiBaseUrl + `showPassword`,
    getAccessTokenWithRefreshTokenUrl : apiBaseUrl + `auth/refresh`,
    
}