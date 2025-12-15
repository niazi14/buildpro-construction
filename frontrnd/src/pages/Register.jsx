// // // // // // // import React, { useState } from "react";
// // // // // // // import { Button } from "../components/ui/button";
// // // // // // // import { Input } from "../components/ui/input";
// // // // // // // import { Label } from "../components/ui/label";
// // // // // // // import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
// // // // // // // import { authService } from "../services/authService";
// // // // // // // import { useNavigate } from "react-router-dom";

// // // // // // // export default function Register() {
// // // // // // //   const [formData, setFormData] = useState({
// // // // // // //     name: "",
// // // // // // //     email: "",
// // // // // // //     password: "",
// // // // // // //     confirmPassword: "",
// // // // // // //   });
// // // // // // //   const [loading, setLoading] = useState(false);
// // // // // // //   const [error, setError] = useState("");
// // // // // // //   const navigate = useNavigate();

// // // // // // //   const handleChange = (e) => {
// // // // // // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // // // // // //   };

// // // // // // //   const handleSubmit = async (e) => {
// // // // // // //     e.preventDefault();
// // // // // // //     if (formData.password !== formData.confirmPassword) {
// // // // // // //       setError("Passwords do not match");
// // // // // // //       return;
// // // // // // //     }
// // // // // // //     setLoading(true);
// // // // // // //     setError("");
// // // // // // //     try {
// // // // // // //       const formDataToSend = new FormData();
// // // // // // //       formDataToSend.append('name', formData.name);
// // // // // // //       formDataToSend.append('email', formData.email);
// // // // // // //       formDataToSend.append('password', formData.password);
// // // // // // //       await authService.register(formDataToSend);
// // // // // // //       navigate("/admin");
// // // // // // //     } catch (err) {
// // // // // // //       setError(err.response?.data?.message || "Registration failed");
// // // // // // //     } finally {
// // // // // // //       setLoading(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
// // // // // // //       <Card className="w-full max-w-md">
// // // // // // //         <CardHeader>
// // // // // // //           <CardTitle className="text-center">Register</CardTitle>
// // // // // // //         </CardHeader>
// // // // // // //         <CardContent>
// // // // // // //           <form onSubmit={handleSubmit} className="space-y-4">
// // // // // // //             <div>
// // // // // // //               <Label htmlFor="name">Name</Label>
// // // // // // //               <Input
// // // // // // //                 id="name"
// // // // // // //                 name="name"
// // // // // // //                 type="text"
// // // // // // //                 required
// // // // // // //                 value={formData.name}
// // // // // // //                 onChange={handleChange}
// // // // // // //               />
// // // // // // //             </div>
// // // // // // //             <div>
// // // // // // //               <Label htmlFor="email">Email</Label>
// // // // // // //               <Input
// // // // // // //                 id="email"
// // // // // // //                 name="email"
// // // // // // //                 type="email"
// // // // // // //                 required
// // // // // // //                 value={formData.email}
// // // // // // //                 onChange={handleChange}
// // // // // // //               />
// // // // // // //             </div>
// // // // // // //             <div>
// // // // // // //               <Label htmlFor="password">Password</Label>
// // // // // // //               <Input
// // // // // // //                 id="password"
// // // // // // //                 name="password"
// // // // // // //                 type="password"
// // // // // // //                 required
// // // // // // //                 value={formData.password}
// // // // // // //                 onChange={handleChange}
// // // // // // //               />
// // // // // // //             </div>
// // // // // // //             <div>
// // // // // // //               <Label htmlFor="confirmPassword">Confirm Password</Label>
// // // // // // //               <Input
// // // // // // //                 id="confirmPassword"
// // // // // // //                 name="confirmPassword"
// // // // // // //                 type="password"
// // // // // // //                 required
// // // // // // //                 value={formData.confirmPassword}
// // // // // // //                 onChange={handleChange}
// // // // // // //               />
// // // // // // //             </div>
// // // // // // //             {error && <p className="text-red-600 text-sm">{error}</p>}
// // // // // // //             <Button type="submit" className="w-full bg-yellow-400 hover:bg-yellow-500 text-black" disabled={loading}>
// // // // // // //               {loading ? "Registering..." : "Register"}
// // // // // // //             </Button>
// // // // // // //           </form>
// // // // // // //         </CardContent>
// // // // // // //       </Card>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }
// // // // // // import React, { useState } from "react";
// // // // // // import { Button } from "../components/ui/button";
// // // // // // import { Input } from "../components/ui/input";
// // // // // // import { Label } from "../components/ui/label";
// // // // // // import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
// // // // // // import { authService } from "../services/authService";
// // // // // // import { useNavigate } from "react-router-dom";

