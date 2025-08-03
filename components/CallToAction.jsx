"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

function CallToActionSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-500/10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-blue-400/10 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-blue-300/5 animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4 mr-2" />
            Bergabunglah dengan 10,000+ pengguna aktif
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Ambil Langkah Cerdas untuk
            <span className="block text-transparent bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text">
              Masa Depan Finansialmu
            </span>
          </h2>

          <p className="text-xl text-blue-100 mb-10 leading-relaxed max-w-2xl mx-auto">
            Jangan tunda lagi keputusan penting untuk masa depan finansialmu.
            Mulai perjalanan menuju kebebasan finansial dengan Rio Sudrajat
            Capital.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/dashboard">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Mulai Sekarang - Gratis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>

            <div className="text-blue-200 text-sm">
              ✓ Tanpa biaya setup • ✓ 14 hari trial gratis • ✓ Dapat dibatalkan
              kapan saja
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-blue-500/20">
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white mb-2">
                10K+
              </div>
              <div className="text-blue-300 text-sm">Pengguna Aktif</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white mb-2">
                99.9%
              </div>
              <div className="text-blue-300 text-sm">Akurasi AI</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white mb-2">
                24/7
              </div>
              <div className="text-blue-300 text-sm">Support</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white mb-2">
                4.9/5
              </div>
              <div className="text-blue-300 text-sm">Rating Pengguna</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default CallToActionSection;
