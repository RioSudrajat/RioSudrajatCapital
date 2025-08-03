"use client";

import { ArrowRight, Play, Sparkles, TrendingUp, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";

function HeroSection() {
  const videoRef = useRef(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Auto-play failed, show play button
      });
    }
  }, []);

  const handleVideoLoad = () => {
    setIsVideoLoaded(true);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-slate-900 to-blue-800"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20"></div>

        {/* Animated Background Particles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full animate-pulse opacity-60"></div>
          <div className="absolute top-40 right-20 w-1 h-1 bg-blue-300 rounded-full animate-pulse delay-1000 opacity-40"></div>
          <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse delay-500 opacity-50"></div>
          <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-blue-200 rounded-full animate-pulse delay-1500 opacity-30"></div>

          {/* Floating Geometric Shapes */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-blue-500/20 rounded-full animate-spin-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-blue-400/15 rounded-lg rotate-45 animate-pulse"></div>

          {/* Large Background Orbs */}
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-gradient-to-br from-blue-500/10 to-transparent animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-tr from-blue-400/10 to-transparent animate-pulse delay-1000"></div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/20 to-blue-600/20 border border-blue-500/30 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-blue-300 mr-2 animate-pulse" />
              <span className="text-blue-200 text-sm font-medium">
                Powered by Advanced AI Technology
              </span>
              <div className="w-2 h-2 rounded-full bg-green-400 ml-3 animate-pulse"></div>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-white block">Finance Management</span>
                <span className="block">
                  <span className="text-transparent bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text">
                    with Intelligence
                  </span>
                </span>
              </h1>

              {/* Animated Underline */}
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mx-auto lg:mx-0"></div>
            </div>

            {/* Subheadline */}
            <p className="text-xl text-blue-100 leading-relaxed max-w-2xl">
              Optimalkan keuanganmu dengan analisis AI yang personal, cepat, dan
              akurat. Dapatkan insights mendalam untuk keputusan finansial yang
              lebih baik.
            </p>

            {/* Feature Highlights */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <div className="flex items-center text-blue-200 text-sm">
                <TrendingUp className="w-4 h-4 mr-2 text-green-400" />
                Real-time Analysis
              </div>
              <div className="flex items-center text-blue-200 text-sm">
                <Shield className="w-4 h-4 mr-2 text-blue-400" />
                Bank-level Security
              </div>
              <div className="flex items-center text-blue-200 text-sm">
                <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                AI-Powered Insights
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>

              <Button
                variant="outline"
                size="lg"
                className="group border-2 border-blue-400/50 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 backdrop-blur-sm"
              >
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="pt-8 border-t border-blue-500/20">
              <p className="text-blue-300 text-sm mb-4">
                Dipercaya oleh 10,000+ pengguna
              </p>
              <div className="flex items-center justify-center lg:justify-start space-x-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">99.9%</div>
                  <div className="text-xs text-blue-300">Uptime</div>
                </div>
                <div className="w-px h-8 bg-blue-500/30"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">4.9/5</div>
                  <div className="text-xs text-blue-300">Rating</div>
                </div>
                <div className="w-px h-8 bg-blue-500/30"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">24/7</div>
                  <div className="text-xs text-blue-300">Support</div>
                </div>
              </div>
            </div>
          </div>

          {/* Video Section */}
          <div className="relative">
            <div className="relative group">
              {/* Video Container with 3:2 Aspect Ratio */}
              <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/banner2.png"
                  onLoadedData={handleVideoLoad}
                >
                  <source src="/banner.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Video Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

                {/* Loading State */}
                {!isVideoLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-blue-900/50 backdrop-blur-sm">
                    <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </div>

              {/* Floating Elements Around Video */}
              <div className="absolute -top-4 -left-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="text-lg font-bold">AI</div>
                <div className="text-xs opacity-80">Powered</div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white shadow-xl transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="text-lg font-bold">10K+</div>
                <div className="text-xs opacity-80">Users</div>
              </div>

              <div className="absolute top-1/2 -left-6 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full p-3 text-white shadow-xl transform -translate-y-1/2 hover:scale-110 transition-transform duration-300">
                <Shield className="w-5 h-5" />
              </div>

              <div className="absolute top-1/4 -right-6 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full p-3 text-white shadow-xl hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>

            {/* Background Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-3xl transform scale-110 -z-10"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-blue-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
export default HeroSection;