// // // // // // export default function Register() {
// // // // // //   const [formData, setFormData] = useState({
// // // // // //     name: "",
// // // // // //     email: "",
// // // // // //     password: "",
// // // // // //     confirmPassword: "",
// // // // // //   });
// // // // // //   const [loading, setLoading] = useState(false);
// // // // // //   const [error, setError] = useState("");
// // // // // //   const navigate = useNavigate();

// // // // // //   const handleChange = (e) => {
// // // // // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // // // // //   };

// // // // // //   const handleSubmit = async (e) => {
// // // // // //     e.preventDefault();
// // // // // //     if (formData.password !== formData.confirmPassword) {
// // // // // //       setError("Passwords do not match");
// // // // // //       return;
// // // // // //     }
// // // // // //     setLoading(true);
// // // // // //     setError("");
// // // // // //     try {
// // // // // //       const formDataToSend = new FormData();
// // // // // //       formDataToSend.append('name', formData.name);
// // // // // //       formDataToSend.append('email', formData.email);
// // // // // //       formDataToSend.append('password', formData.password);
// // // // // //       await authService.register(formDataToSend);
// // // // // //       navigate("/admin");
// // // // // //     } catch (err) {
// // // // // //       setError(err.response?.data?.message || "Registration failed");
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div
// // // // // //       className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-cover bg-center"
// // // // // //       style={{ backgroundImage: "url('/images/construction-bg.jpg')" }} // Add your construction image in public/images
// // // // // //     >
// // // // // //       {/* Overlay for darker contrast */}
// // // // // //       <div className="absolute inset-0 bg-black opacity-40"></div>

// // // // // //       <div className="relative w-full max-w-md z-10">
// // // // // //         <Card className="bg-white/90 backdrop-blur-sm shadow-lg">
// // // // // //           <CardHeader>
// // // // // //             <CardTitle className="text-center text-2xl font-bold text-gray-800">Register</CardTitle>
// // // // // //           </CardHeader>
// // // // // //           <CardContent>
// // // // // //             <form onSubmit={handleSubmit} className="space-y-4">
// // // // // //               <div>
// // // // // //                 <Label htmlFor="name">Name</Label>
// // // // // //                 <Input
// // // // // //                   id="name"
// // // // // //                   name="name"
// // // // // //                   type="text"
// // // // // //                   required
// // // // // //                   value={formData.name}
// // // // // //                   onChange={handleChange}
// // // // // //                   className="border-gray-300 focus:border-yellow-400 focus:ring-yellow-400"
// // // // // //                 />
// // // // // //               </div>
// // // // // //               <div>
// // // // // //                 <Label htmlFor="email">Email</Label>
// // // // // //                 <Input
// // // // // //                   id="email"
// // // // // //                   name="email"
// // // // // //                   type="email"
// // // // // //                   required
// // // // // //                   value={formData.email}
// // // // // //                   onChange={handleChange}
// // // // // //                   className="border-gray-300 focus:border-yellow-400 focus:ring-yellow-400"
// // // // // //                 />
// // // // // //               </div>
// // // // // //               <div>
// // // // // //                 <Label htmlFor="password">Password</Label>
// // // // // //                 <Input
// // // // // //                   id="password"
// // // // // //                   name="password"
// // // // // //                   type="password"
// // // // // //                   required
// // // // // //                   value={formData.password}
// // // // // //                   onChange={handleChange}
// // // // // //                   className="border-gray-300 focus:border-yellow-400 focus:ring-yellow-400"
// // // // // //                 />
// // // // // //               </div>
// // // // // //               <div>
// // // // // //                 <Label htmlFor="confirmPassword">Confirm Password</Label>
// // // // // //                 <Input
// // // // // //                   id="confirmPassword"
// // // // // //                   name="confirmPassword"
// // // // // //                   type="password"
// // // // // //                   required
// // // // // //                   value={formData.confirmPassword}
// // // // // //                   onChange={handleChange}
// // // // // //                   className="border-gray-300 focus:border-yellow-400 focus:ring-yellow-400"
// // // // // //                 />
// // // // // //               </div>
// // // // // //               {error && <p className="text-red-600 text-sm">{error}</p>}
// // // // // //               <Button
// // // // // //                 type="submit"
// // // // // //                 className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3"
// // // // // //                 disabled={loading}
// // // // // //               >
// // // // // //                 {loading ? "Registering..." : "Register"}
// // // // // //               </Button>
// // // // // //             </form>
// // // // // //           </CardContent>
// // // // // //         </Card>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // }
// // // // // import React, { useState } from "react";
// // // // // import { Button } from "../components/ui/button";
// // // // // import { Input } from "../components/ui/input";
// // // // // import { Label } from "../components/ui/label";
// // // // // import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
// // // // // import { authService } from "../services/authService";
// // // // // import { useNavigate } from "react-router-dom";
// // // // // import { Hammer, Truck, Wrench } from "lucide-react";

