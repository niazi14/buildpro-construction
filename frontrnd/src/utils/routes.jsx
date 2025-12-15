// // // // import { createBrowserRouter } from "react-router-dom";
// // // // // import Layout from "../components/Layout";
// // // // import Layout from "../components/Layout"
// // // // import Home from "../pages/Home";
// // // // import Services from "../pages/Services";
// // // // import Products from "../pages/Products";
// // // // import Rentals from "../pages/Rentals";
// // // // import Projects from "../pages/Projects";
// // // // import Contact from "../pages/Contact";
// // // // import AdminDashboard from "../pages/admin/Dashboard";
// // // // import Register from "../pages/Register";
// // // // import Login from "../pages/Login";


// // // // export const router = createBrowserRouter([
// // // //   {
// // // //     path: "/",
// // // //     element: <Layout />,
// // // //     children: [
// // // //       { index: true, element: <Home /> },
// // // //       { path: "services", element: <Services /> },
// // // //       { path: "products", element: <Products /> },
// // // //       { path: "rentals", element: <Rentals /> },
// // // //       { path: "projects", element: <Projects /> },
// // // //       { path: "contact", element: <Contact /> },
// // // //     ],
// // // //   },
// // // //   {
// // // //     path: "/register",
// // // //     element: <Register />,
// // // //   },
// // // //   {
// // // //     path: "/admin",
// // // //     element: <AdminDashboard />,
// // // //   },
// // // //   {
// // // //   path: "/login",
// // // //   element: <Login />,
// // // // }

// // // // ]);
// // // import { createBrowserRouter } from "react-router-dom";
// // // import Layout from "../components/Layout";

// // // import Home from "../pages/Home";
// // // import Services from "../pages/Services";
// // // import Products from "../pages/Products";
// // // import Rentals from "../pages/Rentals";
// // // import Projects from "../pages/Projects";
// // // import Contact from "../pages/Contact";

// // // import Register from "../pages/Register";
// // // import Login from "../pages/Login";

// // // import AdminDashboard from "../pages/admin/Dashboard";

// // // export const router = createBrowserRouter([
// // //   {
// // //     path: "/",
// // //     element: <Layout />,
// // //     errorElement: <h1 className="text-center text-red-600 mt-20">Page Not Found</h1>,
// // //     children: [
// // //       { index: true, element: <Home /> },
// // //       { path: "services", element: <Services /> },
// // //       { path: "products", element: <Products /> },
// // //       { path: "rentals", element: <Rentals /> },
// // //       { path: "projects", element: <Projects /> },
// // //       { path: "contact", element: <Contact /> },

// // //       // AUTH PAGES UNDER SAME LAYOUT
// // //       { path: "register", element: <Register /> },
// // //       { path: "login", element: <Login /> },
// // //     ],
// // //   },

// // //   // ADMIN OUTSIDE USER LAYOUT
// // //   {
// // //     path: "/admin",
// // //     element: <AdminDashboard />,
// // //   },
// // // ]);
// // import { createBrowserRouter } from "react-router-dom";
// // import Layout from "../components/Layout";

// // import Home from "../pages/Home";
// // import Services from "../pages/Services";
// // import Products from "../pages/Products";
// // import Rentals from "../pages/Rentals";
// // import Projects from "../pages/Projects";
// // import Contact from "../pages/Contact";

// // import Register from "../pages/Register";
// // import Login from "../pages/Login";

// // import AdminDashboard from "../pages/admin/Dashboard";

// // export const router = createBrowserRouter([
// //   {
// //     path: "/",
// //     element: <Layout />,
// //     errorElement: <h1 className="text-center text-red-600 mt-20">Page Not Found</h1>,
// //     children: [
// //       { index: true, element: <Home /> },
// //       { path: "services", element: <Services /> },
// //       { path: "products", element: <Products /> },
// //       { path: "rentals", element: <Rentals /> },
// //       { path: "projects", element: <Projects /> },
// //       { path: "contact", element: <Contact /> },
// //       { path: "register", element: <Register /> },
// //       { path: "login", element: <Login /> },
// //     ],
// //   },
// //   {
// //     path: "/admin",
// //     element: <AdminDashboard />,
// //     errorElement: <h1 className="text-center text-red-600 mt-20">Admin Page Not Found</h1>,
// //   },
// // ]);
// // import { createBrowserRouter } from "react-router-dom";
// // import Layout from "../components/Layout";

// // import Home from "../pages/Home";
// // import Services from "../pages/Services";
// // import Products from "../pages/Products";
// // import Rentals from "../pages/Rentals";
// // import Projects from "../pages/Projects";
// // import Contact from "../pages/Contact";

// // import Register from "../pages/Register";
// // import Login from "../pages/Login";

// // import AdminDashboard from "../pages/admin/Dashboard";
// // import ProtectedRoute from "../utils/ProtectedRoute";
// // import AdminRoute from "../utils/AdminRoute"; // <-- ADD THIS
// // import VerifyEmail from "../pages/VerifyEmail";


// // export const router = createBrowserRouter([
// //   {
// //     path: "/",
// //     element: <Layout />,
// //     errorElement: (
// //       <h1 className="text-center text-red-600 mt-20">Page Not Found</h1>
// //     ),

