import React from 'react'
import NewHeader from './layout/NewHeader'
import Footer from './layout/Footer'
import { Outlet } from 'react-router-dom';

const MainLayOut = () => {
  return (
    <>
      {/* <Hadear /> */}
      <NewHeader />
      <Outlet />
      <Footer />
    </>
  );
}

export default MainLayOut