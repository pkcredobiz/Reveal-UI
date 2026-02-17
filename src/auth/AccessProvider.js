import { roles } from "../resources/project-constants"


export const accessList = {
    canViewDashboard : 'canViewDashboard',
    canCreateUsers : 'canCreateUsers',
    canViewUsers : 'canViewUsers',
    canEditUsers : 'canEditUsers',
    canDeleteUsers : 'canDeleteUsers',
    canViewApprovels: 'canViewApprovels',
    canViewAuditLog: 'canViewAuditLog',
    canChangeSensitivity: 'canChangeSensitivity',
    canViewDataQuality: 'canViewDataQuality',
    isAdminOnly: 'isAdminOnly',
    isEditorOnly: 'isEditorOnly',
    isViewerOnly: 'isViewerOnly',
}

export const rolesAccess =  {
    [roles.admin] : {
        [accessList.canViewDashboard] : true,
        [accessList.canCreateUsers] : true,
        [accessList.canViewUsers] : true,
        [accessList.canEditUsers] : true,
        [accessList.canDeleteUsers] : true,
        [accessList.canViewApprovels] : true,
        [accessList.canViewAuditLog] : true,
        [accessList.canChangeSensitivity] : true,
        [accessList.canRequestDb] : true,
        [accessList.canViewDataQuality] : true,
        [accessList.isAdminOnly] : true,
        [accessList.isEditorOnly] : true,
        [accessList.isViewerOnly] : true,


    },
     [roles.editor] : {
        [accessList.canViewDashboard] : true,
        [accessList.canChangeSensitivity] : true,
        // [accessList.canViewUsers] : true,
        // [accessList.canEditUsers] : true,
         [accessList.canRequestDb] : true,
         [accessList.canViewDataQuality] : true,
         [accessList.isEditorOnly] : true,
         [accessList.isViewerOnly] : false,
    },
    [roles.viewer] : {
        [accessList.canViewDashboard] : true,
        // [accessList.canViewUsers] : true,
         [accessList.canViewDataQuality] : true,
         [accessList.canRequestDb] : true,
         [accessList.isViewerOnly] : true,
    }
}


export const hasAccess = (role, action) => {
    // console.log('rolesAccess[role][action]', rolesAccess[role][action])
    if( rolesAccess[role] && rolesAccess[role][action])
    {
        return true
    }
    else
    {
        return false
    }
}



export const canEdit = (role) => {
    if(role == roles.admin || role == roles.editor)
        return true 

    return false
}

export const canView = (role) => {
    if(role == roles.admin || role == roles.admin)
        return true 

    return false
}




