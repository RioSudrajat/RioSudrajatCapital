"use client";

import { Brain, Mail, BarChart3, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Brain,
    title: "Smart Financial Advisor",
    description:
      "Saran pengelolaan uang real-time berbasis AI yang dipersonalisasi sesuai profil keuangan Anda.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Mail,
    title: "Email Insights",
    description:
      "Rekomendasi keputusan keuangan cerdas langsung dikirim ke Gmail untuk kemudahan akses.",
    color: "from-green-500 to-green-600",
  },
  {
    icon: BarChart3,
    title: "Spending Analyzer",
    description:
      "Analisis pengeluaran otomatis dengan visualisasi interaktif untuk tracking yang lebih baik.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "Keamanan data dengan enkripsi setara bank dan perlindungan privasi yang terjamin.",
    color: "from-orange-500 to-orange-600",
  },
];

function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Fitur Unggulan
            <span className="block text-transparent bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text">
              Platform AI Terdepan
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Teknologi AI canggih yang membantu mengelola keuangan dengan lebih
            cerdas dan efisien
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-gray-50 to-white"
            >
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-r ${feature.color} shadow-lg`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Features;
