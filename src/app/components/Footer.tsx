// components/Footer.tsx

export default function Footer() {
    return (
        <footer className="bg-[#0a2542] py-8 text-center text-gray-300 border-t border-gray-700">
            <p className="text-sm">
                © {new Date().getFullYear()} My Huevos 4.0. Todos los derechos reservados.
            </p>
            
            <p className="mt-2 text-sm">
                Desarrollado por <span className="text-[#f9a825] font-semibold">Jose Quiñones</span>
            </p>

            <div className="mt-4 space-x-4 text-xs">
                <a href="#terms" className="hover:underline transition-colors text-gray-400">Términos y Condiciones</a>
                <a href="#privacy" className="hover:underline transition-colors text-gray-400">Política de Privacidad</a>
            </div>
        </footer>
    );
}