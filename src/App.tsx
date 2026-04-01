import { RouterProvider } from "react-router-dom";
import { router } from "./routes/router";
import { AppDataProvider } from "./store/AppDataContext";

export default function App() {
  return (
    <AppDataProvider>
      <RouterProvider router={router} />
    </AppDataProvider>
  );
}
