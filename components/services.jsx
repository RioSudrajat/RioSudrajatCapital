"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  Target,
  CreditCard,
  FileText,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Target,
    title: "AI Budget Planning",
    description:
      "Perencanaan anggaran otomatis yang disesuaikan dengan gaya hidup dan tujuan finansial Anda.",
    features: [
      "Smart Budget Allocation",
      "Goal-Based Planning",
      "Automated Adjustments",
    ],
  },
  {
    icon: TrendingUp,
    title: "Investment Suggestions",
    description:
      "Rekomendasi investasi berbasis AI dengan analisis risiko dan potensi return yang akurat.",
    features: ["Risk Assessment", "Portfolio Optimization", "Market Analysis"],
  },
  {
    icon: CreditCard,
    title: "Debt Management Guidance",
    description:
      "Strategi pelunasan utang yang efektif dengan prioritas pembayaran yang optimal.",
    features: [
      "Debt Prioritization",
      "Payment Strategy",
      "Interest Optimization",
    ],
  },
  {
    icon: FileText,
    title: "Financial Health Reports",
    description:
      "Laporan kesehatan keuangan komprehensif dengan insights mendalam dan actionable tips.",
    features: ["Health Score", "Trend Analysis", "Personalized Tips"],
  },
];

function Services() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Layanan Utama
            <span className="block text-transparent bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text">
              Rio Sudrajat Capital
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Solusi finansial komprehensif yang didukung teknologi AI untuk semua
            kebutuhan keuangan Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 border-0 bg-white/80 backdrop-blur-sm"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 shadow-lg">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    {service.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center text-sm text-gray-700"
                    >
                      <div className="w-2 h-2 rounded-full bg-blue-500 mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full mt-6 group-hover:bg-blue-50 group-hover:border-blue-300 transition-all duration-300"
                >
                  Pelajari Lebih Lanjut
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Services;
