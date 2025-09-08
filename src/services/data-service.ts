import CustomAxios from "../utility/customAxios"
import { apiUrls } from "../resources/api-constants";


export function getProcessTables() {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', apiUrls.processTables)
        CustomAxios.get(apiUrls.processTables).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)
        });

    });
}