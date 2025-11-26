import  {useEffect} from "react"
import { Navigate, useNavigate } from "react-router-dom"
import { getLoginStatus,  getLoginUser} from '../store/authReducer' 
import {useAppSelector} from '../store/hooks'

export const AuthMiddleware = (props) => { 
    
    const navigation = useNavigate()
    const loginStatus = useAppSelector(getLoginStatus);

    console.log('props',props)
    

    const user = useAppSelector(getLoginUser);
    console.log('user',user)
    const isAuthorized = props.roles.includes(user?.role);
    console.log('isAuthorized',isAuthorized)

    useEffect(() => {
     
    }, [])

    //const nav = useNavigate()
    const { children, redirect = '/500', path } = props; 

    const hasAccess = () => {
        //let status = false;
       
        
        if(!loginStatus)
        {

          
          return false
        }
         if(!isAuthorized)
        {

          return false
          
        
        }

        return true

       
    }


    useEffect(() => {
     
    }, [loginStatus])

    if(loginStatus === undefined)
    {
      return ""
    }
   
    if(!loginStatus)
    {
      
      return (<Navigate to={redirect} replace />)
    }
    else if (!hasAccess()) {
      //alert('2')
      console.log('fdsfs' )
      return (<Navigate to={redirect} replace />)
    }
    else {
      //alert('3')
      
      return children;
    }
    //return children;
 };