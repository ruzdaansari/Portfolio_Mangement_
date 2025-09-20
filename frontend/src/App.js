import React from "react";
import { BrowserRouter as Router, Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from "react-router-dom";
import BlogList, { blogLoader } from "./components/BlogList";
import Portfolio from "./components/Portfolio";
import "./App.css";
import RootLayout from "./layout/RootLayout";
import BlogDetails, { blogDetaisLoader } from "./components/BlogDetails";
import BlogLayout from "./layout/BlogLayout";
import ErrorPage from "./components/ErrorPage";

export default function App() {
   const router = createBrowserRouter(
    createRoutesFromElements(
    <Route path='/' element={<RootLayout />} errorElement={<ErrorPage />}>
     {/* <Route path="/" element={<BlogLayout />}> */}
     <Route index element={<BlogList />} loader={blogLoader}/>
     <Route path=":id" element={<BlogDetails />} loader={blogDetaisLoader}/>
     {/* </Route> */}
     <Route path="/portfolio" element={<Portfolio />} />
    </Route>
    )
  )
  return (
    <RouterProvider router={router}></RouterProvider>
  );
}
