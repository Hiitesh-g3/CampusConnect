import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import Signup from "./pages/Signup"
import Dashboard from './pages/Dashboard.jsx'
import VideoChatInterface from './pages/VideoChatInterface.jsx'
import Dash1 from './pages/Dash1.jsx'
import { DashboardNavigation } from './pages/DashboardNavigation.jsx'
import Connecting from "./pages/Connecting.jsx"
import StudentProfilePage from './pages/StudentProfilePage.jsx'
import { NotificationPanel } from './pages/NotificationPanel.jsx'
const router = createBrowserRouter([
  {
    path:'/',
    element: <App/>,
    children:
    [
      {
        path:'/',
        element:<Home/>,
      },
      {
        path:"/login",
        element:<Login/>,
      },
      {
        path:"/signup",
        element:<Signup/>
      },
      {
        path:"/dashboard",
        element:<Dashboard/>
      },
      {
        path:"/videochat",
        element:<VideoChatInterface/>
      },
      {
        path:"/dashnew",
        element:<Dash1/>
      },
      {
        path:"/dashnav",
        element:<DashboardNavigation/>
      }
      ,
      {
        path:"/videochat",
        element:<VideoChatInterface/>
      },
      {
        path:"/connecting",
        element:<Connecting/>
      },
      {
        path:"/profile",
        element:<StudentProfilePage/>
      },{
        path:"/notif",
        element:<NotificationPanel/>
      }
    ]
  }
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
