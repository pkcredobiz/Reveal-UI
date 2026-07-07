import CustomAxios from "../utility/customAxios"
import { apiUrls } from "../resources/api-constants";
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import axiosBaseQuery from '../utility/axiosBaseQuery';

export function getProcessTables(params) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', apiUrls.processTables)
        CustomAxios.get(apiUrls.processTables, { params: params }).then((response) => {
            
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


export function getScanResultByFile(params) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', apiUrls.processTables)
        
        // let temp = {
        //     email:email,
        //     password:password,
        // }
         const formData = new FormData();
        
        formData.append('email', params.email);
        formData.append('file', params.file); // For a file input
        formData.append('predictor', 'SVC'); // For a file input

        CustomAxios.post(apiUrls.getScanResultByFile, formData).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)


        });
    })
}


export function getProcessTablesSelected(dbName) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', dbName)
        CustomAxios.get(apiUrls.processTablesSelected,  { params: {db: dbName }  }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function getDbSchemdaTimeline(dbName) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.getDbSchemdaTimeline', dbName)
        CustomAxios.get(apiUrls.getDbSchemdaTimeline,  { params: {db: dbName }  }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function getDbSchemdaDrifts(dbName) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', dbName)
        CustomAxios.get(apiUrls.getDbSchemdaDrifts,  { params: {db: dbName }  }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function getDbSchemdaDriftMetrices(dbName) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', dbName)
        CustomAxios.get(apiUrls.getDbSchemdaDriftMetrices,  { params: {db: dbName }  }).then((response) => {
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function getCompareSchemaScan(params) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.getCompareSchemaScan', params)
        CustomAxios.get(apiUrls.getCompareSchemaScan,  { params: params  }).then((response) => {
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}



export function getDatabaseList() {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', apiUrls.processTables)
        CustomAxios.get(apiUrls.getDbList).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            // resolve( {
            //     data: {
            //         "project_id": "vibrant-castle-468113-t5",
            //         "result": [
            //             "testdb-cloud-one",
            //             "testcloud-ssms-one",
            //             "testcloud-ssms-one"
            //         ],
            //         "status": "success"
            //     }
            // })
            reject(error)
        });

    });
}

export function getMyDatabaseList() {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', apiUrls.processTables)
        CustomAxios.get(apiUrls.getMyDbList).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            
            reject(error)
        });

    });
}


export function getDatabaseLastScan() {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', apiUrls.processTables)
        CustomAxios.get(apiUrls.getDatabaseLastScan).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            // resolve( {
            //     data: {
            //         "project_id": "vibrant-castle-468113-t5",
            //         "result": [
            //             "testdb-cloud-one",
            //             "testcloud-ssms-one",
            //             "testcloud-ssms-one"
            //         ],
            //         "status": "success"
            //     }
            // })
            reject(error)
        });

    });
}


