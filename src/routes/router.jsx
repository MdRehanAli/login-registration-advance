import { createBrowserRouter } from "react-router";
import Home from "../components/Home/Home";
import Root from "../layout/Root";
import Login from "../components/Login/Login";
import Register from "../Register/Register";

const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: 'login',
                Component: Login,
            },
            {
                path: 'register',
                Component: Register
            },
        ]
    }
]);

export default router;