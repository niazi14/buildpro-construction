// import React, { useState, useEffect } from "react";
// import { ImageWithFallback } from "../components/figma/ImageWithFallback";
// import { Button } from "../components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
// import { Badge } from "../components/ui/badge";
// import { rentalService } from "../services/rentalService";

// export default function Rentals() {
//   const [machinery, setMachinery] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchMachinery = async () => {
//       try {
//         const response = await rentalService.getAll();
//         setMachinery(response.data);
//       } catch (error) {
//         console.error('Error fetching machinery:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMachinery();
//   }, []);

//   if (loading) {
//     return <div className="text-center py-16">Loading machinery...</div>;
//   }

//   return (
//     <div>
//       {/* Hero Section */}
//       <section className="bg-gray-900 text-white py-16 lg:py-24">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h1 className="mb-6">Machinery Rental</h1>
//           <p className="text-xl text-gray-300 max-w-3xl mx-auto">
//             Rent premium construction equipment at competitive rates. 
//             Well-maintained machinery with expert support to keep your project moving forward.
//           </p>
//         </div>
//       </section>

//       {/* Machinery List */}
//       <section className="py-16 lg:py-24">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
//           {machinery.map((machine) => (
//             <Card key={machine.id} className="overflow-hidden hover:shadow-lg transition-shadow">
//               <div className="grid md:grid-cols-3 gap-6">
//                 {/* Image */}
//                 <div className="md:col-span-1">
//                   <div className="h-full min-h-[250px] bg-gray-200">
//                     <ImageWithFallback
//                       src={machine.image}
//                       alt={machine.name}
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                 </div>

//                 {/* Details */}
//                 <div className="md:col-span-2 p-6">
//                   <CardHeader className="p-0 mb-6 flex justify-between items-start">
//                     <div>
//                       <CardTitle className="text-2xl mb-2">{machine.name}</CardTitle>
//                       <CardDescription>Heavy-duty construction equipment</CardDescription>
//                     </div>
//                     <Badge className="bg-yellow-400 text-black hover:bg-yellow-500">Available</Badge>
//                   </CardHeader>

//                   <CardContent className="p-0 mb-6">
//                     {/* Specifications */}
//                     <div className="mb-6">
//                       <h4 className="mb-3 text-black">Specifications</h4>
//                       <div className="grid grid-cols-2 gap-3">
//                         {Object.entries(machine.specs).map(([key, value]) => (
//                           <div key={key} className="flex justify-between p-3 bg-gray-50 rounded-lg">
//                             <span className="text-gray-600 capitalize">{key}:</span>
//                             <span>{value}</span>
//                           </div>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Pricing Table */}
//                     <div>
//                       <h4 className="mb-3 text-black">Rental Pricing</h4>
//                       <div className="grid grid-cols-3 gap-4">
//                         <div className="p-4 bg-gray-50 rounded-lg text-center">
//                           <p className="text-gray-600 mb-1">Daily</p>
//                           <p className="text-2xl text-yellow-600">${machine.pricing.daily}</p>
//                         </div>
//                         <div className="p-4 bg-gray-50 rounded-lg text-center">
//                           <p className="text-gray-600 mb-1">Weekly</p>
//                           <p className="text-2xl text-yellow-600">${machine.pricing.weekly}</p>
//                         </div>
//                         <div className="p-4 bg-gray-50 rounded-lg text-center">
//                           <p className="text-gray-600 mb-1">Monthly</p>
//                           <p className="text-2xl text-yellow-600">${machine.pricing.monthly}</p>
//                         </div>
//                       </div>
//                     </div>
//                   </CardContent>

//                   <Button className="w-full md:w-auto bg-yellow-400 hover:bg-yellow-500 text-black px-8">
//                     Rent Now
//                   </Button>
//                 </div>
//               </div>
//             </Card>
//           ))}
//         </div>
//       </section>

//       {/* Info Section */}
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid md:grid-cols-3 gap-8 text-center">
//             <div>
//               <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl">✓</span>
//               </div>
//               <h3 className="mb-2 text-black">Well-Maintained</h3>
//               <p className="text-gray-600">All equipment regularly serviced and inspected for optimal performance</p>
//             </div>
//             <div>
//               <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl">24/7</span>
//               </div>
//               <h3 className="mb-2 text-black">Support</h3>
//               <p className="text-gray-600">Round-the-clock technical support and emergency assistance</p>
//             </div>
//             <div>
//               <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl">🚚</span>
//               </div>
//               <h3 className="mb-2 text-black">Delivery</h3>
//               <p className="text-gray-600">Fast delivery and pickup service to your construction site</p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { rentalService } from "../services/rentalService";

export default function Rentals() {
  const [machinery, setMachinery] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMachinery = async () => {
      try {
        const response = await rentalService.getAll();

        console.log("Rentals API Response:", response.data);

        // FIX: Backend returns { rentals: [...] }
        setMachinery(response.data?.rentals || []);
      } catch (error) {
        console.error("Error fetching machinery:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMachinery();
  }, []);

  if (loading) {
    return <div className="text-center py-16">Loading machinery...</div>;
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6">Machinery Rental</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Rent premium construction equipment at competitive rates.
            Well-maintained machinery with expert support to keep your project moving forward.
          </p>
        </div>
      </section>

      {/* Machinery List */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {machinery.map((machine) => (
            <Card key={machine._id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Image */}
                <div className="md:col-span-1">
                  <div className="h-full min-h-[250px] bg-gray-200">
                    <ImageWithFallback
                      src={machine.image}
                      alt={machine.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Details */}
                <div className="md:col-span-2 p-6">
                  <CardHeader className="p-0 mb-6 flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl mb-2">{machine.name}</CardTitle>
                      <CardDescription>Heavy-duty construction equipment</CardDescription>
                    </div>
                    <Badge className="bg-yellow-400 text-black hover:bg-yellow-500">Available</Badge>
                  </CardHeader>

                  <CardContent className="p-0 mb-6">
                    {/* Specifications */}
                    <div className="mb-6">
                      <h4 className="mb-3 text-black">Specifications</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {machine.specs &&
                          Object.entries(machine.specs).map(([key, value]) => (
                            <div key={key} className="flex justify-between p-3 bg-gray-50 rounded-lg">
                              <span className="text-gray-600 capitalize">{key}:</span>
                              <span>{value}</span>
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Pricing Table */}
                    <div>
                      <h4 className="mb-3 text-black">Rental Pricing</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-50 rounded-lg text-center">
                          <p className="text-gray-600 mb-1">Daily</p>
                          <p className="text-2xl text-yellow-600">${machine.pricing?.daily}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg text-center">
                          <p className="text-gray-600 mb-1">Weekly</p>
                          <p className="text-2xl text-yellow-600">${machine.pricing?.weekly}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg text-center">
                          <p className="text-gray-600 mb-1">Monthly</p>
                          <p className="text-2xl text-yellow-600">${machine.pricing?.monthly}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>

                  <Button className="w-full md:w-auto bg-yellow-400 hover:bg-yellow-500 text-black px-8">
                    Rent Now
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="mb-2 text-black">Well-Maintained</h3>
              <p className="text-gray-600">
                All equipment regularly serviced and inspected for optimal performance
              </p>
            </div>
            <div>
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">24/7</span>
              </div>
              <h3 className="mb-2 text-black">Support</h3>
              <p className="text-gray-600">
                Round-the-clock technical support and emergency assistance
              </p>
            </div>
            <div>
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="mb-2 text-black">Delivery</h3>
              <p className="text-gray-600">
                Fast delivery and pickup service to your construction site
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
