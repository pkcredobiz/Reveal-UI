import CustomAxios from "../utility/customAxios"
import { apiUrls } from "../resources/api-constants";
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import axiosBaseQuery from '../utility/axiosBaseQuery';





export function getEnvironments() {
    
    return new Promise((resolve, reject) => {
        CustomAxios.get(apiUrls.getEnvironments).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
        
        });
    })
}


export function getEnvDatabases(env) {
    
    return new Promise((resolve, reject) => {
        CustomAxios.get(apiUrls.getEnvDatabases + env).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            

        });
    })
}


export function getMaskingProfiles() {
    
    return new Promise((resolve, reject) => {
        CustomAxios.get(apiUrls.getMaskingProfile ).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function getJobHistory() {
    
    return new Promise((resolve, reject) => {
        CustomAxios.get(apiUrls.getJobHistory ).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function getDatabaseTables(database) {
    
    return new Promise((resolve, reject) => {
        CustomAxios.get(apiUrls.getDatabaseTables + database).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}



export function refreshDatabase(params) {
    
    return new Promise((resolve, reject) => {
      
        CustomAxios.post(apiUrls.refreshDatabase, params).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            // resolve( )
            reject(error)
        });

    });
}


