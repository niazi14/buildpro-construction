// // // // // // // // // import React, { useState } from "react";
// // // // // // // // // import axios from "axios";
// // // // // // // // // import { useNavigate } from "react-router-dom";

// // // // // // // // // const Login = () => {
// // // // // // // // //   const navigate = useNavigate();

// // // // // // // // //   const [email, setEmail] = useState("");
// // // // // // // // //   const [password, setPassword] = useState("");
// // // // // // // // //   const [loading, setLoading] = useState(false);
// // // // // // // // //   const [error, setError] = useState("");

// // // // // // // // //   const handleLogin = async (e) => {
// // // // // // // // //     e.preventDefault();
// // // // // // // // //     setLoading(true);
// // // // // // // // //     setError("");

// // // // // // // // //     try {
// // // // // // // // //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// // // // // // // // //         email,
// // // // // // // // //         password,
// // // // // // // // //       });

// // // // // // // // //       // Save token
// // // // // // // // //       localStorage.setItem("token", res.data.token);

// // // // // // // // //       // Redirect to dashboard
// // // // // // // // //       navigate("/admin");
// // // // // // // // //     } catch (err) {
// // // // // // // // //       setError(err.response?.data?.message || "Login failed");
// // // // // // // // //     }

// // // // // // // // //     setLoading(false);
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
// // // // // // // // //       <div className="w-full max-w-md bg-white shadow-lg p-8 rounded-xl">

// // // // // // // // //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
// // // // // // // // //           Login
// // // // // // // // //         </h2>

// // // // // // // // //         {error && (
// // // // // // // // //           <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center">
// // // // // // // // //             {error}
// // // // // // // // //           </div>
// // // // // // // // //         )}

// // // // // // // // //         <form onSubmit={handleLogin} className="space-y-4">
// // // // // // // // //           <div>
// // // // // // // // //             <label className="block font-semibold mb-1">Email</label>
// // // // // // // // //             <input
// // // // // // // // //               type="email"
// // // // // // // // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // // // // // // // //               placeholder="Enter your email"
// // // // // // // // //               value={email}
// // // // // // // // //               onChange={(e) => setEmail(e.target.value)}
// // // // // // // // //               required
// // // // // // // // //             />
// // // // // // // // //           </div>

// // // // // // // // //           <div>
// // // // // // // // //             <label className="block font-semibold mb-1">Password</label>
// // // // // // // // //             <input
// // // // // // // // //               type="password"
// // // // // // // // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // // // // // // // //               placeholder="Enter password"
// // // // // // // // //               value={password}
// // // // // // // // //               onChange={(e) => setPassword(e.target.value)}
// // // // // // // // //               required
// // // // // // // // //             />
// // // // // // // // //           </div>

// // // // // // // // //           <button
// // // // // // // // //             type="submit"
// // // // // // // // //             disabled={loading}
// // // // // // // // //             className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
// // // // // // // // //           >
// // // // // // // // //             {loading ? "Logging in..." : "Login"}
// // // // // // // // //           </button>
// // // // // // // // //         </form>

// // // // // // // // //         <p className="text-center mt-4 text-gray-600">
// // // // // // // // //           Don't have an account?{" "}
// // // // // // // // //           <a href="/register" className="text-blue-600 font-semibold">
// // // // // // // // //             Register
// // // // // // // // //           </a>
// // // // // // // // //         </p>
// // // // // // // // //       </div>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default Login;
// // // // // // // // import React, { useState } from "react";
// // // // // // // // import axios from "axios";
// // // // // // // // import { useNavigate } from "react-router-dom";

// // // // // // // // const Login = () => {
// // // // // // // //   const navigate = useNavigate();

// // // // // // // //   const [email, setEmail] = useState("");
// // // // // // // //   const [password, setPassword] = useState("");
// // // // // // // //   const [loading, setLoading] = useState(false);
// // // // // // // //   const [error, setError] = useState("");

// // // // // // // //   const handleLogin = async (e) => {
// // // // // // // //     e.preventDefault();
// // // // // // // //     setLoading(true);
// // // // // // // //     setError("");

// // // // // // // //     try {
// // // // // // // //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// // // // // // // //         email,
// // // // // // // //         password,
// // // // // // // //       });

// // // // // // // //       const { token, user } = res.data;

// // // // // // // //       // Save token and user info
// // // // // // // //       localStorage.setItem("token", token);
// // // // // // // //       localStorage.setItem("user", JSON.stringify(user));

// // // // // // // //       // Redirect based on role
// // // // // // // //       if (user.role === "admin") {
// // // // // // // //         navigate("/admin");
// // // // // // // //       } else {
// // // // // // // //         navigate("/"); // normal user goes to home
// // // // // // // //       }
// // // // // // // //     } catch (err) {
// // // // // // // //       setError(err.response?.data?.message || "Login failed");
// // // // // // // //     }

// // // // // // // //     setLoading(false);
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
// // // // // // // //       <div className="w-full max-w-md bg-white shadow-lg p-8 rounded-xl">
// // // // // // // //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
// // // // // // // //           Login
// // // // // // // //         </h2>

// // // // // // // //         {error && (
// // // // // // // //           <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center">
// // // // // // // //             {error}
// // // // // // // //           </div>
// // // // // // // //         )}

