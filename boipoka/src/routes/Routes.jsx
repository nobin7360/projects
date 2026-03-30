import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../pages/root/Root';
import ErrorPage from '../pages/errorPage/ErrorPage';
import home from '../pages/home/home';
import About from '../pages/about/About';
import BookDetail from '../pages/bookDetail/BookDetail';
import BookRead from '../pages/bookRead/BookRead';
import ReadList from '../components/readList/ReadList';
export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
        {
            index:true,
            loader:()=>fetch('booksData.json'),
            path:"/",
            Component:home
        },
        {
            path:"/about",
            Component:About
        },
        {
          path:"/readList",
          loader:()=>fetch('booksData.json'),
          Component:ReadList
        },
        {
            path:"/bookDetail/:id",
            loader:()=>fetch('booksData.json'),
            Component:BookDetail
        },
    ]
  },
]);