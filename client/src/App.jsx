import { useState } from 'react'
import { ToastContainer } from 'react-toastify';
import {BrowserRouter as Router , Routes , Route} from "react-router-dom"
import JoinScreen from './pages/JoinScreen'
import ChatScreen from './pages/ChatScreen'
import { VerifyUser } from './utils/VerifyUser';

function App() {

  return (
  <>
  <Router>
    <Routes>
      <Route path='/' element={<JoinScreen/>} />
      <Route element={<VerifyUser/>}>
      <Route path='/chat' element={<ChatScreen/>}/>
      </Route>
    </Routes>
  </Router>
  <ToastContainer/>
  </>
  )
}

export default App
