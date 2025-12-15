import React, { useState, useEffect } from "react";
import { HardHat, Hammer, Package, Truck } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Link } from "react-router-dom";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { serviceService } from "../../services/serviceService";

const defaultServices = [
  {
    id: 1,
    icon: HardHat,
    title: "Construction Services",
    description: "Professional construction solutions for residential, commercial, and industrial projects with quality craftsmanship.",
  },
  {
    id: 2,
    icon: Hammer,
    title: "Renovation",
    description: "Transform your spaces with our expert renovation services. From minor updates to complete overhauls.",
  },
  {
    id: 3,
    icon: Package,
    title: "Material Supply",
    description: "Premium quality building materials delivered to your site. Everything you need for your project.",
  },
  {
    id: 4,
    icon: Truck,
    title: "Machinery Rental",
    description: "Rent top-of-the-line construction equipment and machinery at competitive rates with expert support.",
  },
];

export default function ServicesSection() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await serviceService.getAll();
        if (response.data && response.data.length > 0) {
          setServices(response.data);
        } else {
          setServices(defaultServices);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        setServices(defaultServices);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return (
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a comprehensive range of construction services to meet all your building needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-gray-200 w-12 h-12 rounded-lg mb-4 animate-pulse"></div>
                  <div className="h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-16 bg-gray-200 rounded animate-pulse"></div>
                </CardContent>
                <CardFooter>
                  <div className="w-full h-10 bg-gray-200 rounded animate-pulse"></div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive range of construction services to meet all your building needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon || HardHat;
            return (
              <Card key={service._id || service.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  {service.image ? (
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-12 h-12 rounded-lg object-cover mb-4"
                      fallback={<div className="bg-yellow-400 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-black" />
                      </div>}
                    />
                  ) : (
                    <div className="bg-yellow-400 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-black" />
                    </div>
                  )}
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.description}</CardDescription>
                  {service.price && (
                    <p className="text-lg font-semibold text-yellow-600 mt-2">
                      ${service.price}
                    </p>
                  )}
                </CardContent>
                <CardFooter>
                  <Link to="/services" className="w-full">
                    <Button variant="outline" className="w-full">
                      Learn More
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
