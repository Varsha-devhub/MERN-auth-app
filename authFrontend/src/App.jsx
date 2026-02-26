import { Routes,Route } from 'react-router-dom';
import MainLayout from "./layouts/MainLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';



import './App.css'

function App() {
  

  return (
    <>
      <div>
       
          <Routes>
            <Route path='/' element={<MainLayout/>}>
              <Route index element={
               < PublicRoute>
                <Login/>
                </PublicRoute>
                }/>
              <Route path='register' element={
                <PublicRoute>
                <Register/>
                </PublicRoute>
                }/>
              <Route path='dashboard' element={
                <ProtectedRoute>
                <Dashboard/>
                </ProtectedRoute>
                }/>

            </Route>
          </Routes>
       
      </div>
      
    </>
  )
}

export default App
