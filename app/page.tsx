"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, MessageCircle, MapPin, Clock, Star } from 'lucide-react'
import Image from "next/image"

export default function Component() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <section className="relative h-screen w-full">
        {/* Background Image */}
        <Image
          src="/medical-blue-background.png"
          alt="Medical office background"
          fill
          className="object-cover"
          priority
        />
        
        {/* Dark Translucent Blur Overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm">
          <div className="container mx-auto px-4 h-full flex flex-col">
            {/* Top Section - Logo and Doctor Info */}
            <div className="flex justify-between items-center w-full pt-6 mb-auto">
              {/* Logo - Top Left */}
              <div className="flex-1">
                <div className="inline-block bg-white/10 backdrop-blur-md rounded-lg p-3 shadow-lg border border-white/20">
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                    <span className="font-black">Pregnancy</span>
                    <span className="text-blue-300 font-black">Test</span>
                  </h1>
                </div>
              </div>
              
              {/* Doctor Info - Top Right */}
              <div className="text-right text-white hidden sm:flex items-center gap-2">
                <Phone className="h-5 w-5" />
                <p className="text-xl font-medium">623-846-7597</p>
              </div>
            </div>
            
            {/* Center Content */}
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-white max-w-4xl mx-auto px-4">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up">
                  Free Pregnancy Test
                </h1>
                <p className="text-xl md:text-2xl mb-6 text-blue-100 font-medium animate-fade-in-up animation-delay-200">
                  Same-day ultrasound + OB visit | Free WIC Referral
                </p>
                
                {/* Additional Content */}
                <div className="mb-8 animate-fade-in-up animation-delay-400">
                  <p className="text-lg mb-4 text-blue-50">
                    Compassionate care in a comfortable, private setting
                  </p>
                  <div className="flex flex-wrap justify-center gap-6 text-sm text-blue-100">
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                      No appointment needed
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                      Confidential & supportive
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                      Insurance accepted
                    </div>
                  </div>
                </div>
                
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section with Map and Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-blue-800 animate-fade-in-up">
            Visit Our Clinic
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left Side - Google Maps */}
            <div className="animate-slide-in-left">
              <div className="bg-white rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-200">
                <div className="p-4 bg-blue-800 text-white">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Our Location
                  </h3>
                </div>
                <div className="relative h-96">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3308.8!2d-112.1707!3d33.5186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b6e0d4b1c5555%3A0x1234567890abcdef!2s4700%20N%2051st%20Ave%2C%20Phoenix%2C%20AZ%2085031!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                    className="absolute inset-0 w-full h-full"
                    style={{ border: 'none' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Clinic Location Map"
                  ></iframe>
                </div>
                <div className="p-4 bg-gray-50 border-t border-gray-100">
                  <p className="text-gray-600 text-sm">4700 N 51st Ave, Phoenix, AZ 85031</p>
                </div>
              </div>
              
              {/* Directions Button */}
              <div className="mt-6 text-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 transform hover:scale-105 transition-all duration-300">
                  <MapPin className="mr-2 h-5 w-5" />
                  Get Directions
                </Button>
              </div>
            </div>

            {/* Right Side - All Contact Info */}
            <div className="animate-slide-in-right">
              {/* Contact Cards */}
              <div className="space-y-6 mb-8">
                {/* Address Card */}
                <div className="bg-gradient-to-r p-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start">
                    <MapPin className="h-8 w-8 text-cyan-600 mr-4 mt-1 animate-bounce" />
                    <div>
                      <h3 className="font-bold text-xl mb-2 text-gray-800">Our Location</h3>
                      <p className="text-gray-700 text-lg leading-relaxed">
                        4700 North 51st Avenue<br />
                        Phoenix, Arizona 85031
                      </p>
                      <p className="text-sm text-cyan-600 mt-2">Easy to find with free parking</p>
                    </div>
                  </div>
                </div>

                {/* Hours Card */}
                <div className="bg-gradient-to-r  p-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start">
                    <Clock className="h-8 w-8 text-rose-600 mr-4 mt-1 animate-pulse" />
                    <div>
                      <h3 className="font-bold text-xl mb-2 text-gray-800">Office Hours</h3>
                      <div className="text-gray-700 text-lg space-y-1">
                        <p><span className="font-semibold">Monday - Friday:</span> 8:00 AM - 6:00 PM</p>
                        <p><span className="font-semibold">Saturday:</span> 9:00 AM - 3:00 PM</p>
                        <p><span className="font-semibold">Sunday:</span> Closed</p>
                      </div>
                      <p className="text-sm text-rose-600 mt-2">Walk-ins welcome</p>
                    </div>
                  </div>
                </div>

                {/* Contact Card */}
                <div className="bg-gradient-to-r p-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start">
                    <Phone className="h-8 w-8 text-indigo-600 mr-4 mt-1 animate-ring" />
                    <div>
                      <h3 className="font-bold text-xl mb-2 text-gray-800">Contact Us</h3>
                      <div className="text-gray-700 text-lg space-y-2">
                        <p className="flex items-center">
                          <span className="font-semibold mr-2">Phone:</span> 
                          <a href="tel:6238467597" className="text-indigo-600 hover:text-indigo-800 transition-colors">
                            (623) 846-7597
                          </a>
                        </p>
                        <p className="flex items-center">
                          <span className="font-semibold mr-2">Email:</span> 
                          <a href="mailto:care@azwomenob.com" className="text-indigo-600 hover:text-indigo-800 transition-colors">
                            care@azwomenob.com
                          </a>
                        </p>
                      </div>
                      <p className="text-sm text-indigo-600 mt-2">Available for questions 24/7</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-300">
            © 2025 FreePregnancyTestAZ.com
          </p>
        </div>
      </footer>
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes ring {
          0%, 20%, 50%, 80%, 100% {
            transform: rotate(0deg);
          }
          10% {
            transform: rotate(-10deg);
          }
          30% {
            transform: rotate(10deg);
          }
          60% {
            transform: rotate(-5deg);
          }
          70% {
            transform: rotate(5deg);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }
        
        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
        }
        
        .animate-ring {
          animation: ring 2s ease-in-out infinite;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
        }
        
        .animation-delay-600 {
          animation-delay: 0.6s;
          opacity: 0;
        }
        
        .animation-delay-800 {
          animation-delay: 0.8s;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