export function postLogin(email, password) {
    
    return new Promise((resolve, reject) => {
        
        let temp = {
            email:email,
            password:password,
        }
        CustomAxios.post(apiUrls.login, temp).then((response) => {
            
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


export function createUser(params) {
    
    return new Promise((resolve, reject) => {
        
       
        CustomAxios.post(apiUrls.createUser, params).then((response) => {
            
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



export function getDatabaseRequest(params) {
    
    return new Promise((resolve, reject) => {
        
       
        CustomAxios.post(apiUrls.getDatabaseRequestApi, params).then((response) => {
            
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

export function getListDbRequests(params) {
    
    return new Promise((resolve, reject) => {
        
       
        CustomAxios.post(apiUrls.getListDbRequestsUrl, params).then((response) => {
            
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
export function getRequestedDbPassword(params) {
    
    return new Promise((resolve, reject) => {
        
       
        CustomAxios.post(apiUrls.getRequestedDbPasswordUrl, params).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            // resolve( )
            // resolve({   
            //     'password' : 'hahahahaha'
            // })
            reject(error)
        });

    });
}


export function deleteUser(params) {
    
    return new Promise((resolve, reject) => {
        
       
       
        CustomAxios.post(apiUrls.deleteUser, params
        ).then((response) => {
            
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

export function updateUser(params) {
    
    return new Promise((resolve, reject) => {
        
       
        CustomAxios.put(apiUrls.updateUser, params).then((response) => {
            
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

export function getUsers() {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getUsers).then((response) => {
            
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


export function updateSensitivity (params) {
    
    return new Promise((resolve, reject) => {
        
       
       
        CustomAxios.post(apiUrls.updateSensitivity, params
        ).then((response) => {
            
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



export function getAudit() {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getAudit).then((response) => {
            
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

export function getDbAudit(params) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getDbAudit, {params:params}).then((response) => {
            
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

export function getPendingApprovels() {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.pendingApprovels).then((response) => {
            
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




export function updateMarkNonPii (params) {
    
    return new Promise((resolve, reject) => {
        
       
       
        CustomAxios.post(apiUrls.markNonPii, params
        ).then((response) => {
            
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


export function updatePiiSensitivity (params) {
    
    return new Promise((resolve, reject) => {
        
       
       
        CustomAxios.post(apiUrls.updatePiiSensitivity, params
        ).then((response) => {
            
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


export function approvearkNonPiiRequest (params) {
    
    return new Promise((resolve, reject) => {
        
       
       
        CustomAxios.post(apiUrls.approvearkNonPiiRequest, params
        ).then((response) => {
            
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


export function approveDbAccessRequest (params) {
    
    return new Promise((resolve, reject) => {
        
       
       
        CustomAxios.post(apiUrls.approveDbAccessRequest, params
        ).then((response) => {
            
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



export function postApproveSqlReviewRequest (params) {
    
    return new Promise((resolve, reject) => {
        
       
       
        CustomAxios.post(apiUrls.postApproveSqlReviewRequest, params
        ).then((response) => {
            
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


export function approveDmlQueryRequest (params) {
    
    return new Promise((resolve, reject) => {
        
       
       
        CustomAxios.post(apiUrls.approveDmlQueryRequest, params
        ).then((response) => {
            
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

export function executeDmlQueryRequest (params) {
    
    return new Promise((resolve, reject) => {
        
       
       
        CustomAxios.post(apiUrls.executeDmlQueryRequest, params
        ).then((response) => {
            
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

export function postApproveSchemaDriftRequest (params) {
    
    return new Promise((resolve, reject) => {
        
       
        CustomAxios.post(apiUrls.postApproveSSchemaDriftRequest, params
        ).then((response) => {
            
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








/* Auth functions start here */


export function getAccessTokenWithRefreshToken (params) {
    
    return new Promise((resolve, reject) => {
        
       
       
        CustomAxios.post(apiUrls.getAccessTokenWithRefreshTokenUrl, params
        ).then((response) => {
            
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


export function validateAccessToken (params) {
    
    return new Promise((resolve, reject) => {
        
       
       
        CustomAxios.post(apiUrls.getAccessTokenWithRefreshTokenUrl, params
        ).then((response) => {
            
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

export const dbListApi = createApi({
  reducerPath: 'dbListApi',
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    getDbList: builder.query({
      query: () => ({
        url: apiUrls.getMyDbList,
        method: 'get',
      }),
    }),
  }),
})



export function getMetadataTables(params ) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getMetadataTables,  { params: params }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function getTableSchema(params ) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getTableSchema,  { params: params }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}


export function getDbRishDashboardData(params ) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getDbRishDashboardData,  { params: params }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}


export function getMetadataTableSamples(params ) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getMetadataTableSamples,  { params: params }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}


export function getPreviewSchemaUpdate(params ) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.post(apiUrls.getPreviewSchemaUpdate, params).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function executeSql(params ) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.post(apiUrls.executeSql, params).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function getAllSecrets( ) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getAllSecrets).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function getSecretVersions(params) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getSecretVersions, { params: params }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        });
    })
}

export function addSecretVersion(params) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.post(apiUrls.addSecretVersion, params).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        });
    })
}

export function disableSecretVersion(params) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.post(apiUrls.disableSecretVersion, params).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        });
    })
}


export function getDataQualityResult(params ) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.post(apiUrls.getDataQualityResult, params).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function getMetadataSearch(params ) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getMetadataSearch,  { params: params }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}


export function getMetadataTableDetail(params) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getMetadataTableDetail,  { params: params  }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}


export function getMetadataColumnLineage(params) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getMetadataColumnLineage,  { params: params  }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export function getMetadataSync(dbName) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', dbName)
        CustomAxios.get(apiUrls.getMetadataSync,  { params: {db: dbName }  }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}



export function syncMetadata() {
    
    return new Promise((resolve, reject) => {
       
        
        let temp = {
            temp:'',
            
        }
        
        CustomAxios.post(apiUrls.syncMetadata, temp).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)


        });
    })
}


export function getSqlReview(params) {
    
    return new Promise((resolve, reject) => {
       
      
        CustomAxios.post(apiUrls.getSqlReview, params).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)


        });
    })
}


export function approveSqlLint(params) {
    
    return new Promise((resolve, reject) => {
       
      
        CustomAxios.post(apiUrls.approveSqlLint, params).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)


        });
    })
}



export function getSqlLintingFullDetailById(params) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables')
        CustomAxios.get(apiUrls.getSqlLintingFullDetailById, { params: params } ).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}


export function getSqlLintingList() {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables')
        CustomAxios.get(apiUrls.getSqlLintingList ).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}


export function getSqlLintDetail(params) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables')
        CustomAxios.get(apiUrls.getSqlLintDetail ,  { params: params } ).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}


export function getDataExplorerDatabases() {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables')
        CustomAxios.get(apiUrls.getDataExplorerDb).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
            reject(error)

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}

export const listJobs = () =>
    CustomAxios.get(apiUrls.jobs);

export const createJob = (data) =>
    CustomAxios.post(apiUrls.jobs, data);

export const updateJob = (job_id, data) =>
    CustomAxios.patch(`${apiUrls.jobs}/${job_id}`, data);

export const deleteJob = (job_id) =>
    CustomAxios.delete(`${apiUrls.jobs}/${job_id}`);
export const runJob = (jobId) => 
    CustomAxios.post(`${apiUrls.jobs}/${jobId}/run`);




export const { useGetDbListQuery } = dbListApi
