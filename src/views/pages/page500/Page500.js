import React from 'react'
import {
  CButton,
  CCol,
  CContainer,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilMagnifyingGlass } from '@coreui/icons'
import { useNavigate } from 'react-router-dom'

const Page500 = () => {

  const navigate = useNavigate()
  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6}>
            <span className="clearfix">
              <h1 className="float-start display-3 me-4">Unauthorize</h1>
              
              <p className="text-body-secondary float-start">
                You do not have access to this page. 
              </p>
            </span>
            <CButton color="info" onClick={()=> navigate('/')} >Home</CButton>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Page500
