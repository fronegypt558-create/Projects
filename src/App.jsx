import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home';
import Profile from './components/Profile/Profile';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import NotFound from './components/NotFound/NotFound';
import ProtectedRoutes from './components/ProtectedRoutes/ProtectedRoutes';
import ProtectedAuth from './components/ProtectedAuth/ProtectedAuth';
import PostsDetails from './components/PostsDetails/PostsDetails';
import { ReactQueryDevtools } from './../node_modules/@tanstack/react-query-devtools/src/index';
function App() {

  const Routes = createBrowserRouter([
    {path:'', element: <Layout/>, children:[
      {index:true, element: <ProtectedRoutes><Home/></ProtectedRoutes>},
      {path:'profile/:id', element: <ProtectedRoutes><Profile/></ProtectedRoutes>},
      {path:'posts-details/:id', element: <ProtectedRoutes><PostsDetails/></ProtectedRoutes>},
      {path:'login', element: <ProtectedAuth><Login/></ProtectedAuth>},
      {path:'register', element: <ProtectedAuth><Register/></ProtectedAuth>},
      {path:'*', element: <NotFound/>},
    ]}
  ])

  return (
    <>
    <RouterProvider router={Routes}></RouterProvider>
    <ReactQueryDevtools/>
    </>
  )
}

export default App
