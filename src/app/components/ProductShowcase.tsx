// components/ProductShowcase.tsx
"use client";

import Image from 'next/image';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react'; // Importamos los iconos de flecha

// RUTAS DE IMÁGENES:
const showcaseImages = [
    '/img/c0.webp', 
    '/img/c1.webp', 
    '/img/c2.webp', 
    '/img/c3.webp', 
    '/img/c4.webp', 
    '/img/c5.webp', 
];

export default function ProductShowcase() {
    const [currentIndex, setCurrentIndex] = useState(0);    

    // Función para ir a la imagen anterior
    const goToPrevious = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? showcaseImages.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    // Función para ir a la siguiente imagen
    const goToNext = () => {
        const isLastSlide = currentIndex === showcaseImages.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                
                <h2 className="text-3xl font-extrabold text-center mb-10 text-gray-900">
                    Mira el Kit Completo de My Huevos 3.0 en Detalle
                </h2>
                
                {/* Contenedor del Carrusel: Ancho ajustado y centrado */}
                <div className="relative w-full lg:w-3/5 mx-auto overflow-hidden rounded-xl shadow-2xl"> 
                    
                    {/* El 'track' del carrusel: Contiene todas las imágenes en línea */}
                    <div 
                        className="flex transition-transform duration-700 ease-in-out"
                        style={{ width: `${showcaseImages.length * 100}%`, transform: `translateX(-${currentIndex * (100 / showcaseImages.length)}%)` }}
                    >
                        {showcaseImages.map((src, index) => (
                            <div 
                                key={index} 
                                // El width/flexBasis se ajusta al número de imágenes 
                                className="relative flex-shrink-0"
                                style={{ flexBasis: `${100 / showcaseImages.length}%` }} 
                            >
                                {/* Contenedor de Proporción Fija (4:3) para evitar saltos */}
                                <div className="relative pt-[75%]">
                                    <Image
                                        src={src}
                                        alt={`Vista del producto ${index + 1}`}
                                        className="absolute inset-0 w-full h-full object-contain bg-gray-100" // object-contain para no cortar la caja
                                        width={1000}
                                        height={750}
                                        unoptimized={true} 
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    {/* ⬅️ FLECHAS DE NAVEGACIÓN ➡️ */}
                    <div className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2 flex justify-between px-4 z-10">
                        <button 
                            onClick={goToPrevious}
                            className="bg-gray-800 bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition focus:outline-none"
                            aria-label="Anterior"
                        >
                            <ChevronLeft size={28} />
                        </button>
                        <button 
                            onClick={goToNext}
                            className="bg-gray-800 bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition focus:outline-none"
                            aria-label="Siguiente"
                        >
                            <ChevronRight size={28} />
                        </button>
                    </div>

                </div>

                {/* Indicadores de Puntos para navegación manual */}
                <div className="flex justify-center mt-6 space-x-2">
                    {showcaseImages.map((_, idx) => (
                        <div
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            className={`h-2 w-2 rounded-full cursor-pointer transition-colors ${
                                currentIndex === idx ? 'bg-[#0a2542]' : 'bg-gray-400'
                            }`}
                        ></div>
                    ))}
                </div>

            </div>
        </section>
    );
}