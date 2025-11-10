import CustomAxios from "../utility/customAxios"
import { apiUrls } from "../resources/api-constants";


export function getProcessTables(params) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', apiUrls.processTables)
        CustomAxios.get(apiUrls.processTables, { params: params }).then((response) => {
            
            resolve(response)
             //setPost(response.data);
        })
        .catch((error) => {
            console.log('errorApiTest', error)
             resolve(
                 {
            "project_id": "vibrant-castle-468113-t5",
            "result": {
                "testdb-cloud-one@$postgresql": {
                    "customer_personal_info": [
                        {
                            "application_name": "",
                            "column_name": "full_name",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:29.552534+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "NAME",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "email_address",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:29.600588+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "EMAIL",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "phone_number",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:29.722935+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.95,
                            "pii_status": "Yes",
                            "pii_type": "PHONE",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "date_of_birth",
                            "data_type": "date",
                            "date_added_on": "2025-09-08T20:53:30.023849+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.95,
                            "pii_status": "Yes",
                            "pii_type": "DOB",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "ssn",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.075971+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.95,
                            "pii_status": "Yes",
                            "pii_type": "SSN_US",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "address_line1",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.143944+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "city",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.258323+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "country",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.316114+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "customer_personal_info"
                        }
                    ],
                    "employee_records": [
                        {
                            "application_name": "",
                            "column_name": "first_name",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.378732+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "NAME",
                            "table_name": "employee_records"
                        },
                        {
                            "application_name": "",
                            "column_name": "last_name",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.435717+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "NAME",
                            "table_name": "employee_records"
                        },
                        {
                            "application_name": "",
                            "column_name": "passport_number",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.493090+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.95,
                            "pii_status": "Yes",
                            "pii_type": "PASSPORT",
                            "table_name": "employee_records"
                        },
                        {
                            "application_name": "",
                            "column_name": "contact_email",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.545436+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "EMAIL",
                            "table_name": "employee_records"
                        }
                    ],
                    "product_catalog": [
                        {
                            "application_name": "",
                            "column_name": "product_name",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.736225+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "NAME",
                            "table_name": "product_catalog"
                        }
                    ],
                    "shipment_details": [
                        {
                            "application_name": "",
                            "column_name": "order_id",
                            "data_type": "integer",
                            "date_added_on": "2025-09-08T20:53:30.930843+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "shipment_details"
                        },
                        {
                            "application_name": "",
                            "column_name": "origin_location",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.103023+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "shipment_details"
                        },
                        {
                            "application_name": "",
                            "column_name": "destination_location",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.152628+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "shipment_details"
                        },
                        {
                            "application_name": "",
                            "column_name": "status",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.200035+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "shipment_details"
                        },
                        {
                            "application_name": "",
                            "column_name": "last_updated",
                            "data_type": "timestamp without time zone",
                            "date_added_on": "2025-09-08T20:53:31.265524+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "shipment_details"
                        }
                    ],
                    "user_login_activity": [
                        {
                            "application_name": "",
                            "column_name": "username",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.497575+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "NAME",
                            "table_name": "user_login_activity"
                        },
                        {
                            "application_name": "",
                            "column_name": "email",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.544695+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "EMAIL",
                            "table_name": "user_login_activity"
                        },
                        {
                            "application_name": "",
                            "column_name": "ip_address",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.592984+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "IP_ADDRESS",
                            "table_name": "user_login_activity"
                        },
                        {
                            "application_name": "",
                            "column_name": "session_token",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.673376+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.8,
                            "pii_status": "Yes",
                            "pii_type": "COOKIE_SESSION",
                            "table_name": "user_login_activity"
                        }
                    ]
                }
            },
            "status": "success"
            })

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
             resolve(
                 {
            "project_id": "vibrant-castle-468113-t5",
            "result": {
                "testdb-cloud-one@$postgresql": {
                    "customer_personal_info": [
                        {
                            "application_name": "",
                            "column_name": "full_name",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:29.552534+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "NAME",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "email_address",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:29.600588+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "EMAIL",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "phone_number",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:29.722935+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.95,
                            "pii_status": "Yes",
                            "pii_type": "PHONE",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "date_of_birth",
                            "data_type": "date",
                            "date_added_on": "2025-09-08T20:53:30.023849+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.95,
                            "pii_status": "Yes",
                            "pii_type": "DOB",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "ssn",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.075971+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.95,
                            "pii_status": "Yes",
                            "pii_type": "SSN_US",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "address_line1",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.143944+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "city",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.258323+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "customer_personal_info"
                        },
                        {
                            "application_name": "",
                            "column_name": "country",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.316114+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "customer_personal_info"
                        }
                    ],
                    "employee_records": [
                        {
                            "application_name": "",
                            "column_name": "first_name",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.378732+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "NAME",
                            "table_name": "employee_records"
                        },
                        {
                            "application_name": "",
                            "column_name": "last_name",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.435717+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "NAME",
                            "table_name": "employee_records"
                        },
                        {
                            "application_name": "",
                            "column_name": "passport_number",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.493090+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.95,
                            "pii_status": "Yes",
                            "pii_type": "PASSPORT",
                            "table_name": "employee_records"
                        },
                        {
                            "application_name": "",
                            "column_name": "contact_email",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.545436+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "EMAIL",
                            "table_name": "employee_records"
                        }
                    ],
                    "product_catalog": [
                        {
                            "application_name": "",
                            "column_name": "product_name",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:30.736225+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "NAME",
                            "table_name": "product_catalog"
                        }
                    ],
                    "shipment_details": [
                        {
                            "application_name": "",
                            "column_name": "order_id",
                            "data_type": "integer",
                            "date_added_on": "2025-09-08T20:53:30.930843+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "shipment_details"
                        },
                        {
                            "application_name": "",
                            "column_name": "origin_location",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.103023+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "shipment_details"
                        },
                        {
                            "application_name": "",
                            "column_name": "destination_location",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.152628+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "shipment_details"
                        },
                        {
                            "application_name": "",
                            "column_name": "status",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.200035+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "shipment_details"
                        },
                        {
                            "application_name": "",
                            "column_name": "last_updated",
                            "data_type": "timestamp without time zone",
                            "date_added_on": "2025-09-08T20:53:31.265524+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "ADDRESS",
                            "table_name": "shipment_details"
                        }
                    ],
                    "user_login_activity": [
                        {
                            "application_name": "",
                            "column_name": "username",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.497575+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "NAME",
                            "table_name": "user_login_activity"
                        },
                        {
                            "application_name": "",
                            "column_name": "email",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.544695+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "EMAIL",
                            "table_name": "user_login_activity"
                        },
                        {
                            "application_name": "",
                            "column_name": "ip_address",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.592984+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.9,
                            "pii_status": "Yes",
                            "pii_type": "IP_ADDRESS",
                            "table_name": "user_login_activity"
                        },
                        {
                            "application_name": "",
                            "column_name": "session_token",
                            "data_type": "character varying",
                            "date_added_on": "2025-09-08T20:53:31.673376+00:00",
                            "db_name": "testdb-cloud-one@$postgresql",
                            "pii_prediction": 0.8,
                            "pii_status": "Yes",
                            "pii_type": "COOKIE_SESSION",
                            "table_name": "user_login_activity"
                        }
                    ]
                }
            },
            "status": "success"
            })

        // console.log('api error result', result)

        // return result;
        //     reject(error)
        // });

        });
    })
}


export function getDatabaseList(email) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', apiUrls.processTables)
        CustomAxios.get(apiUrls.getDbList, { params: {email: email }}).then((response) => {
            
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


export function getDatabaseLastScan(email) {
    
    return new Promise((resolve, reject) => {
        console.log('apiUrls.processTables', apiUrls.processTables)
        CustomAxios.get(apiUrls.getDatabaseLastScan, { params: {email: email }}).then((response) => {
            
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



export function getAudit(email) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.getAudit, { params: {admin_email: email } }).then((response) => {
            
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

export function getPendingApprovels(email) {
    
    return new Promise((resolve, reject) => {
        
        CustomAxios.get(apiUrls.pendingApprovels, { params: {email: email } }).then((response) => {
            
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