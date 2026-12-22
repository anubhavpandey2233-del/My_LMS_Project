import { useState } from 'react'
import Layout from './admin/component/layout/Layout'
import { Route, Routes } from 'react-router'
import UserRoutes from './routes/UserRoutes'
import AdminRoutes from './routes/AdminRoutes'
import { Provider } from 'react-redux'
import { store } from './redux/store'
import { ThemeProvider } from './context/reducer/ThemeContext'
import { SnackbarProvider } from 'notistack'
import Alert from './container/Alert/Alert'

function App() {


  return (

    <SnackbarProvider>
      <ThemeProvider>
        <Provider store={store}>

        <Alert/>
    
          <Routes>
            <Route path='/*' element={<UserRoutes />} />
            <Route path='/admin/*' element={<AdminRoutes />} />
          </Routes>


        </Provider>
      </ThemeProvider>
    </SnackbarProvider>
  )
}

export default App
