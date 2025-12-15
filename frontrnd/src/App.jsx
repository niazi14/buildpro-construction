  import React from "react";
  import { RouterProvider } from "react-router-dom"; // correct import
  import { router } from "./utils/routes";

  export default function App() {
    return <RouterProvider router={router} />;
  }
