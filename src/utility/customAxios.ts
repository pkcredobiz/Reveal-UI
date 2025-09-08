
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
        // let result1 = {
        //     "project_id": "vibrant-castle-468113-t5",
        //     "result": {
        //         "testcloud-mysql-one": {
        //             "Customers": [
        //                 [
        //                     "customer_id",
        //                     "int",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "full_name",
        //                     "varchar",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "contact_email",
        //                     "varchar",
        //                     "EMAIL"
        //                 ],
        //                 [
        //                     "contact_phone",
        //                     "varchar",
        //                     "PHONE"
        //                 ],
        //                 [
        //                     "shipping_address",
        //                     "varchar",
        //                     "PASSWORD_PIN_OTP"
        //                 ],
        //                 [
        //                     "registration_date",
        //                     "date",
        //                     "ADDRESS"
        //                 ]
        //             ],
        //             "Employees": [
        //                 [
        //                     "emp_name",
        //                     "varchar",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "emp_ssn",
        //                     "char",
        //                     "SSN_US"
        //                 ],
        //                 [
        //                     "emp_email",
        //                     "varchar",
        //                     "EMAIL"
        //                 ],
        //                 [
        //                     "joining_date",
        //                     "date",
        //                     "NIN_UK"
        //                 ]
        //             ],
        //             "MedicalRecords": [
        //                 [
        //                     "record_id",
        //                     "int",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "patient_name",
        //                     "varchar",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "patient_dob",
        //                     "date",
        //                     "DOB"
        //                 ],
        //                 [
        //                     "patient_email",
        //                     "varchar",
        //                     "EMAIL"
        //                 ],
        //                 [
        //                     "doctor_name",
        //                     "varchar",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "last_visit",
        //                     "timestamp",
        //                     "ADDRESS"
        //                 ]
        //             ],
        //             "Orders": [
        //                 [
        //                     "order_id",
        //                     "int",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "customer_id",
        //                     "int",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "product_name",
        //                     "varchar",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "order_date",
        //                     "timestamp",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "delivery_address",
        //                     "varchar",
        //                     "ADDRESS"
        //                 ]
        //             ],
        //             "Users": [
        //                 [
        //                     "user_id",
        //                     "int",
        //                     "USER_HANDLE"
        //                 ],
        //                 [
        //                     "first_name",
        //                     "varchar",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "last_name",
        //                     "varchar",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "email",
        //                     "varchar",
        //                     "EMAIL"
        //                 ],
        //                 [
        //                     "phone_number",
        //                     "varchar",
        //                     "PHONE"
        //                 ],
        //                 [
        //                     "is_active",
        //                     "tinyint",
        //                     "NRP"
        //                 ]
        //             ]
        //         },
        //         "testdb-cloud-one": {
        //             "customer_personal_info": [
        //                 [
        //                     "customer_id",
        //                     "integer",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "full_name",
        //                     "character varying",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "email_address",
        //                     "character varying",
        //                     "EMAIL"
        //                 ],
        //                 [
        //                     "phone_number",
        //                     "character varying",
        //                     "PHONE"
        //                 ],
        //                 [
        //                     "date_of_birth",
        //                     "date",
        //                     "DOB"
        //                 ],
        //                 [
        //                     "ssn",
        //                     "character varying",
        //                     "SSN_US"
        //                 ],
        //                 [
        //                     "address_line1",
        //                     "character varying",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "address_line2",
        //                     "character varying",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "city",
        //                     "character varying",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "country",
        //                     "character varying",
        //                     "ADDRESS"
        //                 ]
        //             ],
        //             "employee_records": [
        //                 [
        //                     "first_name",
        //                     "character varying",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "last_name",
        //                     "character varying",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "passport_number",
        //                     "character varying",
        //                     "PASSPORT"
        //                 ],
        //                 [
        //                     "contact_email",
        //                     "character varying",
        //                     "EMAIL"
        //                 ],
        //                 [
        //                     "mobile_number",
        //                     "character varying",
        //                     "PHONE"
        //                 ]
        //             ],
        //             "product_catalog": [
        //                 [
        //                     "product_name",
        //                     "character varying",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "quantity_in_stock",
        //                     "integer",
        //                     "ADDRESS"
        //                 ]
        //             ],
        //             "shipment_details": [
        //                 [
        //                     "order_id",
        //                     "integer",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "carrier_name",
        //                     "character varying",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "origin_location",
        //                     "character varying",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "destination_location",
        //                     "character varying",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "status",
        //                     "character varying",
        //                     "ADDRESS"
        //                 ],
        //                 [
        //                     "last_updated",
        //                     "timestamp without time zone",
        //                     "ADDRESS"
        //                 ]
        //             ],
        //             "user_login_activity": [
        //                 [
        //                     "login_id",
        //                     "integer",
        //                     "USER_HANDLE"
        //                 ],
        //                 [
        //                     "user_id",
        //                     "integer",
        //                     "USER_HANDLE"
        //                 ],
        //                 [
        //                     "username",
        //                     "character varying",
        //                     "NAME"
        //                 ],
        //                 [
        //                     "email",
        //                     "character varying",
        //                     "EMAIL"
        //                 ],
        //                 [
        //                     "ip_address",
        //                     "character varying",
        //                     "IP_ADDRESS"
        //                 ],
        //                 [
        //                     "session_token",
        //                     "character varying",
        //                     "COOKIE_SESSION"
        //                 ]
        //             ]
        //         }
        //     },
        //     "status": "success"
        // }

        let result = {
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
        }

        console.log('api error result', result)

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
