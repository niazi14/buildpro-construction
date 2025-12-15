import React, { useState, useEffect } from "react";
import { HardHat, Hammer, Package, Truck, Building2, PaintBucket, Wrench, Users } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { serviceService } from "../services/serviceService";

// Icon mapping based on service name or category
const getServiceIcon = (name) => {
  const iconMap = {
    "General Construction": HardHat,
    "Renovation & Remodeling": Hammer,
    "Commercial Construction": Building2,
    "Interior & Exterior Finishing": PaintBucket,
    "Material Supply": Package,
    "Machinery Rental": Truck,
    "Maintenance & Repair": Wrench,
    "Project Management": Users,
  };
  return iconMap[name] || HardHat;
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await serviceService.getAll();
        setServices(response.data);
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return <div className="text-center py-16">Loading services...</div>;
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive construction solutions tailored to your needs. From initial planning to final execution,
            we deliver excellence at every stage.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {services.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600">No services available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => {
                const Icon = getServiceIcon(service.title);
                return (
                  <Card key={service._id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      {service.image ? (
                        <div className="w-full h-48 bg-gray-200 rounded-lg overflow-hidden mb-4">
                          <ImageWithFallback src={service.image} alt={service.title} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="bg-yellow-400 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="w-8 h-8 text-black" />
                        </div>
                      )}
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {service.price && (
                        <p className="text-lg font-semibold text-yellow-600 mb-4">
                          ${service.price}
                        </p>
                      )}
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black">
                        Get Service
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-yellow-400">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4 text-black">Ready to Start Your Project?</h2>
          <p className="mb-8 text-black text-lg">
            Contact us today for a free consultation and quote. Let's build something amazing together.
          </p>
          <Button size="lg" variant="outline" className="border-black text-black hover:bg-black hover:text-white">
            Get a Free Quote
          </Button>
        </div>
      </section>
    </div>
  );
}
