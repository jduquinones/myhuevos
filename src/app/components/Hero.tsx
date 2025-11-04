// components/Hero.tsx
"use client"; // Marcamos como cliente para manejar interacciones (como el CTA)

// Función simulada de scroll (necesitaría el ID de la sección de compra)
const handleBuyClick = () => {
    // Asegúrate de que un elemento en app/page.tsx tenga id="buy-section"
    document.getElementById('buy-section')?.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero() {
    // Define la ruta del video (asumiendo que está en /public/video/)
    const videoSource = '/video/presentacion.mp4'; 
    const brandColor = '#0a2542'; // Azul Oscuro
    const accentColor = '#f9a825'; // Amarillo/Naranja

    return (
        // Fondo a Azul Oscuro de la marca
        <section id="hero" className="bg-[#0a2542] text-white pt-10 pb-12 sm:pt-16 sm:pb-20"> 
            {/* El grid es vertical por defecto en móvil y se convierte en 2 columnas en lg */}
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
                
                {/* Columna de Texto y CTA: Muestra PRIMERO en móvil (order-2 -> order-1 lg:order-2) */}
                {/* ⚠️ Cambio de Orden: Texto arriba del video en móvil */}
                <div className="order-2 lg:order-1"> 
                    
                    {/* Título: text-3xl en móvil, text-5xl en md, text-6xl en lg */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-3 sm:mb-4">
                        Máquina Afeitadora <span className="text-[#f9a825]">My Huevos 4.0</span>: 
                        La Seguridad Total para Tu Zona Más Delicada.
                    </h1>
                    
                    {/* Subtítulo: text-lg en móvil, text-xl en sm */}
                    <p className="text-lg text-gray-300 mb-6 sm:mb-8">
                        Diseño ergonómico, tecnología anti corte y 90 minutos de autonomía. Cuidado y precisión sin riesgos.
                    </p>

                    {/* Oferta y Urgencia */}
                    <div className="mb-6 sm:mb-8 p-3 sm:p-4 bg-[#f9a825] rounded-lg inline-block shadow-lg text-gray-900">
                        {/* Precio Tachado: text-xl en móvil, text-2xl en sm */}
                        <span className="text-xl font-bold mr-3 sm:mr-4 line-through text-gray-700">$79.99</span>
                        {/* Precio Principal: text-3xl en móvil, text-4xl en sm */}
                        <span className="text-3xl sm:text-4xl font-extrabold">$49.99 HOY</span>
                        <span className="text-sm block mt-1">¡Envío Gratis por 48h!</span>
                    </div>

                    {/* CTA Principal */}
                    <button 
                        onClick={handleBuyClick} 
                        // w-full en móvil para máxima visibilidad, se ajusta a auto en sm
                        className="w-full sm:w-auto bg-[#f9a825] hover:opacity-90 text-gray-900 font-bold text-lg py-3 px-8 sm:text-xl sm:py-4 sm:px-12 rounded-full transition-all transform hover:scale-105 shadow-xl"
                    >
                        ¡Asegura Tu Afeitada Sin Cortes Ahora!
                    </button>
                </div>

                {/* Columna de VIDEO 9:16 */}
                {/* ⚠️ Orden del Video: PRIMERO en escritorio (lg:order-2), SEGUNDO en móvil (order-2) para ser visualmente impactante al inicio*/}
                <div className="order-1 lg:order-2 flex justify-center">
                    <div className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl bg-gray-800">
                        <video
                            autoPlay 
                        // loop // Añadimos loop para que se repita
                        // muted // Recomendado añadir muted para autoPlay en la mayoría de navegadores
                            playsInline 
                            controls={true} // Quitamos los controles para un look más limpio (solo en el hero)
                            // La clase aspect-[9/16] define la proporción vertical
                            className="w-full h-full object-cover aspect-[9/16]" 
                        >
                            <source src={videoSource} type="video/mp4" />
                            Tu navegador no soporta el tag de video.
                        </video>

                        {/* Badge de "Tecnología en Acción" */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 p-2 bg-[#0a2542] rounded-full text-xs font-semibold">
                                <span className='text-white'>TECNOLOGÍA EN ACCIÓN</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}