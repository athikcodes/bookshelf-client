import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import RootLayouts from "../Layouts/RootLayouts";
import Home from "../Components/Home/Home";
import Bookshelf from "../Components/Bookshelf";
import AddBook from "../Components/AddBook";
import UpdateBook from "../Components/UpdateBook";
import MyBook from "../Components/MyBook";
import Profile from "../Components/Profile";
import SignIn from "../Components/SignInUp/SignIn";
import SignUp from "../Components/SignInUp/SignUp";
import BookDetailsPage from "../Components/BookDetailsPage";
import { AuthContext } from "../context/AuthContext";
import { use, useContext } from "react";
import BookDetailsWrapper from "../Components/BookDetailsWrapper";
import PrivateRoutes from "../Components/PrivateRoutes";
import NotFound from "../Components/NotFound";


const router = createBrowserRouter([
 

  {
    path: "/",
    element: <RootLayouts></RootLayouts>,
    children:[
        {
            index:true,
            element:<Home></Home>
        },
        {
            path:"/bookShelf",
            element:<PrivateRoutes>
                <Bookshelf></Bookshelf>
            </PrivateRoutes>
        },
        {
            path:'/bookDetails/:id',
            element:<BookDetailsWrapper></BookDetailsWrapper>
        },
        {
            path:"/addBook",
            element:<PrivateRoutes>
                    <AddBook></AddBook>
                    </PrivateRoutes>
        },
        {
            path: "/updateBook/:id",
            loader: ({ params }) =>
            fetch(`https://bookshelf-code-server.vercel.app/books/${params.id}`),

            element:<PrivateRoutes>
                <UpdateBook></UpdateBook>
            </PrivateRoutes>
        },

        {
            path:"/myBook",
            element:<PrivateRoutes>
                <MyBook></MyBook>
            </PrivateRoutes>
        },
        {
            path:"/profile",
            element:<PrivateRoutes>
                <Profile></Profile>
            </PrivateRoutes>
        },
        {
            path:"/signin",
            element:<SignIn></SignIn>
        },
        {
            path:"/signUp",
            element:<SignUp></SignUp>
        },
       {
        path:'*',
        element:<NotFound></NotFound>
       }
    ]
  },
]);


export default router;