// // // // // // // //         <form onSubmit={handleLogin} className="space-y-4">
// // // // // // // //           <div>
// // // // // // // //             <label className="block font-semibold mb-1">Email</label>
// // // // // // // //             <input
// // // // // // // //               type="email"
// // // // // // // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // // // // // // //               placeholder="Enter your email"
// // // // // // // //               value={email}
// // // // // // // //               onChange={(e) => setEmail(e.target.value)}
// // // // // // // //               required
// // // // // // // //             />
// // // // // // // //           </div>

// // // // // // // //           <div>
// // // // // // // //             <label className="block font-semibold mb-1">Password</label>
// // // // // // // //             <input
// // // // // // // //               type="password"
// // // // // // // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // // // // // // //               placeholder="Enter password"
// // // // // // // //               value={password}
// // // // // // // //               onChange={(e) => setPassword(e.target.value)}
// // // // // // // //               required
// // // // // // // //             />
// // // // // // // //           </div>

// // // // // // // //           <button
// // // // // // // //             type="submit"
// // // // // // // //             disabled={loading}
// // // // // // // //             className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
// // // // // // // //           >
// // // // // // // //             {loading ? "Logging in..." : "Login"}
// // // // // // // //           </button>
// // // // // // // //         </form>

// // // // // // // //         <p className="text-center mt-4 text-gray-600">
// // // // // // // //           Don't have an account?{" "}
// // // // // // // //           <a href="/register" className="text-blue-600 font-semibold">
// // // // // // // //             Register
// // // // // // // //           </a>
// // // // // // // //         </p>
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default Login;

// // // // // // // import React, { useState } from "react";
// // // // // // // import axios from "axios";
// // // // // // // import { useNavigate } from "react-router-dom";

// // // // // // // const Login = () => {
// // // // // // //   const navigate = useNavigate();

// // // // // // //   const [email, setEmail] = useState("");
// // // // // // //   const [password, setPassword] = useState("");
// // // // // // //   const [loading, setLoading] = useState(false);
// // // // // // //   const [error, setError] = useState("");

// // // // // // //   const handleLogin = async (e) => {
// // // // // // //     e.preventDefault();
// // // // // // //     setLoading(true);
// // // // // // //     setError("");

// // // // // // //     try {
// // // // // // //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// // // // // // //         email,
// // // // // // //         password,
// // // // // // //       });

// // // // // // //       // Save token and role
// // // // // // //       localStorage.setItem("token", res.data.token);
// // // // // // //       localStorage.setItem("role", res.data.role);

// // // // // // //       // Redirect based on role
// // // // // // //       if (res.data.role === "admin") {
// // // // // // //         navigate("/admin");
// // // // // // //       } else {
// // // // // // //         navigate("/"); // normal user goes to home
// // // // // // //       }
// // // // // // //     } catch (err) {
// // // // // // //       setError(err.response?.data?.message || "Login failed");
// // // // // // //     }

// // // // // // //     setLoading(false);
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-200 px-4">
// // // // // // //       <div className="w-full max-w-md bg-white shadow-xl p-10 rounded-2xl border border-gray-200">

// // // // // // //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
// // // // // // //           Login
// // // // // // //         </h2>

// // // // // // //         {error && (
// // // // // // //           <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center font-medium">
// // // // // // //             {error}
// // // // // // //           </div>
// // // // // // //         )}

// // // // // // //         <form onSubmit={handleLogin} className="space-y-5">
// // // // // // //           <div>
// // // // // // //             <label className="block font-semibold mb-2 text-gray-700">Email</label>
// // // // // // //             <input
// // // // // // //               type="email"
// // // // // // //               className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
// // // // // // //               placeholder="Enter your email"
// // // // // // //               value={email}
// // // // // // //               onChange={(e) => setEmail(e.target.value)}
// // // // // // //               required
// // // // // // //             />
// // // // // // //           </div>

// // // // // // //           <div>
// // // // // // //             <label className="block font-semibold mb-2 text-gray-700">Password</label>
// // // // // // //             <input
// // // // // // //               type="password"
// // // // // // //               className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
// // // // // // //               placeholder="Enter your password"
// // // // // // //               value={password}
// // // // // // //               onChange={(e) => setPassword(e.target.value)}
// // // // // // //               required
// // // // // // //             />
// // // // // // //           </div>

// // // // // // //           <button
// // // // // // //             type="submit"
// // // // // // //             disabled={loading}
// // // // // // //             className="w-full bg-blue-600 text-white font-semibold p-3 rounded-lg hover:bg-blue-700 transition"
// // // // // // //           >
// // // // // // //             {loading ? "Logging in..." : "Login"}
// // // // // // //           </button>
// // // // // // //         </form>

// // // // // // //         <p className="text-center mt-6 text-gray-600">
// // // // // // //           Don't have an account?{" "}
// // // // // // //           <a href="/register" className="text-blue-600 font-semibold hover:underline">
// // // // // // //             Register
// // // // // // //           </a>
// // // // // // //         </p>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default Login;
// // // // // // import React, { useState } from "react";
// // // // // // import axios from "axios";
// // // // // // import { useNavigate } from "react-router-dom";

// // // // // // const Login = () => {
// // // // // //   const navigate = useNavigate();

