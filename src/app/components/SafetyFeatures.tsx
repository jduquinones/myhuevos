// components/SafetyFeatures.tsx

import { Shield, Droplet, Zap, Sunrise } from 'lucide-react';
// Nota: Se asume que tienes un color de marca primario (#0a2542) y secundario (#f9a825)

const benefitData = [
    {
        // Enfoque en el RESULTADO: Cero estrés y protección.
        icon: <Shield className="h-8 w-8 text-[#f9a825]" />, 
        title: "Piel 100% Protegida: Sin Cortes ni Miedos",
        description: "Gracias a la Tecnología SkinSafe™, las cuchillas nunca tocan tu piel sensible. Elimina el vello de la zona íntima con total confianza, cero estrés."
    },
    {
        // Enfoque en el RESULTADO: Comodidad total.
        icon: <Droplet className="h-8 w-8 text-[#0a2542]" />, 
        title: "Cero Irritación: Afeitada Suave Garantizada",
        description: "El cabezal de cerámica hipoalergénica reduce la fricción, eliminando el enrojecimiento, la picazón y los bultos dolorosos post-afeitado."
    },
    {
        // Enfoque en el RESULTADO: Potencia y eficacia.
        icon: <Zap className="h-8 w-8 text-[#f9a825]" />, 
        title: "Potencia Silenciosa Anti-Tirones",
        description: "Motor de 7,000 RPM que corta el vello más grueso de un solo paso, previniendo los dolorosos tirones y el tener que repasar la zona constantemente."
    },
    {
        // Enfoque en el RESULTADO: Versatilidad y limpieza.
        icon: <Sunrise className="h-8 w-8 text-[#0a2542]" />, 
        title: "Libertad: Úsala en Seco o Bajo la Ducha",
        description: "Diseño IPX7 100% a prueba de agua. Ahorra tiempo y limpia fácilmente. Es tu solución segura para todo el cuerpo (pecho, axilas, ingle, etc.)."
    },
];

export default function SafetyFeatures() {
  return (
    // Fondo en blanco para darle respiro después de la sección de Dolor
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900 sm:text-lg">
            La Solución que tu Piel Sensible Estaba Esperando.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {benefitData.map((feature, index) => (
                <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 pt-1">
                        {feature.icon} 
                    </div>
                    <div className="ml-5">
                        <h3 className="text-2xl font-bold mb-2 text-gray-900">{feature.title}</h3>
                        <p className="text-gray-700 text-lg">{feature.description}</p>
                    </div>
                </div>
            ))}
        </div>
        
        {/* CTA Intermedio de Beneficios (Para capturar a quienes ya están convencidos) */}
        <div className="text-center mt-16">
            <a 
                href="#buy-section" 
                className="inline-flex items-center justify-center bg-[#f9a825] hover:opacity-90 text-gray-900 font-bold py-3 px-10 rounded-full transition-all text-xl shadow-lg"
            >
                Quiero la Afeitada Sin Cortes y Sin Irritación
            </a>
        </div>

      </div>
    </section>
  );
}