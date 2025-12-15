import React from "react";
import MapBox from "../components/MapBox";   // <-- ADD THIS IMPORT
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get in touch with our team. We're here to answer your questions and help with your construction needs.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Send us a Message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-2 text-gray-700">Full Name *</label>
                        <Input placeholder="John Doe" required />
                      </div>
                      <div>
                        <label className="block mb-2 text-gray-700">Email Address *</label>
                        <Input type="email" placeholder="john@example.com" required />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-2 text-gray-700">Phone Number *</label>
                        <Input type="tel" placeholder="(555) 123-4567" required />
                      </div>
                      <div>
                        <label className="block mb-2 text-gray-700">Service Interested In</label>
                        <select className="w-full h-10 px-3 rounded-md border border-gray-300 bg-white">
                          <option>Select a service</option>
                          <option>Construction</option>
                          <option>Renovation</option>
                          <option>Material Supply</option>
                          <option>Machinery Rental</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block mb-2 text-gray-700">Project Details *</label>
                      <Textarea placeholder="Tell us about your project..." rows={6} required />
                    </div>
                    <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-6">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Contact Details Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-4">
                    <div className="bg-yellow-400 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Phone</p>
                      <p className="text-black">(+92) 3125703292</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-yellow-400 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Email</p>
                      <p className="text-black">junaidniazi1416@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-yellow-400 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Address</p>
                      <p className="text-black">
                        Firdous Market Near Noori Masjid<br />Gullberg 3<br />Lahore, Pakistan
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-yellow-400 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Business Hours</p>
                      <p className="text-black">
                        Mon - Fri: 8AM - 6PM<br />Sat: 9AM - 4PM
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact Card */}
              <Card className="bg-yellow-400">
                <CardContent className="p-6">
                  <h3 className="mb-2 text-black">24/7 Emergency Service</h3>
                  <p className="mb-4 text-black">For urgent construction matters, call our emergency hotline:</p>
                  <p className="text-2xl text-black">(+92) 316-4924315</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
<p className="MapFind text-black bg-yellow-400 hover:bg-yellow-500 font-bold text-lg px-6 py-3 rounded-lg shadow-lg transition-all duration-300 cursor-pointer text-center">
  Find Here
</p>

    <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* REAL MAP */}
          <div className="h-96 rounded-lg overflow-hidden shadow">
            <MapBox />
          </div>
        </div>
      </section>
    </div>
  );
}

// import MapBox from "../components/MapBox";   // <-- ADD THIS IMPORT
// import { Button } from "../components/ui/button";
// import { Input } from "../components/ui/input";
// import { Textarea } from "../components/ui/textarea";
// import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
// import { Mail, Phone, MapPin, Clock } from "lucide-react";

// export default function Contact() {
//   return (
    // <div>
    //   {/* ... (your whole contact form + cards stay same) */}

    //   {/* Map Section */}
    //   <section className="py-16 bg-gray-50">
    //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    //       {/* REAL MAP */}
    //       <div className="h-96 rounded-lg overflow-hidden shadow">
    //         <MapBox />
    //       </div>
    //     </div>
    //   </section>
    // </div>
//   );
// }
