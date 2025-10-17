import {createBrowserRouter, RouterProvider} from "react-router-dom";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

function App() {

    const router = createBrowserRouter([
        {
            path: "/",
            element: <Home/>,
        }, {
            path: "/about",
            element: <About/>,
        }
    ]);

    const client = new QueryClient();

    return <QueryClientProvider client={client}>
        <RouterProvider router={router}>

        </RouterProvider>
    </QueryClientProvider>
}

export default App
