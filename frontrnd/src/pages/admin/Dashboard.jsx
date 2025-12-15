// import React, { useState, useEffect } from "react";
// import {
//   LayoutDashboard,
//   Package,
//   Wrench,
//   Truck,
//   FileText,
//   Settings,
//   HardHat,
//   Menu,
//   X,
//   TrendingUp,
//   DollarSign,
//   Users,
//   Activity,
//   Edit,
//   Trash2,
//   Plus
// } from "lucide-react";
// import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
// import { Button } from "../../components/ui/button";
// import { Badge } from "../../components/ui/badge";
// import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
// import { Input } from "../../components/ui/input";
// import { Label } from "../../components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
// import { productService } from "../../services/productService";
// import { rentalService } from "../../services/rentalService";
// import { serviceService } from "../../services/serviceService";

// const sidebarItems = [
//   { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
//   { icon: Package, label: "Products", id: "products" },
//   { icon: Wrench, label: "Services", id: "services" },
//   { icon: Truck, label: "Rentals", id: "rentals" },
//   { icon: FileText, label: "Invoices", id: "invoices" },
//   { icon: Settings, label: "Settings", id: "settings" },
// ];

// const statsData = [
//   { icon: DollarSign, label: "Total Sales", value: "$127,450", change: "+12.5%", color: "bg-green-500" },
//   { icon: Truck, label: "Active Rentals", value: "24", change: "+8.2%", color: "bg-blue-500" },
//   { icon: Activity, label: "Total Projects", value: "156", change: "+23.1%", color: "bg-yellow-500" },
//   { icon: Users, label: "New Clients", value: "89", change: "+15.3%", color: "bg-purple-500" },
// ];

// const productsData = [
//   { id: 1, image: "https://images.unsplash.com/photo-1764046155508-de958b4eccec?w=100", name: "Premium Portland Cement", category: "Cement", price: "$12.99", stock: 450, status: "In Stock" },
//   { id: 2, image: "https://images.unsplash.com/photo-1761479867761-7a8b11f54449?w=100", name: "Steel Rebar Grade 60", category: "Steel", price: "$45.00", stock: 280, status: "In Stock" },
//   { id: 3, image: "https://images.unsplash.com/photo-1699625809637-31c6f327ac96?w=100", name: "Red Clay Bricks", category: "Bricks", price: "$0.65", stock: 15000, status: "In Stock" },
//   { id: 4, image: "https://images.unsplash.com/photo-1649034872337-feaa751786ae?w=100", name: "Hydraulic Excavator", category: "Machinery", price: "$450/day", stock: 3, status: "Available" },
//   { id: 5, image: "https://images.unsplash.com/photo-1690719744562-249937b9c03a?w=100", name: "Concrete Mixer Truck", category: "Machinery", price: "$350/day", stock: 2, status: "Rented" },
// ];

