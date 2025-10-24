
import axios from 'axios'
// import {API_STATUS_SUCCESS, API_STATUS_ERROR} from '../resources/project-constants'
// import { lsKeys } from '../authentication/constants'


const CustomAxios = axios.create()



CustomAxios.interceptors.response.use(


    (response) => {

        console.log('response', response)

        return response

        

        //return Promise.reject(result)

    },
    (error) => {
        console.log('api error', error)
        

        return Promise.reject(error)
    }
)




CustomAxios.interceptors.request.use(
    config => {
        //  config.headers['Content-Type'] = 'application/json';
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
