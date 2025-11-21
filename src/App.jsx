import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import LoanDashboard from './pages/LoanDashboard'
import Applicants from './pages/Applicants'
import UploadDocuments from './pages/UploadDocuments'
import Confirmation from './pages/Confirmation'
import AuthProvider from './context/AuthContext'
import Register from './pages/Register'

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/loans' element={<LoanDashboard/>}/>
        <Route path='/applicants/:loanId' element={<Applicants/>}/>
        <Route path='/upload/:applicantId' element={<UploadDocuments/>}/>
        <Route path='/confirm' element={<Confirmation/>}/>

      </Routes>
      </BrowserRouter>
   </AuthProvider>
  )
}

export default App