// // // // // //   const [email, setEmail] = useState("");
// // // // // //   const [password, setPassword] = useState("");
// // // // // //   const [role, setRole] = useState("user"); // default role
// // // // // //   const [loading, setLoading] = useState(false);
// // // // // //   const [error, setError] = useState("");

// // // // // //   const handleLogin = async (e) => {
// // // // // //     e.preventDefault();
// // // // // //     setLoading(true);
// // // // // //     setError("");

// // // // // //     try {
// // // // // //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// // // // // //         email,
// // // // // //         password,
// // // // // //       });

// // // // // //       // Check role
// // // // // //       if (res.data.role !== role) {
// // // // // //         setError(`You are not registered as ${role}`);
// // // // // //         setLoading(false);
// // // // // //         return;
// // // // // //       }

// // // // // //       // Save token and role
// // // // // //       localStorage.setItem("token", res.data.token);
// // // // // //       localStorage.setItem("role", res.data.role);

// // // // // //       // Redirect based on role
// // // // // //       if (role === "admin") {
// // // // // //         navigate("/admin");
// // // // // //       } else {
// // // // // //         navigate("/"); // normal user goes to home
// // // // // //       }
// // // // // //     } catch (err) {
// // // // // //       setError(err.response?.data?.message || "Login failed");
// // // // // //     }

// // // // // //     setLoading(false);
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-200 px-4">
// // // // // //       <div className="w-full max-w-md bg-white shadow-xl p-10 rounded-2xl border border-gray-200">
// // // // // //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Login</h2>

// // // // // //         {error && (
// // // // // //           <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center font-medium">
// // // // // //             {error}
// // // // // //           </div>
// // // // // //         )}

// // // // // //         <form onSubmit={handleLogin} className="space-y-5">
// // // // // //           <div>
// // // // // //             <label className="block font-semibold mb-2 text-gray-700">Email</label>
// // // // // //             <input
// // // // // //               type="email"
// // // // // //               className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
// // // // // //               placeholder="Enter your email"
// // // // // //               value={email}
// // // // // //               onChange={(e) => setEmail(e.target.value)}
// // // // // //               required
// // // // // //             />
// // // // // //           </div>

// // // // // //           <div>
// // // // // //             <label className="block font-semibold mb-2 text-gray-700">Password</label>
// // // // // //             <input
// // // // // //               type="password"
// // // // // //               className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
// // // // // //               placeholder="Enter your password"
// // // // // //               value={password}
// // // // // //               onChange={(e) => setPassword(e.target.value)}
// // // // // //               required
// // // // // //             />
// // // // // //           </div>

// // // // // //           {/* Role selection */}
// // // // // //           <div>
// // // // // //             <span className="block font-semibold mb-2 text-gray-700">Login as</span>
// // // // // //             <div className="flex gap-4">
// // // // // //               <label className="flex items-center gap-2">
// // // // // //                 <input
// // // // // //                   type="radio"
// // // // // //                   name="role"
// // // // // //                   value="user"
// // // // // //                   checked={role === "user"}
// // // // // //                   onChange={(e) => setRole(e.target.value)}
// // // // // //                 />
// // // // // //                 User
// // // // // //               </label>
// // // // // //               <label className="flex items-center gap-2">
// // // // // //                 <input
// // // // // //                   type="radio"
// // // // // //                   name="role"
// // // // // //                   value="admin"
// // // // // //                   checked={role === "admin"}
// // // // // //                   onChange={(e) => setRole(e.target.value)}
// // // // // //                 />
// // // // // //                 Admin
// // // // // //               </label>
// // // // // //             </div>
// // // // // //           </div>

// // // // // //           <button
// // // // // //             type="submit"
// // // // // //             disabled={loading}
// // // // // //             className="w-full bg-blue-600 text-white font-semibold p-3 rounded-lg hover:bg-blue-700 transition"
// // // // // //           >
// // // // // //             {loading ? "Logging in..." : "Login"}
// // // // // //           </button>
// // // // // //         </form>

// // // // // //         <p className="text-center mt-6 text-gray-600">
// // // // // //           Don't have an account?{" "}
// // // // // //           <a href="/register" className="text-blue-600 font-semibold hover:underline">
// // // // // //             Register
// // // // // //           </a>
// // // // // //         </p>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default Login;
// // // // // import React, { useState } from "react";
// // // // // import axios from "axios";
// // // // // import { useNavigate } from "react-router-dom";

// // // // // const Login = () => {
// // // // //   const navigate = useNavigate();

// // // // //   const [email, setEmail] = useState("");
// // // // //   const [password, setPassword] = useState("");
// // // // //   const [role, setRole] = useState("user"); // default role
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [error, setError] = useState("");

// // // // //   const handleLogin = async (e) => {
// // // // //     e.preventDefault();
// // // // //     setLoading(true);
// // // // //     setError("");

// // // // //     try {
// // // // //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// // // // //         email,
// // // // //         password,
// // // // //       });

// // // // //       // Check role
// // // // //       if (res.data.role !== role) {
// // // // //         setError(`You are not registered as ${role}`);
// // // // //         setLoading(false);
// // // // //         return;
// // // // //       }

// // // // //       // Save token and role
// // // // //       localStorage.setItem("token", res.data.token);
// // // // //       localStorage.setItem("role", res.data.role);

