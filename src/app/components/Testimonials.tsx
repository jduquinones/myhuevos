// components/Testimonials.tsx

import { Star, ThumbsUp } from 'lucide-react';

const reviewsData = [
  // Mantenemos solo los más relevantes y el de 4 estrellas para ser transparentes
  {
    name: "Gustavogerman",
    rating: 5,
    date: "hace 9 meses",
    text: "Calidad y empaque excelente. Excelente producto, muy buen empacado de este y calidad óptima.",
  },
  {
    name: "Liliana",
    rating: 5,
    date: "hace 1 año",
    text: "Buena calidad, tamaño, cumplió con las espectativas todo lo que queríamos en una maquina.",
  },
  {
    name: "Jonier",
    rating: 4,
    date: "hace 1 año",
    text: "Producto liviano, no irrita, con las 4 peinetas que trae se puede cortar el bello en distintos tamaños.",
  },
  {
    name: "Catalina",
    rating: 5,
    date: "hace 1 año",
    text: "Excelente producto! Llego super rapido, muy buena calidad!",
  },
];

// Función para renderizar estrellas
const Stars = ({ count }: { count: number }) => {
  return (
    <div className="flex">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-5 h-5 ${i < count ? 'text-[#f9a825]' : 'text-gray-300'} fill-current`}
        />
      ))}
    </div>
  );
};

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-10 sm:mb-16">
            {/* ⚠️ Titular responsivo: text-3xl en móvil, escala a 4xl en md */}
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3 text-gray-900">
                ⭐ Lo Que Dicen Nuestros Clientes (4.7 / 5)
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
                Basado en más de 20 comentarios reales de compradores verificados.
            </p>
        </div>

        {/* ⚠️ Cuadrícula responsiva: 1 columna en móvil, 2 en md, 4 en lg */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {reviewsData.map((review, index) => (
            <div 
              key={index} 
              className={`p-5 sm:p-6 rounded-xl shadow-lg transition-all transform hover:scale-[1.02] 
                           ${review.rating >= 4 ? 'bg-white border-t-4 border-[#f9a825]' : 'bg-gray-100'}`}
            >
              <Stars count={review.rating} />
              
              <p className="text-base sm:text-lg text-gray-900 font-semibold mt-3 mb-4 italic leading-relaxed">
                  "{review.text}"
              </p>
              
              {/* Información del cliente */}
              <div className="flex justify-between items-center text-sm text-gray-500 border-t pt-3">
                <p className="font-bold text-gray-800">{review.name}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Llama a la acción para la gente convencida */}
        <div className="text-center mt-10 sm:mt-12">
            <a 
                href="#buy-section" 
                className="inline-flex items-center justify-center bg-[#0a2542] hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-full transition-colors text-lg"
            >
                ¡Estoy Convencido! Comprar Ahora
            </a>
        </div>

      </div>
    </section>
  );
}