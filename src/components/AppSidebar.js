import React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  CCloseButton,
  CSidebar,
  CSidebarBrand,
  CSidebarFooter,
  CSidebarHeader,
  CSidebarToggler,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'

import { AppSidebarNav } from './AppSidebarNav'

import { logo } from 'src/assets/brand/logo'
import { sygnet } from 'src/assets/brand/sygnet'
import styled from 'styled-components';
// sidebar nav config
import navigation from '../_nav'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { getSidebarShow, setSiderbarShow } from '../store/appReducer'

const LogoText = styled.div`
     font-family: 'Montserrat', sans-serif; /* Example font */
  font-size: 2em;
  font-weight: 700;
  color: #26667F;
  letter-spacing: 2px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
`

const AppSidebar = () => {
  const dispatch = useAppDispatch()
  const unfoldable = useSelector((state) => state.sidebarUnfoldable)
  const sidebarShow = useAppSelector(getSidebarShow)
  console.log('sidebarShow', sidebarShow)
  return (
    <CSidebar
      className="border-end"
      colorScheme="dark"
      position="fixed"
      unfoldable={unfoldable}
      visible={sidebarShow}
      onVisibleChange={(visible) => {
        dispatch(() => setSiderbarShow())
      }}
    >
      <CSidebarHeader className="border-bottom">
        
          <LogoText>REVEAL</LogoText>
        
        <CCloseButton
          className="d-lg-none"
          dark
          onClick={() => dispatch(setSiderbarShow())}
        />
      </CSidebarHeader>
      <AppSidebarNav items={navigation} />
      <CSidebarFooter className="border-top d-none d-lg-flex">
        <CSidebarToggler
          onClick={() => dispatch(setSiderbarShow())}
        />
      </CSidebarFooter>
    </CSidebar>
  )
}

export default React.memo(AppSidebar)