// // // // // export default function Register() {
// // // // //   const [formData, setFormData] = useState({
// // // // //     name: "",
// // // // //     email: "",
// // // // //     password: "",
// // // // //     confirmPassword: "",
// // // // //   });
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [error, setError] = useState("");
// // // // //   const navigate = useNavigate();

// // // // //   const handleChange = (e) => {
// // // // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // // // //   };

// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     if (formData.password !== formData.confirmPassword) {
// // // // //       setError("Passwords do not match");
// // // // //       return;
// // // // //     }
// // // // //     setLoading(true);
// // // // //     setError("");
// // // // //     try {
// // // // //       const formDataToSend = new FormData();
// // // // //       formDataToSend.append("name", formData.name);
// // // // //       formDataToSend.append("email", formData.email);
// // // // //       formDataToSend.append("password", formData.password);
// // // // //       await authService.register(formDataToSend);
// // // // //       navigate("/admin");
// // // // //     } catch (err) {
// // // // //       setError(err.response?.data?.message || "Registration failed");
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-900">
// // // // //       {/* Background image */}
// // // // //       <div
// // // // //         className="absolute inset-0 bg-cover bg-center opacity-30"
// // // // //         style={{
// // // // //           backgroundImage:
// // // // //             "url('https://images.unsplash.com/photo-1560185127-6fef18b4d3c5?auto=format&fit=crop&w=1470&q=80')",
// // // // //         }}
// // // // //       ></div>

// // // // //       {/* Animated icons */}
// // // // //       <div className="absolute inset-0 z-0 pointer-events-none">
// // // // //         <Wrench className="absolute top-10 left-5 w-12 h-12 text-yellow-300 animate-bounce-slow opacity-40" />
// // // // //         <Hammer className="absolute top-1/2 left-20 w-16 h-16 text-yellow-400 animate-spin-slow opacity-30" />
// // // // //         <Truck className="absolute bottom-10 right-10 w-20 h-20 text-yellow-300 animate-bounce-slower opacity-25" />
// // // // //       </div>

// // // // //       {/* Card */}
// // // // //       <Card className="w-full max-w-md relative z-10 bg-white shadow-xl">
// // // // //         <CardHeader>
// // // // //           <CardTitle className="text-center text-2xl">Register</CardTitle>
// // // // //         </CardHeader>
// // // // //         <CardContent>
// // // // //           <form onSubmit={handleSubmit} className="space-y-4">
// // // // //             <div>
// // // // //               <Label htmlFor="name">Name</Label>
// // // // //               <Input
// // // // //                 id="name"
// // // // //                 name="name"
// // // // //                 type="text"
// // // // //                 required
// // // // //                 value={formData.name}
// // // // //                 onChange={handleChange}
// // // // //               />
// // // // //             </div>
// // // // //             <div>
// // // // //               <Label htmlFor="email">Email</Label>
// // // // //               <Input
// // // // //                 id="email"
// // // // //                 name="email"
// // // // //                 type="email"
// // // // //                 required
// // // // //                 value={formData.email}
// // // // //                 onChange={handleChange}
// // // // //               />
// // // // //             </div>
// // // // //             <div>
// // // // //               <Label htmlFor="password">Password</Label>
// // // // //               <Input
// // // // //                 id="password"
// // // // //                 name="password"
// // // // //                 type="password"
// // // // //                 required
// // // // //                 value={formData.password}
// // // // //                 onChange={handleChange}
// // // // //               />
// // // // //             </div>
// // // // //             <div>
// // // // //               <Label htmlFor="confirmPassword">Confirm Password</Label>
// // // // //               <Input
// // // // //                 id="confirmPassword"
// // // // //                 name="confirmPassword"
// // // // //                 type="password"
// // // // //                 required
// // // // //                 value={formData.confirmPassword}
// // // // //                 onChange={handleChange}
// // // // //               />
// // // // //             </div>
// // // // //             {error && <p className="text-red-600 text-sm">{error}</p>}
// // // // //             <Button
// // // // //               type="submit"
// // // // //               className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-3"
// // // // //               disabled={loading}
// // // // //             >
// // // // //               {loading ? "Registering..." : "Register"}
// // // // //             </Button>
// // // // //           </form>
// // // // //         </CardContent>
// // // // //       </Card>
// // // // //     </div>
// // // // //   );
// // // // // }
// // // // import React, { useState } from "react";
// // // // import axios from "axios";
// // // // import { useNavigate } from "react-router-dom";