// // // // //       // Redirect based on role
// // // // //       if (role === "admin") {
// // // // //         navigate("/admin");
// // // // //       } else {
// // // // //         navigate("/"); // normal user goes to home
// // // // //       }
// // // // //     } catch (err) {
// // // // //       setError(err.response?.data?.message || "Login failed");
// // // // //     }

// // // // //     setLoading(false);
// // // // //   };

// // // // //   return (
// // // // //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-200 px-4">
// // // // //       <div className="w-full max-w-md bg-white shadow-xl p-10 rounded-2xl border border-gray-200">
// // // // //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Login</h2>

// // // // //         {error && (
// // // // //           <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center font-medium">
// // // // //             {error}
// // // // //           </div>
// // // // //         )}

// // // // //         <form onSubmit={handleLogin} className="space-y-5">
// // // // //           <div>
// // // // //             <label className="block font-semibold mb-2 text-gray-700">Email</label>
// // // // //             <input
// // // // //               type="email"
// // // // //               className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
// // // // //               placeholder="Enter your email"
// // // // //               value={email}
// // // // //               onChange={(e) => setEmail(e.target.value)}
// // // // //               required
// // // // //             />
// // // // //           </div>

// // // // //           <div>
// // // // //             <label className="block font-semibold mb-2 text-gray-700">Password</label>
// // // // //             <input
// // // // //               type="password"
// // // // //               className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
// // // // //               placeholder="Enter your password"
// // // // //               value={password}
// // // // //               onChange={(e) => setPassword(e.target.value)}
// // // // //               required
// // // // //             />
// // // // //           </div>

// // // // //           {/* Role selection */}
// // // // //           <div>
// // // // //             <span className="block font-semibold mb-2 text-gray-700">Login as</span>
// // // // //             <div className="flex gap-4">
// // // // //               <label className="flex items-center gap-2">
// // // // //                 <input
// // // // //                   type="radio"
// // // // //                   name="role"
// // // // //                   value="user"
// // // // //                   checked={role === "user"}
// // // // //                   onChange={(e) => setRole(e.target.value)}
// // // // //                 />
// // // // //                 User
// // // // //               </label>
// // // // //               <label className="flex items-center gap-2">
// // // // //                 <input
// // // // //                   type="radio"
// // // // //                   name="role"
// // // // //                   value="admin"
// // // // //                   checked={role === "admin"}
// // // // //                   onChange={(e) => setRole(e.target.value)}
// // // // //                 />
// // // // //                 Admin
// // // // //               </label>
// // // // //             </div>
// // // // //           </div>

// // // // //           <button
// // // // //             type="submit"
// // // // //             disabled={loading}
// // // // //             className="w-full bg-blue-600 text-white font-semibold p-3 rounded-lg hover:bg-blue-700 transition"
// // // // //           >
// // // // //             {loading ? "Logging in..." : "Login"}
// // // // //           </button>
// // // // //         </form>

// // // // //         <p className="text-center mt-6 text-gray-600">
// // // // //           Don't have an account?{" "}
// // // // //           <a href="/register" className="text-blue-600 font-semibold hover:underline">
// // // // //             Register
// // // // //           </a>
// // // // //         </p>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Login;
// // // // import React, { useState } from "react";
// // // // import axios from "axios";
// // // // import { useNavigate } from "react-router-dom";

// // // // const Login = () => {
// // // //   const navigate = useNavigate();

// // // //   const [email, setEmail] = useState("");
// // // //   const [password, setPassword] = useState("");
// // // //   const [role, setRole] = useState("user"); // default role
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [error, setError] = useState("");

// // // //   const handleLogin = async (e) => {
// // // //     e.preventDefault();
// // // //     setLoading(true);
// // // //     setError("");

// // // //     try {
// // // //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// // // //         email,
// // // //         password,
// // // //         role, // send role to backend
// // // //       });

// // // //       // Save token
// // // //       localStorage.setItem("token", res.data.token);

// // // //       // Redirect based on role
// // // //       if (res.data.role === "admin") {
// // // //         navigate("/admin");
// // // //       } else {
// // // //         navigate("/");
// // // //       }
// // // //     } catch (err) {
// // // //       setError(err.response?.data?.message || "Login failed");
// // // //     }

// // // //     setLoading(false);
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
// // // //       <div className="w-full max-w-md bg-white shadow-lg p-8 rounded-xl">
// // // //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
// // // //           Login
// // // //         </h2>

// // // //         {error && (
// // // //           <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center">
// // // //             {error}
// // // //           </div>
// // // //         )}

// // // //         <form onSubmit={handleLogin} className="space-y-4">
// // // //           <div>
// // // //             <label className="block font-semibold mb-1">Email</label>
// // // //             <input
// // // //               type="email"
// // // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // // //               placeholder="Enter your email"
// // // //               value={email}
// // // //               onChange={(e) => setEmail(e.target.value)}
// // // //               required
// // // //             />
// // // //           </div>

// // // //           <div>
// // // //             <label className="block font-semibold mb-1">Password</label>
// // // //             <input
// // // //               type="password"
// // // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // // //               placeholder="Enter password"
// // // //               value={password}
// // // //               onChange={(e) => setPassword(e.target.value)}
// // // //               required
// // // //             />
// // // //           </div>