// //     children: [
// //       { index: true, element: <Home /> },

// //       // USER PROTECTED ROUTES
// //       {
// //         path: "services",
// //         element: (
// //           <ProtectedRoute>
// //             <Services />
// //           </ProtectedRoute>
// //         ),
// //       },
// //       {
// //         path: "products",
// //         element: (
// //           <ProtectedRoute>
// //             <Products />
// //           </ProtectedRoute>
// //         ),
// //       },
// //       {
// //         path: "rentals",
// //         element: (
// //           <ProtectedRoute>
// //             <Rentals />
// //           </ProtectedRoute>
// //         ),
// //       },
// //       {
// //         path: "projects",
// //         element: (
// //           <ProtectedRoute>
// //             <Projects />
// //           </ProtectedRoute>
// //         ),
// //       },

// //       // PUBLIC ROUTES
// //       { path: "contact", element: <Contact /> },
// //       { path: "register", element: <Register /> },
// //       { path: "login", element: <Login /> },
// //     ],
// //   },

// //   // ADMIN ONLY ROUTE
// //   {
// //     path: "/admin/dashboard",
// //     element: (
// //       <AdminRoute>
// //         <AdminDashboard />
// //       </AdminRoute>
// //     ),
// //   },
// // ]);
// import { createBrowserRouter } from "react-router-dom";
// import Layout from "../components/Layout";

// import Home from "../pages/Home";
// import Services from "../pages/Services";
// import Products from "../pages/Products";
// import Rentals from "../pages/Rentals";
// import Projects from "../pages/Projects";
// import Contact from "../pages/Contact";

// import Register from "../pages/Register";
// import Login from "../pages/Login";

// import AdminDashboard from "../pages/admin/Dashboard";
// import ProtectedRoute from "../utils/ProtectedRoute";
// import AdminRoute from "../utils/AdminRoute";
// import VerifyEmail from "../pages/VerifyEmail";

// export const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Layout />,
//     errorElement: (
//       <h1 className="text-center text-red-600 mt-20">Page Not Found</h1>
//     ),
//     children: [
//       { index: true, element: <Home /> },

//       // USER PROTECTED ROUTES
//       {
//         path: "services",
//         element: (
//           <ProtectedRoute>
//             <Services />
//           </ProtectedRoute>
//         ),
//       },
//       {
//         path: "products",
//         element: (
//           <ProtectedRoute>
//             <Products />
//           </ProtectedRoute>
//         ),
//       },
//       {
//         path: "rentals",
//         element: (
//           <ProtectedRoute>
//             <Rentals />
//           </ProtectedRoute>
//         ),
//       },
//       {
//         path: "projects",
//         element: (
//           <ProtectedRoute>
//             <Projects />
//           </ProtectedRoute>
//         ),
//       },

//       // PUBLIC ROUTES
//       { path: "contact", element: <Contact /> },
//       { path: "register", element: <Register /> },
//       { path: "login", element: <Login /> },
//       { path: "verify-email/:token", element: <VerifyEmail /> }, // Email verification
//     ],
//   },

//   // ADMIN ONLY ROUTE
//   {
//     path: "/admin/dashboard",
//     element: (
//       <AdminRoute>
//         <AdminDashboard />
//       </AdminRoute>
//     ),
//   },
// ]);
import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "../components/Layout";

import Home from "../pages/Home";
import Services from "../pages/Services";
import Products from "../pages/Products";
import Rentals from "../pages/Rentals";
import Projects from "../pages/Projects";
import Contact from "../pages/Contact";

import Register from "../pages/Register";
import Login from "../pages/Login";

import AdminDashboard from "../pages/admin/Dashboard";
import ProtectedRoute from "../utils/ProtectedRoute";
import AdminRoute from "../utils/AdminRoute";
import VerifyEmail from "../pages/VerifyEmail";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: (
      <h1 className="text-center text-red-600 mt-20">Page Not Found</h1>
    ),
    children: [
      { index: true, element: <Home /> },

      // USER PROTECTED ROUTES
      {
        path: "services",
        element: (
          <ProtectedRoute>
            <Services />
          </ProtectedRoute>
        ),
      },
      {
        path: "products",
        element: (
          <ProtectedRoute>
            <Products />
          </ProtectedRoute>
        ),
      },
      {
        path: "rentals",
        element: (
          <ProtectedRoute>
            <Rentals />
          </ProtectedRoute>
        ),
      },
      {
        path: "projects",
        element: (
          <ProtectedRoute>
            <Projects />
          </ProtectedRoute>
        ),
      },

      // PUBLIC ROUTES
      { path: "contact", element: <Contact /> },
      { path: "register", element: <Register /> },
      { path: "login", element: <Login /> },
      { path: "verify-email/:token", element: <VerifyEmail /> },
    ],
  },

  // ADMIN ONLY ROUTE
  {
    path: "/admin/dashboard",
    element: (
      <AdminRoute>
        <AdminDashboard />
      </AdminRoute>
    ),
  },

  // 🔥 FIX: redirect /admin → /admin/dashboard
  {
    path: "/admin",
    element: <Navigate to="/admin/dashboard" replace />,
  },
]);
