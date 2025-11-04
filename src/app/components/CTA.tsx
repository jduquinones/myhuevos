// components/FinalCTA.tsx

import { Zap, ShieldCheck, Truck, Clock } from 'lucide-react';

export default function FinalCTA() {
    return (
        // Se utiliza un fondo de color de marca o un color vibrante para destacarse del resto de la página
        <section id="buy-section" className="py-16 sm:py-20 bg-[#0a2542] text-white"> 
            <div className="max-w-4xl mx-auto px-6 text-center">
                
                {/* Título y Urgencia: Reducción en móvil (text-3xl) y escala a 5xl en md */}
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3 leading-tight">
                    ¡Oferta Relámpago!
                </h2>
                <p className="text-xl sm:text-2xl font-semibold text-[#f9a825] mb-8 sm:mb-10 flex items-center justify-center">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 mr-2 animate-pulse" />
                    Últimas 87 Unidades con Descuento del 40%
                </p>

                {/* Resumen de la Oferta: Reducción en móvil y uso de padding compacto */}
                <div className="bg-white text-gray-900 p-6 sm:p-8 rounded-2xl shadow-2xl mb-10 sm:mb-12">
                    <p className="text-lg sm:text-xl mb-1">Precio Regular:</p>
                    <p className="text-3xl sm:text-4xl font-light line-through text-red-500 mb-1">
                        $79.99
                    </p>
                    {/* Precio Principal: Reducción drástica en móvil (text-5xl) y escala a 6xl en md */}
                    <p className="text-5xl md:text-6xl font-extrabold mb-3">
                        Solo $49.99
                    </p>
                    <p className="text-md sm:text-lg font-semibold text-[#0a2542]">
                        ¡Incluye el Kit Completo y envío GRATIS!
                    </p>
                </div>

                {/* Botón CTA Principal: El tamaño del texto y el padding se mantienen grandes y llamativos (w-full en móvil) */}
                <a 
                    href="#checkout" 
                    className="inline-flex items-center justify-center w-full sm:w-3/4 max-w-md bg-[#f9a825] hover:bg-[#e89d1d] text-gray-900 font-extrabold py-4 sm:py-5 px-10 rounded-full transition-all text-xl sm:text-2xl uppercase shadow-lg transform hover:scale-105"
                >
                    <Zap className="w-5 h-5 sm:w-6 sm:h-6 mr-3" />
                    Comprar My Huevos 4.0 AHORA
                </a>                 
            </div>
        </section>
    );
}