// export default function Dashboard() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [products, setProducts] = useState([]);
//   const [rentals, setRentals] = useState([]);
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [productForm, setProductForm] = useState({
//     name: '',
//     category: '',
//     price: '',
//     unit: '',
//     stock: '',
//     image: ''
//   });
//   const [rentalForm, setRentalForm] = useState({
//     name: '',
//     image: '',
//     dailyPrice: '',
//     weeklyPrice: '',
//     monthlyPrice: '',
//     stock: ''
//   });
//   const [serviceForm, setServiceForm] = useState({
//     title: '',
//     description: '',
//     price: '',
//     image: ''
//   });
//   const [editingProduct, setEditingProduct] = useState(null);
//   const [editingRental, setEditingRental] = useState(null);
//   const [editingService, setEditingService] = useState(null);

//   useEffect(() => {
//     fetchProducts();
//     fetchRentals();
//     fetchServices();
//   }, []);

//   const fetchProducts = async () => {
//     try {
//       const response = await productService.getAll();
//       setProducts(response.data);
//     } catch (error) {
//       console.error('Error fetching products:', error);
//     }
//   };

//   const fetchRentals = async () => {
//     try {
//       const response = await rentalService.getAll();
//       setRentals(response.data);
//     } catch (error) {
//       console.error('Error fetching rentals:', error);
//     }
//   };

//   const fetchServices = async () => {
//     try {
//       const response = await serviceService.getAll();
//       setServices(response.data);
//     } catch (error) {
//       console.error('Error fetching services:', error);
//     }
//   };

//   const handleRentalSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const rentalData = {
//         name: rentalForm.name,
//         image: rentalForm.image,
//         pricing: {
//           daily: parseFloat(rentalForm.dailyPrice),
//           weekly: parseFloat(rentalForm.weeklyPrice),
//           monthly: parseFloat(rentalForm.monthlyPrice)
//         },
//         stock: parseInt(rentalForm.stock)
//       };
//       if (editingRental) {
//         await rentalService.update(editingRental._id, rentalData);
//         setEditingRental(null);
//       } else {
//         await rentalService.create(rentalData);
//       }
//       setRentalForm({
//         name: '',
//         image: '',
//         dailyPrice: '',
//         weeklyPrice: '',
//         monthlyPrice: '',
//         stock: ''
//       });
//       fetchRentals();
//     } catch (error) {
//       console.error('Error saving rental:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEditProduct = (product) => {
//     setEditingProduct(product);
//     setProductForm({
//       name: product.name,
//       category: product.category,
//       price: product.price,
//       unit: product.unit || '',
//       stock: product.stock,
//       image: product.image
//     });
//     setActiveTab('products');
//   };

//   const handleDeleteProduct = async (id) => {
//     if (window.confirm('Are you sure you want to delete this product?')) {
//       try {
//         await productService.delete(id);
//         fetchProducts();
//       } catch (error) {
//         console.error('Error deleting product:', error);
//       }
//     }
//   };

//   const handleEditRental = (rental) => {
//     setEditingRental(rental);
//     setRentalForm({
//       name: rental.name,
//       image: rental.image,
//       dailyPrice: rental.pricing?.daily || '',
//       weeklyPrice: rental.pricing?.weekly || '',
//       monthlyPrice: rental.pricing?.monthly || '',
//       stock: rental.stock
//     });
//     setActiveTab('rentals');
//   };

//   const handleDeleteRental = async (id) => {
//     if (window.confirm('Are you sure you want to delete this rental?')) {
//       try {
//         await rentalService.delete(id);
//         fetchRentals();
//       } catch (error) {
//         console.error('Error deleting rental:', error);
//       }
//     }
//   };

//   const handleServiceSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const serviceData = {
//         title: serviceForm.title,
//         description: serviceForm.description,
//         price: parseFloat(serviceForm.price) || 0,
//         image: serviceForm.image
//       };
//       if (editingService) {
//         await serviceService.update(editingService._id, serviceData);
//         setEditingService(null);
//       } else {
//         await serviceService.create(serviceData);
//       }
//       setServiceForm({
//         title: '',
//         description: '',
//         price: '',
//         image: ''
//       });
//       fetchServices();
//     } catch (error) {
//       console.error('Error saving service:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEditService = (service) => {
//     setEditingService(service);
//     setServiceForm({
//       title: service.title,
//       description: service.description,
//       price: service.price || '',
//       image: service.image
//     });
//     setActiveTab('services');
//   };

//   const handleDeleteService = async (id) => {
//     if (window.confirm('Are you sure you want to delete this service?')) {
//       try {
//         await serviceService.delete(id);
//         fetchServices();
//       } catch (error) {
//         console.error('Error deleting service:', error);
//       }
//     }
//   };

//   const handleProductSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       if (editingProduct) {
//         await productService.update(editingProduct._id, productForm);
//         setEditingProduct(null);
//       } else {
//         await productService.create(productForm);
//       }
//       setProductForm({
//         name: '',
//         category: '',
//         price: '',
//         unit: '',
//         stock: '',
//         image: ''
//       });
//       fetchProducts();
//     } catch (error) {
//       console.error('Error saving product:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       {/* Sidebar */}
//       <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
//         <div className="p-6 border-b border-gray-800">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <div className="bg-yellow-400 p-2 rounded-lg">
//                 <HardHat className="w-6 h-6 text-black" />
//               </div>
//               <span>BuildPro Admin</span>
//             </div>
//             <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 hover:bg-gray-800 rounded">
//               <X className="w-5 h-5" />
//             </button>
//           </div>
//         </div>

//         <nav className="p-4 space-y-2">
//           {sidebarItems.map((item) => {
//             const Icon = item.icon;
//             return (
//               <button
//                 key={item.id}
//                 onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
//                 className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === item.id ? "bg-yellow-400 text-black" : "hover:bg-gray-800"}`}
//               >
//                 <Icon className="w-5 h-5" />
//                 <span>{item.label}</span>
//               </button>
//             );
//           })}
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col min-h-screen">
//         <header className="bg-white shadow-sm sticky top-0 z-40">
//           <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
//             <div className="flex items-center gap-4">
//               <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
//                 <Menu className="w-6 h-6" />
//               </button>
//               <h1 className="text-black">Admin Dashboard</h1>
//             </div>
//             <div className="flex items-center gap-4">
//               <Button className="bg-yellow-400 hover:bg-yellow-500 text-black">
//                 <Plus className="w-4 h-4 mr-2" />
//                 New Item
//               </Button>
//             </div>
//           </div>
//         </header>

//         <main className="flex-1 p-4 sm:p-6 lg:p-8">
//           {activeTab === "dashboard" && (
//             <div className="space-y-6">
//               {/* Stats */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//                 {statsData.map((stat, index) => {
//                   const Icon = stat.icon;
//                   return (
//                     <Card key={index}>
//                       <CardContent className="p-6">
//                         <div className="flex items-start justify-between mb-4">
//                           <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
//                             <Icon className="w-6 h-6 text-white" />
//                           </div>
//                           <Badge variant="outline" className="text-green-600 border-green-600">{stat.change}</Badge>
//                         </div>
//                         <p className="text-gray-600 mb-1">{stat.label}</p>
//                         <p className="text-2xl text-black">{stat.value}</p>
//                       </CardContent>
//                     </Card>
//                   );
//                 })}
//               </div>

//               {/* Products Table */}
//               <Card>
//                 <CardHeader>
//                   <div className="flex items-center justify-between">
//                     <CardTitle>Recent Products & Equipment</CardTitle>
//                     <Button variant="outline" size="sm">View All</Button>
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="overflow-x-auto">
//                     <table className="w-full">
//                       <thead className="border-b">
//                         <tr className="text-left">
//                           <th className="pb-3 pr-4">Image</th>
//                           <th className="pb-3 pr-4">Name</th>
//                           <th className="pb-3 pr-4">Category</th>
//                           <th className="pb-3 pr-4">Price</th>
//                           <th className="pb-3 pr-4">Stock</th>
//                           <th className="pb-3 pr-4">Status</th>
//                           <th className="pb-3">Actions</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {productsData.map((product) => (
//                           <tr key={product.id} className="border-b last:border-0">
//                             <td className="py-4 pr-4">
//                               <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
//                                 <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
//                               </div>
//                             </td>
//                             <td className="py-4 pr-4 text-black">{product.name}</td>
//                             <td className="py-4 pr-4 text-gray-600">{product.category}</td>
//                             <td className="py-4 pr-4 text-black">{product.price}</td>
//                             <td className="py-4 pr-4 text-gray-600">{product.stock}</td>
//                             <td className="py-4 pr-4">
//                               <Badge className={product.status === "In Stock" || product.status === "Available" ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-orange-100 text-orange-700 hover:bg-orange-100"}>{product.status}</Badge>
//                             </td>
//                             <td className="py-4">
//                               <div className="flex gap-2">
//                                 <Button variant="ghost" size="sm" onClick={() => handleEditProduct(product)}><Edit className="w-4 h-4" /></Button>
//                                 <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteProduct(product._id)}><Trash2 className="w-4 h-4" /></Button>
//                               </div>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           )}

//           {activeTab === "products" && (
//             <div className="space-y-6">
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Manage Products</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <form onSubmit={handleProductSubmit} className="space-y-4">
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                       <div>
//                         <Label htmlFor="productName">Name</Label>
//                         <Input
//                           id="productName"
//                           placeholder="Product name"
//                           value={productForm.name}
//                           onChange={(e) => setProductForm({...productForm, name: e.target.value})}
//                           required
//                         />
//                       </div>
//                       <div>
//                         <Label htmlFor="productCategory">Category</Label>
//                         <Select value={productForm.category} onValueChange={(value) => setProductForm({...productForm, category: value})}>
//                           <SelectTrigger>
//                             <SelectValue placeholder="Select category" />
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value="Cement">Cement</SelectItem>
//                             <SelectItem value="Steel">Steel</SelectItem>
//                             <SelectItem value="Bricks">Bricks</SelectItem>
//                             <SelectItem value="Blocks">Blocks</SelectItem>
//                             <SelectItem value="Concrete">Concrete</SelectItem>
//                             <SelectItem value="Wood">Wood</SelectItem>
//                             <SelectItem value="Roofing">Roofing</SelectItem>
//                             <SelectItem value="Sand">Sand</SelectItem>
//                             <SelectItem value="Aggregate">Aggregate</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>
//                       <div>
//                         <Label htmlFor="productPrice">Price</Label>
//                         <Input
//                           id="productPrice"
//                           type="number"
//                           placeholder="0.00"
//                           value={productForm.price}
//                           onChange={(e) => setProductForm({...productForm, price: e.target.value})}
//                           required
//                         />
//                       </div>
//                       <div>
//                         <Label htmlFor="productUnit">Unit</Label>
//                         <Input
//                           id="productUnit"
//                           placeholder="e.g., bag, kg"
//                           value={productForm.unit}
//                           onChange={(e) => setProductForm({...productForm, unit: e.target.value})}
//                         />
//                       </div>
//                       <div>
//                         <Label htmlFor="productStock">Stock</Label>
//                         <Input
//                           id="productStock"
//                           type="number"
//                           placeholder="0"
//                           value={productForm.stock}
//                           onChange={(e) => setProductForm({...productForm, stock: e.target.value})}
//                           required
//                         />
//                       </div>
//                       <div>
//                         <Label htmlFor="productImage">Image URL</Label>
//                         <Input
//                           id="productImage"
//                           placeholder="Image URL"
//                           value={productForm.image}
//                           onChange={(e) => setProductForm({...productForm, image: e.target.value})}
//                         />
//                       </div>
//                     </div>
//                     <Button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-black" disabled={loading}>
//                       <Plus className="w-4 h-4 mr-2" />
//                       {loading ? "Saving..." : editingProduct ? "Update Product" : "Add Product"}
//                     </Button>
//                   </form>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardHeader>
//                   <CardTitle>Existing Products</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="overflow-x-auto">
//                     <table className="w-full">
//                       <thead className="border-b">
//                         <tr className="text-left">
//                           <th className="pb-3 pr-4">Image</th>
//                           <th className="pb-3 pr-4">Name</th>
//                           <th className="pb-3 pr-4">Category</th>
//                           <th className="pb-3 pr-4">Price</th>
//                           <th className="pb-3 pr-4">Stock</th>
//                           <th className="pb-3">Actions</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {products.map((product) => (
//                           <tr key={product.id} className="border-b last:border-0">
//                             <td className="py-4 pr-4">
//                               <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
//                                 <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
//                               </div>
//                             </td>
//                             <td className="py-4 pr-4 text-black">{product.name}</td>
//                             <td className="py-4 pr-4 text-gray-600">{product.category}</td>
//                             <td className="py-4 pr-4 text-black">${product.price}</td>
//                             <td className="py-4 pr-4 text-gray-600">{product.stock}</td>
//                             <td className="py-4">
//                               <div className="flex gap-2">
//                                 <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
//                                 <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700"><Trash2 className="w-4 h-4" /></Button>
//                               </div>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           )}

//           {activeTab === "services" && (
//             <div className="space-y-6">
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Manage Services</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <form onSubmit={handleServiceSubmit} className="space-y-4">
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                       <div>
//                         <Label htmlFor="serviceTitle">Title</Label>
//                         <Input
//                           id="serviceTitle"
//                           placeholder="Service title"
//                           value={serviceForm.title}
//                           onChange={(e) => setServiceForm({...serviceForm, title: e.target.value})}
//                           required
//                         />
//                       </div>
//                       <div>
//                         <Label htmlFor="serviceDescription">Description</Label>
//                         <Input
//                           id="serviceDescription"
//                           placeholder="Service description"
//                           value={serviceForm.description}
//                           onChange={(e) => setServiceForm({...serviceForm, description: e.target.value})}
//                         />
//                       </div>
//                       <div>
//                         <Label htmlFor="servicePrice">Price</Label>
//                         <Input
//                           id="servicePrice"
//                           type="number"
//                           placeholder="0.00"
//                           value={serviceForm.price}
//                           onChange={(e) => setServiceForm({...serviceForm, price: e.target.value})}
//                         />
//                       </div>
//                       <div className="md:col-span-3">
//                         <Label htmlFor="serviceImage">Image URL</Label>
//                         <Input
//                           id="serviceImage"
//                           placeholder="Image URL"
//                           value={serviceForm.image}
//                           onChange={(e) => setServiceForm({...serviceForm, image: e.target.value})}
//                         />
//                       </div>
//                     </div>
//                     <Button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-black" disabled={loading}>
//                       <Plus className="w-4 h-4 mr-2" />
//                       {loading ? "Saving..." : editingService ? "Update Service" : "Add Service"}
//                     </Button>
//                   </form>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardHeader>
//                   <CardTitle>Existing Services</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="overflow-x-auto">
//                     <table className="w-full">
//                       <thead className="border-b">
//                         <tr className="text-left">
//                           <th className="pb-3 pr-4">Image</th>
//                           <th className="pb-3 pr-4">Title</th>
//                           <th className="pb-3 pr-4">Description</th>
//                           <th className="pb-3 pr-4">Price</th>
//                           <th className="pb-3">Actions</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {services.map((service) => (
//                           <tr key={service._id} className="border-b last:border-0">
//                             <td className="py-4 pr-4">
//                               <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
//                                 <ImageWithFallback src={service.image} alt={service.title} className="w-full h-full object-cover" />
//                               </div>
//                             </td>
//                             <td className="py-4 pr-4 text-black">{service.title}</td>
//                             <td className="py-4 pr-4 text-gray-600">{service.description}</td>
//                             <td className="py-4 pr-4 text-black">${service.price || 0}</td>
//                             <td className="py-4">
//                               <div className="flex gap-2">
//                                 <Button variant="ghost" size="sm" onClick={() => handleEditService(service)}><Edit className="w-4 h-4" /></Button>
//                                 <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteService(service._id)}><Trash2 className="w-4 h-4" /></Button>
//                               </div>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           )}

//           {activeTab === "rentals" && (
//             <div className="space-y-6">
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Manage Rentals</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <form onSubmit={handleRentalSubmit} className="space-y-4">
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                       <div>
//                         <Label htmlFor="rentalName">Name</Label>
//                         <Input
//                           id="rentalName"
//                           placeholder="Equipment name"
//                           value={rentalForm.name}
//                           onChange={(e) => setRentalForm({...rentalForm, name: e.target.value})}
//                           required
//                         />
//                       </div>
//                       <div>
//                         <Label htmlFor="rentalImage">Image URL</Label>
//                         <Input
//                           id="rentalImage"
//                           placeholder="Image URL"
//                           value={rentalForm.image}
//                           onChange={(e) => setRentalForm({...rentalForm, image: e.target.value})}
//                         />
//                       </div>
//                       <div>
//                         <Label htmlFor="dailyPrice">Daily Price</Label>
//                         <Input
//                           id="dailyPrice"
//                           type="number"
//                           placeholder="0.00"
//                           value={rentalForm.dailyPrice}
//                           onChange={(e) => setRentalForm({...rentalForm, dailyPrice: e.target.value})}
//                           required
//                         />
//             </div>
//           )}
//         </main>
//       </div>

//       {/* Overlay */}
//       {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />}
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Package,
  Wrench,
  Truck,
  FileText,
  Settings,
  HardHat,
  Menu,
  X,
  TrendingUp,
  DollarSign,
  Users,
  Activity,
  Edit,
  Trash2,
  Plus
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { productService } from "../../services/productService";
import { rentalService } from "../../services/rentalService";
import { serviceService } from "../../services/serviceService";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: Package, label: "Products", id: "products" },
  { icon: Wrench, label: "Services", id: "services" },
  { icon: Truck, label: "Rentals", id: "rentals" },
  { icon: FileText, label: "Invoices", id: "invoices" },
  { icon: Settings, label: "Settings", id: "settings" },
];

