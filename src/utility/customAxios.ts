
import axios from 'axios'
// import {API_STATUS_SUCCESS, API_STATUS_ERROR} from '../resources/project-constants'
// import { lsKeys } from '../authentication/constants'


const CustomAxios = axios.create()



CustomAxios.interceptors.response.use(


    (response) => {

        console.log('response', response)

        return response

        // let result:any  = {
        //     data: '',
        //     status: API_STATUS_ERROR,
        //     message: ''
        // };

        // if(response.data && response.data.responseStatus)
        // {

        //     if(response.data.responseStatus.code === API_STATUS_SUCCESS && response.data.responseStatus.data){
        //         //alert('hahaha')
        //         result = {
        //             data: response.data.responseStatus.data,
        //             status: response.data.responseStatus.code,
        //             message: response.data.responseStatus.description
        //         }
        //         return result;
        //     }

        //     else if(response.data.responseStatus.code === API_STATUS_SUCCESS)
        //     {
        //         result = {
        //             data: response.data.data,
        //             status: response.data.responseStatus.code,
        //             message: response.data.responseStatus.description
        //         }
        //         return result
        //     }
        //     else if(response.data.responseStatus.code === API_STATUS_ERROR)
        //     {
        //         result = {
        //             data: response.data.data,
        //             status: response.data.responseStatus.code,
        //             message: response.data.responseStatus.description
        //         }
        //         return Promise.reject(result)
        //     }
        //     else if(response.data.responseStatus.code === 401) // email reset password error
        //     {
        //         // alert('')
        //         result = {
        //             data: response.data.responseStatus,
        //             status: response.data.responseStatus.code,
        //             // message: response.data.responseStatus.description
        //         }
        //         return Promise.resolve(result)
        //     }
        //     else if(response.data.responseStatus.code === 503) // User id exists error
        //     {
        //         // alert('')
        //         result = {
        //             data: response.data.responseStatus,
        //             status: response.data.responseStatus.code,
        //             // message: response.data.responseStatus.description
        //         }
        //         return Promise.reject(result)
        //     }

        // }
        // else {

        //     result.data = response.data
        //     result.status = API_STATUS_SUCCESS

        //     return result
        // }


        //return Promise.reject(result)

    },
    (error) => {
        console.log('api error', error)
        let result = {
            "project_id": "vibrant-castle-468113-t5",
            "result": {
                "testcloud-mysql-one": {
                    "Customers": [
                        [
                            "customer_id",
                            "int",
                            "ADDRESS"
                        ],
                        [
                            "full_name",
                            "varchar",
                            "NAME"
                        ],
                        [
                            "contact_email",
                            "varchar",
                            "EMAIL"
                        ],
                        [
                            "contact_phone",
                            "varchar",
                            "PHONE"
                        ],
                        [
                            "shipping_address",
                            "varchar",
                            "PASSWORD_PIN_OTP"
                        ],
                        [
                            "registration_date",
                            "date",
                            "ADDRESS"
                        ]
                    ],
                    "Employees": [
                        [
                            "emp_name",
                            "varchar",
                            "NAME"
                        ],
                        [
                            "emp_ssn",
                            "char",
                            "SSN_US"
                        ],
                        [
                            "emp_email",
                            "varchar",
                            "EMAIL"
                        ],
                        [
                            "joining_date",
                            "date",
                            "NIN_UK"
                        ]
                    ],
                    "MedicalRecords": [
                        [
                            "record_id",
                            "int",
                            "ADDRESS"
                        ],
                        [
                            "patient_name",
                            "varchar",
                            "NAME"
                        ],
                        [
                            "patient_dob",
                            "date",
                            "DOB"
                        ],
                        [
                            "patient_email",
                            "varchar",
                            "EMAIL"
                        ],
                        [
                            "doctor_name",
                            "varchar",
                            "NAME"
                        ],
                        [
                            "last_visit",
                            "timestamp",
                            "ADDRESS"
                        ]
                    ],
                    "Orders": [
                        [
                            "order_id",
                            "int",
                            "ADDRESS"
                        ],
                        [
                            "customer_id",
                            "int",
                            "ADDRESS"
                        ],
                        [
                            "product_name",
                            "varchar",
                            "NAME"
                        ],
                        [
                            "order_date",
                            "timestamp",
                            "ADDRESS"
                        ],
                        [
                            "delivery_address",
                            "varchar",
                            "ADDRESS"
                        ]
                    ],
                    "Users": [
                        [
                            "user_id",
                            "int",
                            "USER_HANDLE"
                        ],
                        [
                            "first_name",
                            "varchar",
                            "NAME"
                        ],
                        [
                            "last_name",
                            "varchar",
                            "NAME"
                        ],
                        [
                            "email",
                            "varchar",
                            "EMAIL"
                        ],
                        [
                            "phone_number",
                            "varchar",
                            "PHONE"
                        ],
                        [
                            "is_active",
                            "tinyint",
                            "NRP"
                        ]
                    ]
                },
                "testdb-cloud-one": {
                    "customer_personal_info": [
                        [
                            "customer_id",
                            "integer",
                            "ADDRESS"
                        ],
                        [
                            "full_name",
                            "character varying",
                            "NAME"
                        ],
                        [
                            "email_address",
                            "character varying",
                            "EMAIL"
                        ],
                        [
                            "phone_number",
                            "character varying",
                            "PHONE"
                        ],
                        [
                            "date_of_birth",
                            "date",
                            "DOB"
                        ],
                        [
                            "ssn",
                            "character varying",
                            "SSN_US"
                        ],
                        [
                            "address_line1",
                            "character varying",
                            "ADDRESS"
                        ],
                        [
                            "address_line2",
                            "character varying",
                            "ADDRESS"
                        ],
                        [
                            "city",
                            "character varying",
                            "ADDRESS"
                        ],
                        [
                            "country",
                            "character varying",
                            "ADDRESS"
                        ]
                    ],
                    "employee_records": [
                        [
                            "first_name",
                            "character varying",
                            "NAME"
                        ],
                        [
                            "last_name",
                            "character varying",
                            "NAME"
                        ],
                        [
                            "passport_number",
                            "character varying",
                            "PASSPORT"
                        ],
                        [
                            "contact_email",
                            "character varying",
                            "EMAIL"
                        ],
                        [
                            "mobile_number",
                            "character varying",
                            "PHONE"
                        ]
                    ],
                    "product_catalog": [
                        [
                            "product_name",
                            "character varying",
                            "NAME"
                        ],
                        [
                            "quantity_in_stock",
                            "integer",
                            "ADDRESS"
                        ]
                    ],
                    "shipment_details": [
                        [
                            "order_id",
                            "integer",
                            "ADDRESS"
                        ],
                        [
                            "carrier_name",
                            "character varying",
                            "NAME"
                        ],
                        [
                            "origin_location",
                            "character varying",
                            "ADDRESS"
                        ],
                        [
                            "destination_location",
                            "character varying",
                            "ADDRESS"
                        ],
                        [
                            "status",
                            "character varying",
                            "ADDRESS"
                        ],
                        [
                            "last_updated",
                            "timestamp without time zone",
                            "ADDRESS"
                        ]
                    ],
                    "user_login_activity": [
                        [
                            "login_id",
                            "integer",
                            "USER_HANDLE"
                        ],
                        [
                            "user_id",
                            "integer",
                            "USER_HANDLE"
                        ],
                        [
                            "username",
                            "character varying",
                            "NAME"
                        ],
                        [
                            "email",
                            "character varying",
                            "EMAIL"
                        ],
                        [
                            "ip_address",
                            "character varying",
                            "IP_ADDRESS"
                        ],
                        [
                            "session_token",
                            "character varying",
                            "COOKIE_SESSION"
                        ]
                    ]
                }
            },
            "status": "success"
        }

        return result;
    }
)




CustomAxios.interceptors.request.use(
    config => {

        // const token = localStorage.getItem(lsKeys.accessToken)
        // const pfToken = localStorage.getItem(lsKeys.pfToken)
        // config.headers.Authorization = (token != null && token != '' &&  token != undefined && token )? 'Bearer ' + token : '';
        // config.headers.pfToken = (pfToken != null && pfToken != '' &&  pfToken != undefined && pfToken )? '' + pfToken : '';

        return config;
    },
    (error) => {
        return Promise.reject(error)
    }
)

export default CustomAxios
