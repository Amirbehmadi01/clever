import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import ChecklistPage from "./pages/ChecklistPages";
import PreviousChecklists from "./pages/PreviousChecklists";
import ChecklistView from "./pages/ChecklistView";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/checklist/:type",
    element: <ChecklistPage />,
  },
  {
    path: "/checklist/:type/previous",
    element: <PreviousChecklists />,
  },
  {
    path: "/checklist-view",
    element: <ChecklistView />,
  },
]);

export default router;