// // // //           <div>
// // // //             <label className="block font-semibold mb-1">Login as</label>
// // // //             <select
// // // //               value={role}
// // // //               onChange={(e) => setRole(e.target.value)}
// // // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // // //             >
// // // //               <option value="user">User</option>
// // // //               <option value="admin">Admin</option>
// // // //             </select>
// // // //           </div>

// // // //           <button
// // // //             type="submit"
// // // //             disabled={loading}
// // // //             className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
// // // //           >
// // // //             {loading ? "Logging in..." : "Login"}
// // // //           </button>
// // // //         </form>

// // // //         <p className="text-center mt-4 text-gray-600">
// // // //           Don't have an account?{" "}
// // // //           <a href="/register" className="text-blue-600 font-semibold">
// // // //             Register
// // // //           </a>
// // // //         </p>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Login;
// // // // import React, { useState } from "react";
// // // // import axios from "axios";
// // // // import { useNavigate } from "react-router-dom";

// // // // const Login = () => {
// // // //   const navigate = useNavigate();

// // // //   const [email, setEmail] = useState("");
// // // //   const [password, setPassword] = useState("");
// // // //   const [role, setRole] = useState("user"); // user or admin
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [error, setError] = useState("");

// // // //   const handleLogin = async (e) => {
// // // //     e.preventDefault();
// // // //     setLoading(true);
// // // //     setError("");

// // // //     try {
// // // //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// // // //         email,
// // // //         password,
// // // //       });

// // // //       // Save token and role
// // // //       localStorage.setItem("token", res.data.token);
// // // //       localStorage.setItem("role", res.data.role);

// // // //       // Redirect based on role
// // // //       if (res.data.role === "admin") {
// // // //         navigate("/admin");
// // // //       } else {
// // // //         navigate("/"); // normal user goes to home
// // // //       }
// // // //     } catch (err) {
// // // //       setError(err.response?.data?.message || "Login failed");
// // // //     }

// // // //     setLoading(false);
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
// // // //       <div className="w-full max-w-md bg-white shadow-lg p-8 rounded-xl">
// // // //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Login</h2>

// // // //         {error && (
// // // //           <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center">
// // // //             {error}
// // // //           </div>
// // // //         )}

// // // //         <form onSubmit={handleLogin} className="space-y-4">
// // // //           <div>
// // // //             <label className="block font-semibold mb-1">Email</label>
// // // //             <input
// // // //               type="email"
// // // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // // //               placeholder="Enter your email"
// // // //               value={email}
// // // //               onChange={(e) => setEmail(e.target.value)}
// // // //               required
// // // //             />
// // // //           </div>

// // // //           <div>
// // // //             <label className="block font-semibold mb-1">Password</label>
// // // //             <input
// // // //               type="password"
// // // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // // //               placeholder="Enter password"
// // // //               value={password}
// // // //               onChange={(e) => setPassword(e.target.value)}
// // // //               required
// // // //             />
// // // //           </div>

// // // //           <div>
// // // //             <label className="block font-semibold mb-1">Login as</label>
// // // //             <select
// // // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // // //               value={role}
// // // //               onChange={(e) => setRole(e.target.value)}
// // // //             >
// // // //               <option value="user">User</option>
// // // //               <option value="admin">Admin</option>
// // // //             </select>
// // // //           </div>

// // // //           <button
// // // //             type="submit"
// // // //             disabled={loading}
// // // //             className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
// // // //           >
// // // //             {loading ? "Logging in..." : "Login"}
// // // //           </button>
// // // //         </form>

// // // //         <p className="text-center mt-4 text-gray-600">
// // // //           Don't have an account?{" "}
// // // //           <a href="/register" className="text-blue-600 font-semibold">
// // // //             Register
// // // //           </a>
// // // //         </p>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Login;
// // // import React, { useState } from "react";
// // // import axios from "axios";
// // // import { useNavigate, Link } from "react-router-dom";

// // // const Login = () => {
// // //   const navigate = useNavigate();

// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");

// // //   const [loading, setLoading] = useState(false);

// // //   const [error, setError] = useState("");
// // //   const [success, setSuccess] = useState("");

// // //   const handleLogin = async (e) => {
// // //     e.preventDefault();
// // //     setLoading(true);
// // //     setError("");
// // //     setSuccess("");

// // //     try {
// // //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// // //         email,
// // //         password,
// // //       });

// // //       // Save token & role
// // //       localStorage.setItem("token", res.data.token);
// // //       localStorage.setItem("role", res.data.role);

// // //       setSuccess("Login Successful! Redirecting...");

// // //       setTimeout(() => {
// // //         // redirect based on role
// // //         if (res.data.role === "admin") {
// // //           navigate("/admin/dashboard");
// // //         } else {
// // //           navigate("/");
// // //         }
// // //       }, 1000);
// // //     } catch (err) {
// // //       setError(err.response?.data?.message || "Login failed");
// // //     }

// // //     setLoading(false);
// // //   };

// // //   return (
// // //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 px-4">
// // //       <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-200">

// // //         <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
// // //           Welcome Back 👋
// // //         </h2>

// // //         {error && (
// // //           <div className="bg-red-100 text-red-700 p-3 rounded-lg text-center mb-4 font-medium">
// // //             {error}
// // //           </div>
// // //         )}