const statsData = [
  { icon: DollarSign, label: "Total Sales", value: "$127,450", change: "+12.5%", color: "bg-green-500" },
  { icon: Truck, label: "Active Rentals", value: "24", change: "+8.2%", color: "bg-blue-500" },
  { icon: Activity, label: "Total Projects", value: "156", change: "+23.1%", color: "bg-yellow-500" },
  { icon: Users, label: "New Clients", value: "89", change: "+15.3%", color: "bg-purple-500" },
];

const productsData = [
  { id: 1, image: "https://images.unsplash.com/photo-1764046155508-de958b4eccec?w=100", name: "Premium Portland Cement", category: "Cement", price: "12.99", stock: 450, status: "In Stock" },
  { id: 2, image: "https://images.unsplash.com/photo-1761479867761-7a8b11f54449?w=100", name: "Steel Rebar Grade 60", category: "Steel", price: "45.00", stock: 280, status: "In Stock" },
  { id: 3, image: "https://images.unsplash.com/photo-1699625809637-31c6f327ac96?w=100", name: "Red Clay Bricks", category: "Bricks", price: "0.65", stock: 15000, status: "In Stock" },
  { id: 4, image: "https://images.unsplash.com/photo-1649034872337-feaa751786ae?w=100", name: "Hydraulic Excavator", category: "Machinery", price: "450/day", stock: 3, status: "Available" },
  { id: 5, image: "https://images.unsplash.com/photo-1690719744562-249937b9c03a?w=100", name: "Concrete Mixer Truck", category: "Machinery", price: "350/day", stock: 2, status: "Rented" },
];

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [products, setProducts] = useState([]);
  const [rentals, setRentals] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [productForm, setProductForm] = useState({
    name: '',
    category: '',
    price: '',
    unit: '',
    stock: '',
    image: ''
  });
  const [rentalForm, setRentalForm] = useState({
    name: '',
    image: '',
    dailyPrice: '',
    weeklyPrice: '',
    monthlyPrice: '',
    stock: ''
  });
  const [serviceForm, setServiceForm] = useState({
    title: '',
    description: '',
    price: '',
    image: ''
  });
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingRental, setEditingRental] = useState(null);
  const [editingService, setEditingService] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchRentals();
    fetchServices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productService.getAll();
      setProducts(response.data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };
