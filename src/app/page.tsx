// app/page.tsx

import Hero from '@/app/components/Hero';
import PainPointSection from '@/app/components/PainPointSection';
import SafetyFeatures from '@/app/components/SafetyFeatures';
import SpecsAndKit from '@/app/components/SpecsAndKit';
import ProductShowcase from '@/app/components/ProductShowcase';
import Testimonials from '@/app/components/Testimonials';
import CTA from '@/app/components/CTA';
import Footer from '@/app/components/Footer';
// Importa tus otros componentes (Testimonials, FAQ, FinalCTA) cuando los crees.

export default function MyHuevosLandingPage() {
  return (
    <main>
      <Hero /> 
      <PainPointSection /> 
      <SafetyFeatures />       
      <SpecsAndKit /> 
      <ProductShowcase /> 
      <Testimonials />
      <CTA />
      <Footer />
      
    </main>
  );
}