// // //         {success && (
// // //           <div className="bg-green-100 text-green-700 p-3 rounded-lg text-center mb-4 font-medium">
// // //             {success}
// // //           </div>
// // //         )}

// // //         <form onSubmit={handleLogin} className="space-y-5">
// // //           <div>
// // //             <label className="block font-semibold text-gray-800 mb-1">
// // //               Email Address
// // //             </label>
// // //             <input
// // //               type="email"
// // //               className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
// // //               placeholder="example@gmail.com"
// // //               value={email}
// // //               onChange={(e) => setEmail(e.target.value)}
// // //               required
// // //             />
// // //           </div>

// // //           <div>
// // //             <label className="block font-semibold text-gray-800 mb-1">
// // //               Password
// // //             </label>
// // //             <input
// // //               type="password"
// // //               className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
// // //               placeholder="Enter password"
// // //               value={password}
// // //               onChange={(e) => setPassword(e.target.value)}
// // //               required
// // //             />
// // //           </div>

// // //           <button
// // //             type="submit"
// // //             disabled={loading}
// // //             className="w-full bg-blue-600 text-white p-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
// // //           >
// // //             {loading ? "Logging in..." : "Login"}
// // //           </button>
// // //         </form>

// // //         <p className="text-center text-gray-600 mt-5">
// // //           Don’t have an account?{" "}
// // //           <Link to="/register" className="text-blue-700 font-semibold">
// // //             Register
// // //           </Link>
// // //         </p>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Login;
// // import React, { useState, useEffect } from "react";
// // import axios from "axios";
// // import { useNavigate, Link } from "react-router-dom";
// // import { Eye, EyeOff, Loader2, Mail, Lock } from "lucide-react";

// // const Login = () => {
// //   const navigate = useNavigate();

// //   const [email, setEmail] = useState(localStorage.getItem("savedEmail") || "");
// //   const [password, setPassword] = useState("");

// //   const [showPassword, setShowPassword] = useState(false);
// //   const [rememberMe, setRememberMe] = useState(
// //     localStorage.getItem("savedEmail") ? true : false
// //   );

// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState("");

// //   // Save email if Remember Me is checked
// //   useEffect(() => {
// //     if (rememberMe) {
// //       localStorage.setItem("savedEmail", email);
// //     } else {
// //       localStorage.removeItem("savedEmail");
// //     }
// //   }, [email, rememberMe]);

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     setError("");
// //     setSuccess("");

// //     try {
// //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// //         email,
// //         password,
// //       });

// //       localStorage.setItem("token", res.data.token);
// //       localStorage.setItem("role", res.data.role);

// //       setSuccess("Login successful! Redirecting...");

// //       setTimeout(() => {
// //         if (res.data.role === "admin") navigate("/admin/dashboard");
// //         else navigate("/");
// //       }, 1000);
// //     } catch (err) {
// //       setError(err.response?.data?.message || "Login failed");
// //     }

// //     setLoading(false);
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center 
// //       bg-gradient-to-br from-blue-100 to-blue-300 px-4">

// //       <div className="w-full max-w-md backdrop-blur-xl bg-white/40 border border-white/60 
// //         shadow-2xl rounded-3xl p-10 animate-fadeIn">

// //         {/* Heading */}
// //         <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-8">
// //           Welcome Back 👋
// //         </h2>

// //         {/* Error / Success Message */}
// //         {error && (
// //           <div className="bg-red-100 text-red-700 p-3 rounded-lg text-center mb-4 font-medium">
// //             {error}
// //           </div>
// //         )}
// //         {success && (
// //           <div className="bg-green-100 text-green-700 p-3 rounded-lg text-center mb-4 font-medium">
// //             {success}
// //           </div>
// //         )}

// //         <form onSubmit={handleLogin} className="space-y-6">

// //           {/* Email */}
// //           <div>
// //             <label className="font-semibold text-gray-800 mb-1 flex items-center gap-1">
// //               <Mail size={18} /> Email Address
// //             </label>

// //             <input
// //               type="email"
// //               className="w-full border border-gray-300 p-3 rounded-lg 
// //               focus:ring-2 focus:ring-blue-500 outline-none transition"
// //               placeholder="example@gmail.com"
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //               required
// //             />
// //           </div>

// //           {/* Password */}
// //           <div>
// //             <label className="font-semibold text-gray-800 mb-1 flex items-center gap-1">
// //               <Lock size={18} /> Password
// //             </label>

// //             <div className="relative">
// //               <input
// //                 type={showPassword ? "text" : "password"}
// //                 className="w-full border border-gray-300 p-3 rounded-lg 
// //                 focus:ring-2 focus:ring-blue-500 outline-none transition"
// //                 placeholder="Enter password"
// //                 value={password}
// //                 onChange={(e) => setPassword(e.target.value)}
// //                 required
// //               />
// //               <span
// //                 onClick={() => setShowPassword(!showPassword)}
// //                 className="absolute right-3 top-3 cursor-pointer text-gray-600"
// //               >
// //                 {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
// //               </span>
// //             </div>
// //           </div>