// // // // const Register = () => {
// // // //   const navigate = useNavigate();

// // // //   const [name, setName] = useState("");
// // // //   const [email, setEmail] = useState("");
// // // //   const [password, setPassword] = useState("");
// // // //   const [role, setRole] = useState("user"); // default role
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [error, setError] = useState("");

// // // //   const handleRegister = async (e) => {
// // // //     e.preventDefault();
// // // //     setLoading(true);
// // // //     setError("");

// // // //     try {
// // // //       const res = await axios.post("http://localhost:5000/api/auth/register", {
// // // //         name,
// // // //         email,
// // // //         password,
// // // //         role,
// // // //       });

// // // //       // Save token
// // // //       localStorage.setItem("token", res.data.token);

// // // //       // Redirect to home page
// // // //       navigate("/");  // <-- changed from /admin to /
// // // //     } catch (err) {
// // // //       setError(err.response?.data?.message || "Registration failed");
// // // //     }

// // // //     setLoading(false);
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
// // // //       <div className="w-full max-w-md bg-white shadow-lg p-8 rounded-xl">
// // // //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Register</h2>

// // // //         {error && (
// // // //           <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center">
// // // //             {error}
// // // //           </div>
// // // //         )}

// // // //         <form onSubmit={handleRegister} className="space-y-4">
// // // //           <div>
// // // //             <label className="block font-semibold mb-1">Name</label>
// // // //             <input
// // // //               type="text"
// // // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // // //               placeholder="Enter your name"
// // // //               value={name}
// // // //               onChange={(e) => setName(e.target.value)}
// // // //               required
// // // //             />
// // // //           </div>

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

// // // //           <button
// // // //             type="submit"
// // // //             disabled={loading}
// // // //             className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
// // // //           >
// // // //             {loading ? "Registering..." : "Register"}
// // // //           </button>
// // // //         </form>

// // // //         <p className="text-center mt-4 text-gray-600">
// // // //           Already have an account?{" "}
// // // //           <a href="/login" className="text-blue-600 font-semibold">
// // // //             Login
// // // //           </a>
// // // //         </p>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Register;
// // // import React, { useState } from "react";
// // // import axios from "axios";
// // // import { useNavigate } from "react-router-dom";

// // // const Register = () => {
// // //   const navigate = useNavigate();

// // //   const [name, setName] = useState("");
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [role, setRole] = useState("user"); // default role
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState("");

// // //   const handleRegister = async (e) => {
// // //     e.preventDefault();
// // //     setLoading(true);
// // //     setError("");

// // //     try {
// // //       const res = await axios.post("http://localhost:5000/api/auth/register", {
// // //         name,
// // //         email,
// // //         password,
// // //         role,
// // //       });

// // //       // Save token
// // //       localStorage.setItem("token", res.data.token);
// // //       localStorage.setItem("role", res.data.role);

// // //       // Redirect based on role
// // //       if (res.data.role === "admin") {
// // //         navigate("/admin");
// // //       } else {
// // //         navigate("/"); // normal user goes to home
// // //       }
// // //     } catch (err) {
// // //       setError(err.response?.data?.message || "Registration failed");
// // //     }

// // //     setLoading(false);
// // //   };

// // //   return (
// // //     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
// // //       <div className="w-full max-w-md bg-white shadow-lg p-8 rounded-xl">
// // //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Register</h2>

// // //         {error && (
// // //           <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center">
// // //             {error}
// // //           </div>
// // //         )}

// // //         <form onSubmit={handleRegister} className="space-y-4">
// // //           <div>
// // //             <label className="block font-semibold mb-1">Name</label>
// // //             <input
// // //               type="text"
// // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // //               placeholder="Enter your name"
// // //               value={name}
// // //               onChange={(e) => setName(e.target.value)}
// // //               required
// // //             />
// // //           </div>