const fetchRentals = async () => {
  try {
    const response = await rentalService.getAll();

    // Make sure rentals is always an array
    const rentalArray = response.data?.rentals || response.data || [];
    setRentals(Array.isArray(rentalArray) ? rentalArray : []);
  } catch (error) {
    console.error('Error fetching rentals:', error);
    setRentals([]); // fallback
  }
};

  // const fetchRentals = async () => {
  //   try {
  //     const response = await rentalService.getAll();
  //     setRentals(response.data || []);
  //   } catch (error) {
  //     console.error('Error fetching rentals:', error);
  //   }
  // };

  const fetchServices = async () => {
    try {
      const response = await serviceService.getAll();
      setServices(response.data || []);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  const handleRentalSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const rentalData = {
        name: rentalForm.name,
        image: rentalForm.image,
        pricing: {
          daily: parseFloat(rentalForm.dailyPrice) || 0,
          weekly: parseFloat(rentalForm.weeklyPrice) || 0,
          monthly: parseFloat(rentalForm.monthlyPrice) || 0
        },
        stock: parseInt(rentalForm.stock || "0", 10) || 0
      };
      if (editingRental) {
        await rentalService.update(editingRental._id, rentalData);
        setEditingRental(null);
      } else {
        await rentalService.create(rentalData);
      }
      setRentalForm({
        name: '',
        image: '',
        dailyPrice: '',
        weeklyPrice: '',
        monthlyPrice: '',
        stock: ''
      });
      fetchRentals();
    } catch (error) {
      console.error('Error saving rental:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      category: product.category,
      price: product.price,
      unit: product.unit || '',
      stock: product.stock,
      image: product.image
    });
    setActiveTab('products');
  };

  const handleDeleteProduct = async (id) => {
    if (!id) return;
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.delete(id);
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const handleEditRental = (rental) => {
    setEditingRental(rental);
    setRentalForm({
      name: rental.name,
      image: rental.image,
      dailyPrice: rental.pricing?.daily || '',
      weeklyPrice: rental.pricing?.weekly || '',
      monthlyPrice: rental.pricing?.monthly || '',
      stock: rental.stock || ''
    });
    setActiveTab('rentals');
  };

  const handleDeleteRental = async (id) => {
    if (!id) return;
    if (window.confirm('Are you sure you want to delete this rental?')) {
      try {
        await rentalService.delete(id);
        fetchRentals();
      } catch (error) {
        console.error('Error deleting rental:', error);
      }
    }
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const serviceData = {
        title: serviceForm.title,
        description: serviceForm.description,
        price: parseFloat(serviceForm.price) || 0,
        image: serviceForm.image
      };
      if (editingService) {
        await serviceService.update(editingService._id, serviceData);
        setEditingService(null);
      } else {
        await serviceService.create(serviceData);
      }
      setServiceForm({
        title: '',
        description: '',
        price: '',
        image: ''
      });
      fetchServices();
    } catch (error) {
      console.error('Error saving service:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditService = (service) => {
    setEditingService(service);
    setServiceForm({
      title: service.title,
      description: service.description,
      price: service.price || '',
      image: service.image
    });
    setActiveTab('services');
  };

  const handleDeleteService = async (id) => {
    if (!id) return;
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await serviceService.delete(id);
        fetchServices();
      } catch (error) {
        console.error('Error deleting service:', error);
      }
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...productForm,
        price: parseFloat(productForm.price) || productForm.price
      };
      if (editingProduct) {
        await productService.update(editingProduct._id, payload);
        setEditingProduct(null);
      } else {
        await productService.create(payload);
      }
      setProductForm({
        name: '',
        category: '',
        price: '',
        unit: '',
        stock: '',
        image: ''
      });
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-yellow-400 p-2 rounded-lg">
                <HardHat className="w-6 h-6 text-black" />
              </div>
              <span>BuildPro Admin</span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 hover:bg-gray-800 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === item.id ? "bg-yellow-400 text-black" : "hover:bg-gray-800"}`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="bg-white shadow-sm sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-black">Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button className="bg-yellow-400 hover:bg-yellow-500 text-black">
                <Plus className="w-4 h-4 mr-2" />
                New Item
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {statsData.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <Badge variant="outline" className="text-green-600 border-green-600">{stat.change}</Badge>
                        </div>
                        <p className="text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl text-black">{stat.value}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Products Table */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Recent Products & Equipment</CardTitle>
                    <Button variant="outline" size="sm">View All</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b">
                        <tr className="text-left">
                          <th className="pb-3 pr-4">Image</th>
                          <th className="pb-3 pr-4">Name</th>
                          <th className="pb-3 pr-4">Category</th>
                          <th className="pb-3 pr-4">Price</th>
                          <th className="pb-3 pr-4">Stock</th>
                          <th className="pb-3 pr-4">Status</th>
                          <th className="pb-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {productsData.map((product) => (
                          <tr key={product.id} className="border-b last:border-0">
                            <td className="py-4 pr-4">
                              <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
                                <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
                              </div>
                            </td>
                            <td className="py-4 pr-4 text-black">{product.name}</td>
                            <td className="py-4 pr-4 text-gray-600">{product.category}</td>
                            <td className="py-4 pr-4 text-black">{product.price}</td>
                            <td className="py-4 pr-4 text-gray-600">{product.stock}</td>
                            <td className="py-4 pr-4">
                              <Badge className={product.status === "In Stock" || product.status === "Available" ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-orange-100 text-orange-700 hover:bg-orange-100"}>{product.status}</Badge>
                            </td>
                            <td className="py-4">
                              <div className="flex gap-2">
                                <Button variant="ghost" size="sm" onClick={() => handleEditProduct(product)}><Edit className="w-4 h-4" /></Button>
                                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteProduct(product.id)}><Trash2 className="w-4 h-4" /></Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "products" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Manage Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProductSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="productName">Name</Label>
                        <Input
                          id="productName"
                          placeholder="Product name"
                          value={productForm.name}
                          onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="productCategory">Category</Label>
                        <Select value={productForm.category} onValueChange={(value) => setProductForm({...productForm, category: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Cement">Cement</SelectItem>
                            <SelectItem value="Steel">Steel</SelectItem>
                            <SelectItem value="Bricks">Bricks</SelectItem>
                            <SelectItem value="Blocks">Blocks</SelectItem>
                            <SelectItem value="Concrete">Concrete</SelectItem>
                            <SelectItem value="Wood">Wood</SelectItem>
                            <SelectItem value="Roofing">Roofing</SelectItem>
                            <SelectItem value="Sand">Sand</SelectItem>
                            <SelectItem value="Aggregate">Aggregate</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="productPrice">Price</Label>
                        <Input
                          id="productPrice"
                          type="number"
                          placeholder="0.00"
                          value={productForm.price}
                          onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="productUnit">Unit</Label>
                        <Input
                          id="productUnit"
                          placeholder="e.g., bag, kg"
                          value={productForm.unit}
                          onChange={(e) => setProductForm({...productForm, unit: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="productStock">Stock</Label>
                        <Input
                          id="productStock"
                          type="number"
                          placeholder="0"
                          value={productForm.stock}
                          onChange={(e) => setProductForm({...productForm, stock: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="productImage">Image URL</Label>
                        <Input
                          id="productImage"
                          placeholder="Image URL"
                          value={productForm.image}
                          onChange={(e) => setProductForm({...productForm, image: e.target.value})}
                        />
                      </div>
                    </div>
                    <Button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-black" disabled={loading}>
                      <Plus className="w-4 h-4 mr-2" />
                      {loading ? "Saving..." : editingProduct ? "Update Product" : "Add Product"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Existing Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b">
                        <tr className="text-left">
                          <th className="pb-3 pr-4">Image</th>
                          <th className="pb-3 pr-4">Name</th>
                          <th className="pb-3 pr-4">Category</th>
                          <th className="pb-3 pr-4">Price</th>
                          <th className="pb-3 pr-4">Stock</th>
                          <th className="pb-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map((product) => (
                          <tr key={product._id || product.id} className="border-b last:border-0">
                            <td className="py-4 pr-4">
                              <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
                                <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
                              </div>
                            </td>
                            <td className="py-4 pr-4 text-black">{product.name}</td>
                            <td className="py-4 pr-4 text-gray-600">{product.category}</td>
                            <td className="py-4 pr-4 text-black">${product.price}</td>
                            <td className="py-4 pr-4 text-gray-600">{product.stock}</td>
                            <td className="py-4">
                              <div className="flex gap-2">
                                <Button variant="ghost" size="sm" onClick={() => handleEditProduct(product)}><Edit className="w-4 h-4" /></Button>
                                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteProduct(product._id || product.id)}><Trash2 className="w-4 h-4" /></Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "services" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Manage Services</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleServiceSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="serviceTitle">Title</Label>
                        <Input
                          id="serviceTitle"
                          placeholder="Service title"
                          value={serviceForm.title}
                          onChange={(e) => setServiceForm({...serviceForm, title: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="serviceDescription">Description</Label>
                        <Input
                          id="serviceDescription"
                          placeholder="Service description"
                          value={serviceForm.description}
                          onChange={(e) => setServiceForm({...serviceForm, description: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="servicePrice">Price</Label>
                        <Input
                          id="servicePrice"
                          type="number"
                          placeholder="0.00"
                          value={serviceForm.price}
                          onChange={(e) => setServiceForm({...serviceForm, price: e.target.value})}
                        />
                      </div>
                      <div className="md:col-span-3">
                        <Label htmlFor="serviceImage">Image URL</Label>
                        <Input
                          id="serviceImage"
                          placeholder="Image URL"
                          value={serviceForm.image}
                          onChange={(e) => setServiceForm({...serviceForm, image: e.target.value})}
                        />
                      </div>
                    </div>
                    <Button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-black" disabled={loading}>
                      <Plus className="w-4 h-4 mr-2" />
                      {loading ? "Saving..." : editingService ? "Update Service" : "Add Service"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Existing Services</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b">
                        <tr className="text-left">
                          <th className="pb-3 pr-4">Image</th>
                          <th className="pb-3 pr-4">Title</th>
                          <th className="pb-3 pr-4">Description</th>
                          <th className="pb-3 pr-4">Price</th>
                          <th className="pb-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {services.map((service) => (
                          <tr key={service._id} className="border-b last:border-0">
                            <td className="py-4 pr-4">
                              <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
                                <ImageWithFallback src={service.image} alt={service.title} className="w-full h-full object-cover" />
                              </div>
                            </td>
                            <td className="py-4 pr-4 text-black">{service.title}</td>
                            <td className="py-4 pr-4 text-gray-600">{service.description}</td>
                            <td className="py-4 pr-4 text-black">${service.price || 0}</td>
                            <td className="py-4">
                              <div className="flex gap-2">
                                <Button variant="ghost" size="sm" onClick={() => handleEditService(service)}><Edit className="w-4 h-4" /></Button>
                                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteService(service._id)}><Trash2 className="w-4 h-4" /></Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "rentals" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Manage Rentals</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleRentalSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="rentalName">Name</Label>
                        <Input
                          id="rentalName"
                          placeholder="Equipment name"
                          value={rentalForm.name}
                          onChange={(e) => setRentalForm({...rentalForm, name: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="rentalImage">Image URL</Label>
                        <Input
                          id="rentalImage"
                          placeholder="Image URL"
                          value={rentalForm.image}
                          onChange={(e) => setRentalForm({...rentalForm, image: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="dailyPrice">Daily Price</Label>
                        <Input
                          id="dailyPrice"
                          type="number"
                          placeholder="0.00"
                          value={rentalForm.dailyPrice}
                          onChange={(e) => setRentalForm({...rentalForm, dailyPrice: e.target.value})}
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="weeklyPrice">Weekly Price</Label>
                        <Input
                          id="weeklyPrice"
                          type="number"
                          placeholder="0.00"
                          value={rentalForm.weeklyPrice}
                          onChange={(e) => setRentalForm({...rentalForm, weeklyPrice: e.target.value})}
                        />
                      </div>

                      <div>
                        <Label htmlFor="monthlyPrice">Monthly Price</Label>
                        <Input
                          id="monthlyPrice"
                          type="number"
                          placeholder="0.00"
                          value={rentalForm.monthlyPrice}
                          onChange={(e) => setRentalForm({...rentalForm, monthlyPrice: e.target.value})}
                        />
                      </div>

                      <div>
                        <Label htmlFor="rentalStock">Stock</Label>
                        <Input
                          id="rentalStock"
                          type="number"
                          placeholder="0"
                          value={rentalForm.stock}
                          onChange={(e) => setRentalForm({...rentalForm, stock: e.target.value})}
                        />
                      </div>
                    </div>

                    <Button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-black" disabled={loading}>
                      <Plus className="w-4 h-4 mr-2" />
                      {loading ? "Saving..." : editingRental ? "Update Rental" : "Add Rental"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Existing Rentals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b">
                        <tr className="text-left">
                          <th className="pb-3 pr-4">Image</th>
                          <th className="pb-3 pr-4">Name</th>
                          <th className="pb-3 pr-4">Pricing</th>
                          <th className="pb-3 pr-4">Stock</th>
                          <th className="pb-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rentals.map((rental) => (
                          <tr key={rental._id} className="border-b last:border-0">
                            <td className="py-4 pr-4">
                              <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
                                <ImageWithFallback src={rental.image} alt={rental.name} className="w-full h-full object-cover" />
                              </div>
                            </td>
                            <td className="py-4 pr-4 text-black">{rental.name}</td>
                            <td className="py-4 pr-4 text-gray-600">
                              Daily: ${rental.pricing?.daily || 0} / Weekly: ${rental.pricing?.weekly || 0} / Monthly: ${rental.pricing?.monthly || 0}
                            </td>
                            <td className="py-4 pr-4 text-gray-600">{rental.stock}</td>
                            <td className="py-4">
                              <div className="flex gap-2">
                                <Button variant="ghost" size="sm" onClick={() => handleEditRental(rental)}><Edit className="w-4 h-4" /></Button>
                                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteRental(rental._id)}><Trash2 className="w-4 h-4" /></Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "invoices" && (
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Invoices</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Invoices area — add table or components as needed.</p>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "settings" && (
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Settings</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Settings area — add forms for company info, payment, etc.</p>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>

      {/* Overlay */}
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />}
    </div>
  );
}
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const AdminDashboard = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const token = localStorage.getItem("token");

//   const fetchUsers = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/admin/users", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setUsers(res.data);
//     } catch (err) {
//       console.log(err);
//     }
//     setLoading(false);
//   };

//   const verifyUser = async (id) => {
//     try {
//       await axios.patch(
//         `http://localhost:5000/api/admin/verify/${id}`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchUsers(); // Refresh list
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   return (
//     <div className="p-8">
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

//       {loading ? (
//         <p>Loading users...</p>
//       ) : (
//         <table className="min-w-full border">
//           <thead>
//             <tr className="bg-gray-200">
//               <th className="p-2 border">Name</th>
//               <th className="p-2 border">Email</th>
//               <th className="p-2 border">Verified</th>
//               <th className="p-2 border">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((user) => (
//               <tr key={user._id}>
//                 <td className="p-2 border">{user.name}</td>
//                 <td className="p-2 border">{user.email}</td>
//                 <td className="p-2 border">
//                   {user.isVerified ? "✅" : "❌"}
//                 </td>
//                 <td className="p-2 border">
//                   {!user.isVerified && (
//                     <button
//                       onClick={() => verifyUser(user._id)}
//                       className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
//                     >
//                       Verify
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default AdminDashboard;