// //           {/* Remember + Forgot */}
// //           <div className="flex justify-between items-center text-sm">
// //             <label className="flex items-center gap-2">
// //               <input
// //                 type="checkbox"
// //                 checked={rememberMe}
// //                 onChange={() => setRememberMe(!rememberMe)}
// //               />
// //               Remember Me
// //             </label>

// //             <Link to="/forgot-password" className="text-blue-700 font-medium">
// //               Forgot Password?
// //             </Link>
// //           </div>

// //           {/* Login Button */}
// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="w-full bg-blue-600 text-white p-3 rounded-lg 
// //             text-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 
// //             flex items-center justify-center gap-2"
// //           >
// //             {loading && <Loader2 className="animate-spin" size={20} />}
// //             {loading ? "Logging in..." : "Login"}
// //           </button>

// //           {/* Google Login */}
// //           <button
// //             type="button"
// //             className="w-full bg-white border border-gray-300 text-gray-700 
// //             p-3 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center justify-center gap-3"
// //           >
// //             <img
// //               src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
// //               alt="Google"
// //               className="w-5 h-5"
// //             />
// //             Continue with Google
// //           </button>

// //         </form>

// //         {/* Register Link */}
// //         <p className="text-center text-gray-700 mt-6">
// //           Don’t have an account?{" "}
// //           <Link to="/register" className="text-blue-700 font-semibold">
// //             Register
// //           </Link>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Login;
// // import React, { useState } from "react";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";

// // const Login = () => {
// //   const navigate = useNavigate();

// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     setError("");

// //     try {
// //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// //         email,
// //         password,
// //       });

// //       // Save token and role
// //       localStorage.setItem("token", res.data.token);
// //       localStorage.setItem("role", res.data.role);

// //       // Redirect based on role
// //       if (res.data.role === "admin") {
// //         navigate("/admin");
// //       } else {
// //         navigate("/"); // user goes to home
// //       }
// //     } catch (err) {
// //       setError(err.response?.data?.message || "Login failed");
// //     }

// //     setLoading(false);
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
// //       <div className="w-full max-w-md bg-white shadow-lg p-8 rounded-xl">
// //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
// //           Login
// //         </h2>

// //         {error && (
// //           <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center">
// //             {error}
// //           </div>
// //         )}

// //         <form onSubmit={handleLogin} className="space-y-4">
// //           <div>
// //             <label className="block font-semibold mb-1">Email</label>
// //             <input
// //               type="email"
// //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// //               placeholder="Enter your email"
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //               required
// //             />
// //           </div>

// //           <div>
// //             <label className="block font-semibold mb-1">Password</label>
// //             <input
// //               type="password"
// //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// //               placeholder="Enter password"
// //               value={password}
// //               onChange={(e) => setPassword(e.target.value)}
// //               required
// //             />
// //           </div>

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
// //           >
// //             {loading ? "Logging in..." : "Login"}
// //           </button>
// //         </form>

// //         <p className="text-center mt-4 text-gray-600">
// //           Don't have an account?{" "}
// //           <a href="/register" className="text-blue-600 font-semibold">
// //             Register
// //           </a>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Login;
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { FcGoogle } from "react-icons/fc"; // Google icon
// import { motion } from "framer-motion"; // Animations

// const Login = () => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [nfcId, setNfcId] = useState(""); // NFC token input
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // Regular login
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", {
//         email,
//         password,
//       });

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);

//       if (res.data.role === "admin") navigate("/admin");
//       else navigate("/");
//     } catch (err) {
//       setError(err.response?.data?.message || "Login failed");
//     }

//     setLoading(false);
//   };

//   // Google OAuth login
//   const handleGoogleLogin = () => {
//     window.open("http://localhost:5000/api/auth/google", "_self");
//   };

//   // NFC login simulation
//   const handleNfcLogin = async () => {
//     if (!nfcId) return setError("Please enter NFC ID");
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/nfc-login", {
//         nfcId,
//       });

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);

//       if (res.data.role === "admin") navigate("/admin");
//       else navigate("/");
//     } catch (err) {
//       setError(err.response?.data?.message || "NFC Login failed");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-purple-100 px-4">
//       <motion.div
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="w-full max-w-md bg-white shadow-xl p-8 rounded-2xl border border-gray-200"
//       >
//         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
//           Login
//         </h2>

//         {error && (
//           <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleLogin} className="space-y-4">
//           <motion.div whileFocus={{ scale: 1.02 }}>
//             <label className="block font-semibold mb-1">Email</label>
//             <input
//               type="email"
//               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </motion.div>

//           <motion.div whileFocus={{ scale: 1.02 }}>
//             <label className="block font-semibold mb-1">Password</label>
//             <input
//               type="password"
//               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
//               placeholder="Enter password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </motion.div>

//           <motion.button
//             type="submit"
//             disabled={loading}
//             whileHover={{ scale: 1.02 }}
//             className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
//           >
//             {loading ? "Logging in..." : "Login"}
//           </motion.button>
//         </form>

//         <div className="my-4 text-center text-gray-500">or</div>

//         {/* Google Login */}
//         <motion.button
//           onClick={handleGoogleLogin}
//           whileHover={{ scale: 1.05 }}
//           className="w-full flex items-center justify-center gap-2 border p-2 rounded-lg hover:shadow-md transition mb-4"
//         >
//           <FcGoogle size={24} /> Login with Google
//         </motion.button>