// // //           <div>
// // //             <label className="block font-semibold mb-1">Email</label>
// // //             <input
// // //               type="email"
// // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // //               placeholder="Enter your email"
// // //               value={email}
// // //               onChange={(e) => setEmail(e.target.value)}
// // //               required
// // //             />
// // //           </div>

// // //           <div>
// // //             <label className="block font-semibold mb-1">Password</label>
// // //             <input
// // //               type="password"
// // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // //               placeholder="Enter password"
// // //               value={password}
// // //               onChange={(e) => setPassword(e.target.value)}
// // //               required
// // //             />
// // //           </div>

// // //           <div>
// // //             <label className="block font-semibold mb-1">Role</label>
// // //             <select
// // //               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// // //               value={role}
// // //               onChange={(e) => setRole(e.target.value)}
// // //             >
// // //               <option value="user">User</option>
// // //               <option value="admin">Admin</option>
// // //             </select>
// // //           </div>

// // //           <button
// // //             type="submit"
// // //             disabled={loading}
// // //             className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
// // //           >
// // //             {loading ? "Registering..." : "Register"}
// // //           </button>
// // //         </form>

// // //         <p className="text-center mt-4 text-gray-600">
// // //           Already have an account?{" "}
// // //           <a href="/login" className="text-blue-600 font-semibold">
// // //             Login
// // //           </a>
// // //         </p>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Register;
// // import React, { useState } from "react";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";

// // const Register = () => {
// //   const navigate = useNavigate();

// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [role, setRole] = useState("user"); // default user
// //   const [phone, setPhone] = useState("");
// //   const [address, setAddress] = useState("");
// //   const [idCardImage, setIdCardImage] = useState(null);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");

// //   const handleRegister = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     setError("");

// //     try {
// //       const formData = new FormData();
// //       formData.append("name", name);
// //       formData.append("email", email);
// //       formData.append("password", password);
// //       formData.append("role", role);
// //       formData.append("phone", phone);
// //       formData.append("address", address);
// //       if (idCardImage) formData.append("idCardImage", idCardImage);

// //       const res = await axios.post("http://localhost:5000/api/auth/register", formData, {
// //         headers: { "Content-Type": "multipart/form-data" },
// //       });

// //       localStorage.setItem("token", res.data.token);
// //       localStorage.setItem("role", res.data.role);

// //       // Redirect based on role
// //       if (res.data.role === "admin") {
// //         navigate("/admin");
// //       } else {
// //         navigate("/"); // normal user goes to home
// //       }
// //     } catch (err) {
// //       setError(err.response?.data?.message || "Registration failed");
// //     }

// //     setLoading(false);
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
// //       <div className="w-full max-w-md bg-white shadow-lg p-8 rounded-xl">
// //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Register</h2>

// //         {error && <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center">{error}</div>}

// //         <form onSubmit={handleRegister} className="space-y-4" encType="multipart/form-data">
// //           <input
// //             type="text"
// //             placeholder="Full Name"
// //             className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// //             value={name}
// //             onChange={(e) => setName(e.target.value)}
// //             required
// //           />
// //           <input
// //             type="email"
// //             placeholder="Email"
// //             className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// //             value={email}
// //             onChange={(e) => setEmail(e.target.value)}
// //             required
// //           />
// //           <input
// //             type="password"
// //             placeholder="Password"
// //             className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// //             value={password}
// //             onChange={(e) => setPassword(e.target.value)}
// //             required
// //           />
// //           <input
// //             type="text"
// //             placeholder="Phone"
// //             className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// //             value={phone}
// //             onChange={(e) => setPhone(e.target.value)}
// //           />
// //           <input
// //             type="text"
// //             placeholder="Address"
// //             className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// //             value={address}
// //             onChange={(e) => setAddress(e.target.value)}
// //           />

// //           <select
// //             className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
// //             value={role}
// //             onChange={(e) => setRole(e.target.value)}
// //           >
// //             <option value="user">User</option>
// //             <option value="admin">Admin</option>
// //           </select>

// //           <input
// //             type="file"
// //             accept="image/*"
// //             className="w-full border p-2 rounded-lg"
// //             onChange={(e) => setIdCardImage(e.target.files[0])}
// //           />

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
// //           >
// //             {loading ? "Registering..." : "Register"}
// //           </button>
// //         </form>

