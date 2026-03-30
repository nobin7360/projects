import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './components/root/Root.jsx';
import Home from './components/home/Home.jsx';
import Moblie from './components/mobile/Moblie.jsx';
import Laptops from './components/laptops/Laptops.jsx';
import Users from './components/users/Users.jsx';
import User2 from './components/user2/User2.jsx';
import UserDetails from './components/userDetails/UserDetails.jsx';
import Posts from './components/posts/Posts.jsx';
import PostDetail from './components/postDetail/PostDetail.jsx';

const userdata=fetch('https://jsonplaceholder.typicode.com/users').then(res=>res.json())
const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
      {index:true,Component:Home},
      {path:"mobile",Component:Moblie},
      {path:"laptops",Component:Laptops},
      {
        path:"users",
        loader:()=>fetch('https://jsonplaceholder.typicode.com/users'),
        Component:Users
      },
      {
        path:"users2",
        element:<Suspense fallback={<div>Loading...</div>}>
          <User2 userdata={userdata}></User2>
        </Suspense>
      },
      {
        path:"users/:userId",
        loader:({params})=>fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component:UserDetails
      },
      {
        path:"posts",
        loader:()=>fetch('https://jsonplaceholder.typicode.com/posts'),
        Component:Posts
      },
      {
        path:"posts/:postId",
        loader:({params})=>fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component:PostDetail
      },
      {
        path:"*",
        element:<div>404 not found</div>
      }
    ]
  },
  {
    path:"about",
    element:<div>this is my home</div>
  },
  {
    path:"/faq",
    element:<div>Hello my friend</div>
  },
  {
    path:"/app",
    Component:App
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    
  </StrictMode>,
)