//         {/* NFC Login */}
//         <div className="flex gap-2 mb-4">
//           <input
//             type="text"
//             placeholder="Enter NFC ID"
//             className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
//             value={nfcId}
//             onChange={(e) => setNfcId(e.target.value)}
//           />
//           <button
//             onClick={handleNfcLogin}
//             className="bg-purple-600 text-white px-4 rounded-lg hover:bg-purple-700 transition"
//           >
//             NFC Login
//           </button>
//         </div>

//         <p className="text-center mt-4 text-gray-600">
//           Don't have an account?{" "}
//           <a href="/register" className="text-blue-600 font-semibold">
//             Register
//           </a>
//         </p>
//       </motion.div>
//     </div>
//   );
// };

// export default Login;
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

// const Login = () => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("user"); // user or admin
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", {
//         email,
//         password,
//       });

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);

//       if (res.data.role === "admin") navigate("/admin");
//       else navigate("/");
//     } catch (err) {
//       setError(err.response?.data?.message || "Login failed");
//     }

//     setLoading(false);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{ duration: 0.6 }}
//       className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-blue-100 to-blue-200 px-4"
//     >
//       <motion.div
//         initial={{ y: -50, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.6 }}
//         className="w-full max-w-md bg-white shadow-xl p-8 rounded-2xl border-t-4 border-blue-500"
//       >
//         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
//           Login
//         </h2>

//         {error && (
//           <motion.div
//             initial={{ x: 50, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center"
//           >
//             {error}
//           </motion.div>
//         )}

//         <form onSubmit={handleLogin} className="space-y-4">
//           <motion.div
//             whileFocus={{ scale: 1.02 }}
//             className="flex flex-col"
//           >
//             <label className="block font-semibold mb-1">Email</label>
//             <input
//               type="email"
//               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </motion.div>

//           <motion.div whileFocus={{ scale: 1.02 }} className="flex flex-col">
//             <label className="block font-semibold mb-1">Password</label>
//             <input
//               type="password"
//               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
//               placeholder="Enter password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </motion.div>

//           <motion.div whileHover={{ scale: 1.02 }} className="flex flex-col">
//             <label className="block font-semibold mb-1">Login as</label>
//             <select
//               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
//               value={role}
//               onChange={(e) => setRole(e.target.value)}
//             >
//               <option value="user">User</option>
//               <option value="admin">Admin</option>
//             </select>
//           </motion.div>

//           <motion.button
//             type="submit"
//             disabled={loading}
//             whileHover={{ scale: 1.03 }}
//             whileTap={{ scale: 0.97 }}
//             className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
//           >
//             {loading ? "Logging in..." : "Login"}
//           </motion.button>
//         </form>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.8 }}
//           className="text-center mt-4 text-gray-600"
//         >
//           Don't have an account?{" "}
//           <a href="/register" className="text-blue-600 font-semibold">
//             Register
//           </a>
//         </motion.p>

//         {/* Google Login Button */}
//         <motion.a
//           href="http://localhost:5000/api/auth/google"
//           whileHover={{ scale: 1.03 }}
//           className="w-full bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition flex justify-center items-center mt-4"
//         >
//           Login with Google
//         </motion.a>
//       </motion.div>
//     </motion.div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // user or admin
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      { email, password, role }, // <-- send role along with email & password
      { headers: { "Content-Type": "application/json" } }
    );

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);

    // redirect based on role
    if (res.data.role === "admin") navigate("/admin");
    else navigate("/");
  } catch (err) {
    setError(err.response?.data?.message || "Login failed");
  }

  setLoading(false);
};

  // const handleLogin = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   setError("");

  //   try {
  //     const res = await axios.post(
  //       "http://localhost:5000/api/auth/login",
  //       { email, password },
  //       { headers: { "Content-Type": "application/json" } } // <- important fix
  //     );

  //     localStorage.setItem("token", res.data.token);
  //     localStorage.setItem("role", res.data.role);

  //     if (res.data.role === "admin") navigate("/admin");
  //     else navigate("/");
  //   } catch (err) {
  //     setError(err.response?.data?.message || "Login failed");
  //   }

  //   setLoading(false);
  // };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-blue-100 to-blue-200 px-4"
    >
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white shadow-xl p-8 rounded-2xl border-t-4 border-yellow-500"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Login
        </h2>

        {error && (
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <motion.div whileFocus={{ scale: 1.02 }} className="flex flex-col">
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </motion.div>

          <motion.div whileFocus={{ scale: 1.02 }} className="flex flex-col">
            <label className="block font-semibold mb-1">Password</label>
            <input
              type="password"
              className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="flex flex-col">
            <label className="block font-semibold mb-1">Login as</label>
            <select
              className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </motion.div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full bg-yellow-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-4 text-gray-600"
        >
          Don't have an account?{" "}
          <a href="/register" className="text-blue-600 font-semibold">
            Register
          </a>
        </motion.p>

        <motion.a
          href="http://localhost:5000/api/auth/google"
          whileHover={{ scale: 1.03 }}
          className="w-full bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition flex justify-center items-center mt-4"
        >
          Login with Google
        </motion.a>
      </motion.div>
    </motion.div>
  );
};

export default Login;
