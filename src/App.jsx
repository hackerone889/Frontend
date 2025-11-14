import { RouterProvider } from "react-router-dom";
import "./App.css";
import router from "./routers";
import { Toaster } from "sonner";
function App() {
  return (
    <>
      <Toaster richColors position="top-center" />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