// //         <p className="text-center mt-4 text-gray-600">
// //           Already have an account?{" "}
// //           <a href="/login" className="text-blue-600 font-semibold">
// //             Login
// //           </a>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Register;
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

// const Register = () => {
//   const navigate = useNavigate();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("user"); // user or admin
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setSuccess("");

//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/register", {
//         name,
//         email,
//         password,
//         role,
//       });

//       setSuccess("Registration successful! Redirecting to login...");
//       setTimeout(() => navigate("/login"), 2000); // redirect after 2s
//     } catch (err) {
//       setError(err.response?.data?.message || "Registration failed");
//     }

//     setLoading(false);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{ duration: 0.6 }}
//       className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-green-100 to-green-200 px-4"
//     >
//       <motion.div
//         initial={{ y: -50, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.6 }}
//         className="w-full max-w-md bg-white shadow-xl p-8 rounded-2xl border-t-4 border-green-500"
//       >
//         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
//           Register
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

//         {success && (
//           <motion.div
//             initial={{ x: -50, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             className="bg-green-100 text-green-600 p-2 rounded mb-4 text-center"
//           >
//             {success}
//           </motion.div>
//         )}

//         <form onSubmit={handleRegister} className="space-y-4">
//           <motion.div whileFocus={{ scale: 1.02 }}>
//             <label className="block font-semibold mb-1">Name</label>
//             <input
//               type="text"
//               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-green-400 transition"
//               placeholder="Enter your name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//           </motion.div>

//           <motion.div whileFocus={{ scale: 1.02 }}>
//             <label className="block font-semibold mb-1">Email</label>
//             <input
//               type="email"
//               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-green-400 transition"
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
//               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-green-400 transition"
//               placeholder="Enter your password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </motion.div>

//           <motion.div whileHover={{ scale: 1.02 }}>
//             <label className="block font-semibold mb-1">Role</label>
//             <select
//               className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-green-400 transition"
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
//             className="w-full bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition"
//           >
//             {loading ? "Registering..." : "Register"}
//           </motion.button>
//         </form>

//         {/* Google Login */}
//         <motion.a
//           href="http://localhost:5000/api/auth/google"
//           whileHover={{ scale: 1.03 }}
//           className="w-full bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition flex justify-center items-center mt-4"
//         >
//           Register with Google
//         </motion.a>

//         {/* NFC Placeholder */}
//         <motion.div
//           whileHover={{ scale: 1.02 }}
//           className="mt-4 text-center text-gray-600 border border-dashed p-4 rounded-lg"
//         >
//           🔐 NFC registration coming soon
//         </motion.div>

//         <motion.p className="text-center mt-4 text-gray-600">
//           Already have an account?{" "}
//           <a href="/login" className="text-green-600 font-semibold">
//             Login
//           </a>
//         </motion.p>
//       </motion.div>
//     </motion.div>
//   );
// };

// export default Register;
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // user or admin
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        role,
      });

      setSuccess("Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }

    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200 px-4"
    >
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg bg-white shadow-2xl rounded-3xl border-t-8 border-yellow-500 p-10 relative"
      >
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
          BuildPro Register
        </h2>

        {error && (
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center font-medium"
          >
            {error}
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-green-100 text-green-700 p-3 rounded mb-4 text-center font-medium"
          >
            {success}
          </motion.div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          <motion.div whileFocus={{ scale: 1.02 }}>
            <label className="block font-semibold mb-2 text-gray-700">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full border-2 border-gray-300 p-3 rounded-xl focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </motion.div>

          <motion.div whileFocus={{ scale: 1.02 }}>
            <label className="block font-semibold mb-2 text-gray-700">Email</label>
            <input
              type="email"
              placeholder="john@example.com"
              className="w-full border-2 border-gray-300 p-3 rounded-xl focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </motion.div>

          <motion.div whileFocus={{ scale: 1.02 }}>
            <label className="block font-semibold mb-2 text-gray-700">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full border-2 border-gray-300 p-3 rounded-xl focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }}>
            <label className="block font-semibold mb-2 text-gray-700">Role</label>
            <select
              className="w-full border-2 border-gray-300 p-3 rounded-xl focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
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
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold p-3 rounded-xl transition shadow-lg"
          >
            {loading ? "Registering..." : "Register"}
          </motion.button>
        </form>

        <motion.p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-yellow-500 font-semibold hover:underline">
            Login
          </a>
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

export default Register;
