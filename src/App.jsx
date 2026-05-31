import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useGetPostsQuery } from './features/usersApi';
import Read from './components/read';
import Header from './components/Header'
import { createBrowserRouter, Outlet } from 'react-router-dom';
import Create from './components/create';
import { Provider } from 'react-redux';
import { store } from '../store.js';
export const router=createBrowserRouter([
  {
      path:"/",
      element:<App />,
      children:[
        {path:"/",element:<Read />},
        {path:"/create",element:<Create />},
        {path:"/edit/:id",element:<Create />}
      ]


  }
])
function App() {
 
 
  return (
    <>
      <Provider store={store}>
      <Header/>
      <Outlet/>
      </Provider>
    </>
  )
}

export default App
