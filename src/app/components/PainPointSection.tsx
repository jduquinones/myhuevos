// components/PainPointSection.tsx
"use client"; // NECESARIO para usar useState y los efectos del carrusel

import { XCircle, Scissors, Frown, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

// Rutas de tus imágenes para el carrusel
const carouselImages = [
    '/img/i1.jpg', // Asegúrate de tener estas imágenes en public/img/
    '/img/i2.jpg',
    '/img/i3.jpg',
];

const painPoints = [
    {
        icon: XCircle,
        title: "El Miedo al Corte",
        description: "Las hojas tradicionales y las tijeras no tienen protector, convirtiendo cada afeitada en un acto de fe. Un corte en esa zona es doloroso y tardado en sanar."
    },
    {
        icon: Scissors,
        title: "Irritación Insoportable",
        description: "El vello jalado y la fricción constante con herramientas desafiladas o baratas dejan tu piel roja, con picazón y bultos dolorosos."
    },
    {
        icon: Frown,
        title: "Resultado Inconsistente",
        description: "Pasar horas frente al espejo para obtener un resultado disparejo y con vello que reaparece áspero y punzante al día siguiente."
    },
];

export default function PainPointSection() {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Función para ir a la imagen anterior
    const goToPrevious = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? carouselImages.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    // Función para ir a la siguiente imagen
    const goToNext = () => {
        const isLastSlide = currentIndex === carouselImages.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    // Opcional: Auto-avance del carrusel
    useEffect(() => {
        const interval = setInterval(() => {
            goToNext();
        }, 5000); // Cambia de imagen cada 5 segundos
        return () => clearInterval(interval); // Limpia el intervalo al desmontar el componente
    }, [currentIndex]); 

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-lg font-extrabold text-gray-900 mb-3">
                        ¿Harto de Arriesgar tu Piel con Herramientas Inadecuadas?
                    </h2>
                    <p className="text-xl text-gray-600">
                        La piel de tu zona íntima es 10 veces más sensible. Merece una solución diseñada para ella, no una adaptación.
                    </p>
                </div>

                {/* Estructura de Doble Columna: Texto del Dolor vs. Carrusel */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                    
                    {/* Columna 1: Puntos de Dolor */}
                    <div className="w-full lg:w-1/2 space-y-8">
                        {painPoints.map((point, index) => (
                            <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow border-l-4 border-l-red-500">
                                <point.icon className="h-8 w-8 text-red-500 mt-1 flex-shrink-0" />
                                <div className="ml-4">
                                    <h3 className="text-xl font-bold mb-1 text-gray-900">{point.title}</h3>
                                    <p className="text-gray-700">{point.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    {/* Columna 2: Carrusel de Imágenes - CORREGIDA */}
                    <div className="w-full lg:w-1/2 relative"> {/* ⬅️ CLASE 'relative' AÑADIDA AQUÍ */}
                        
                        {/* 1. Contenedor con Proporción Fija (4:3) para evitar saltos */}
                        <div className="relative pt-[75%] rounded-xl overflow-hidden shadow-2xl border-4 border-gray-300">
                            
                            <Image
                                src={carouselImages[currentIndex]}
                                alt={`Problema de afeitado ${currentIndex + 1}`}                            
                                // CLASES CRUCIALES: Posicionamiento absoluto y ajuste de contenido
                                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out" 
                                width={700}
                                height={525} // Coincide con la proporción 4:3 de pt-[75%]
                                unoptimized={true} 
                            />
                            
                            {/* Controles del Carrusel (Posicionados absolutamente dentro del contenedor pt-[75%]) */}
                            <div className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2 flex justify-between px-4 z-10">
                                <button 
                                    onClick={goToPrevious}
                                    className="bg-gray-800 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition"
                                >
                                    <ChevronLeft size={24} />
                                </button>
                                <button 
                                    onClick={goToNext}
                                    className="bg-gray-800 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition"
                                >
                                    <ChevronRight size={24} />
                                </button>
                            </div>

                        </div>
                        
                        <p className="text-sm text-center text-gray-500 mt-3 italic">
                            No arriesgues tu piel sensible con herramientas no diseñadas para ella.
                        </p>

                        {/* Indicadores de Puntos (Fuera del contenedor de imagen, pero dentro de la Columna 2) */}
                        <div className="flex justify-center mt-4 space-x-2">
                            {carouselImages.map((_, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-2 w-2 rounded-full cursor-pointer transition-colors ${
                                        currentIndex === idx ? 'bg-gray-800' : 'bg-gray-400'
                                    }`}
                                ></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}