import { roles } from "../resources/project-constants"


export const canEdit = (role) => {
    if(role == roles.admin || role == roles.viewer)
        return true 

    return false
}

export const canView = (role) => {
    if(role == roles.admin || role == roles.admin)
        return true 

    return false
}




