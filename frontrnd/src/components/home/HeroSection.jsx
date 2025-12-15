import { Button } from "../ui/button";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Link } from "react-router";

export default function HeroSection() {
  return (
    <div className="relative h-[600px] lg:h-[700px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1692166567037-4009225486ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXIlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjQxNjMzODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Construction Worker"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-3xl text-white">
          <h1 className="mb-6">
            Building the Future — Construction, Renovation & Machinery Rentals
          </h1>
          <p className="mb-8 text-gray-200 text-lg">
            Your trusted partner for quality construction services, innovative renovation solutions, 
            and premium machinery rental. We bring your vision to life with expertise and reliability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/services">
              <Button className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-6 w-full sm:w-auto">
                Explore Services
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black px-8 py-6 w-full sm:w-auto">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
