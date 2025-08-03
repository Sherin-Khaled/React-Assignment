import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Home'
import About from './about'
import Portfolio from './Portfolio'
import Contact from './contact'
import Layout from './Layout'
import Notfound from './Notfound'


export default function App() {


  

  const routes = createBrowserRouter([
    {
      path: '/',
      element:<Layout></Layout>,
      children: [
       
       {index: true,element:<Home></Home>},
       {path: '/about',element:<About></About>},
       {path: '/portfolio',element:<Portfolio></Portfolio>},
       {path: '/contact',element:<Contact></Contact>},
       {path: '*',element: <Notfound></Notfound>}     /** this * means: any something else */
       
    ]}
  ])

  return (
    <div>
    
      <RouterProvider router={routes}></RouterProvider>
    
      
      
    </div>
  )
}

