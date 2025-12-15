import React from "react";
import { Card, CardContent } from "../ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "John Smith",
    role: "Homeowner",
    feedback:
      "BuildPro transformed our home renovation project into reality. Their attention to detail and professionalism exceeded our expectations. Highly recommended!",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Business Owner",
    feedback:
      "Working with BuildPro on our commercial building was seamless. They completed the project on time and within budget. Exceptional service!",
    rating: 5,
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Property Developer",
    feedback:
      "The machinery rental service is top-notch. Quality equipment, fair pricing, and excellent customer support. BuildPro is our go-to partner.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">What Our Clients Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.feedback}"</p>
                <div>
                  <p className="text-black font-semibold">{testimonial.name}</p>
                  <p className="text-gray-500">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
