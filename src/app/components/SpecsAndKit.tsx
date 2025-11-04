// components/SpecsAndKit.tsx
// Asumimos que tienes una imagen de tu producto en uso o un diagrama de sus características
// Importa Image de Next.js si lo estás usando
import Image from 'next/image'; 
import { CheckCircle } from 'lucide-react';

// Se utiliza una ruta de ejemplo para la imagen. Asegúrate de que exista.
// Si no tienes una imagen, puedes reemplazar el bloque de la imagen con otro texto o un placeholder.
import productDiagram from '@/public/img/product_specs.png'; 

const specs = [
    "Motor de 7,000 RPM para un corte potente y sin tirones.",
    "Tecnología SkinSafe™ que protege la piel contra el contacto directo con la cuchilla.",
    "Cuchilla de cerámica de grado hipoalergénico que reduce la fricción y el calor.",
    "Diseño 100% a prueba de agua (IPX7), ideal para usar en seco o húmedo.",
    "Batería de Litio de larga duración con indicador LED.",
    "Base de carga USB para máxima comodidad.",
];

export default function SpecsAndKit() {
    const videoSource = '/video/video_uso.mp4'; 

    return (
        <section className="py-20 bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-6">
                
                <h2 className="text-4xl font-extrabold text-center mb-4 text-gray-900">
                    Tecnología Diseñada para Cuidar Tu Zona Más Sensible
                </h2>
                <p className="text-xl text-center text-gray-600 mb-16">
                    No es una afeitadora cualquiera. Es un instrumento de ingeniería que combina potencia, seguridad y comodidad.
                </p>

                <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                    
                    {/* Columna 1: Diagrama o Imagen del Producto */}
                    <div className="order-1 lg:order-2 flex justify-center">
                        <div className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl bg-gray-800">
                            <video
                                autoPlay // Iniciar automáticamente
                                muted // **Necesario** para autoplay en navegadores
                                playsInline // Optimiza la reproducción en móviles
                                controls={true} // Oculta los controles nativos
                                
                                // Clases para el formato 9:16 y el tamaño
                                className="w-full h-full object-cover aspect-[9/16]"
                            >
                                {/* RUTA: Asegúrate de que el video esté en public/video/ */}
                                <source src={videoSource} type="video/mp4" />
                                Tu navegador no soporta el tag de video.
                            </video>

                            {/* Opcional: Badge de "Tecnología en Acción" */}
                            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 p-2 bg-[#0a2542] rounded-full text-xs font-semibold">
                                <span className='text-white'>TECNOLOGÍA EN ACCIÓN</span>
                            </div>
                        </div>
                    </div>

                    {/* Columna 2: Especificaciones Detalladas */}
                    <div className="w-full lg:w-1/2 space-y-6">
                        <h3 className="text-3xl font-bold text-[#0a2542] mb-6">
                            Lo que Incluye y Cómo Funciona
                        </h3>
                        
                        <ul className="space-y-4">
                            {specs.map((spec, index) => (
                                <li key={index} className="flex items-start">
                                    <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                                    <p className="ml-4 text-gray-700 text-lg">{spec}</p>
                                </li>
                            ))}
                        </ul>

                    </div>
                </div>

            </div>
        </section>
    );
}