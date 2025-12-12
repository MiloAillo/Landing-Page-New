import { MainLayout } from "../pages/MainLayout";
import mainPageRoute from "./main-page/mainPageRoute";

const routes =  {
    path: "/",
    element: <MainLayout />,
    children: [
        mainPageRoute
    ]
}

export default routes