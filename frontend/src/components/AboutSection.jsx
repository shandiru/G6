// About section with G6 Creations founder and Kilinochchi details.
import heroAtelierPhoto from '../assets/samples/hero_boutique_atelier.jpg';
import tailoringHandsPhoto from '../assets/samples/about_tailoring_hands.jpg';
import DetailBadge from './DetailBadge';
import ScrollReveal from './ScrollReveal';
import ScrollItem from './ScrollItem';

export default function AboutSection() {
  return (
    <ScrollReveal
      as="section"
      id="about"
      className="py-20 sm:py-28 px-5 sm:px-8 border-b-2 border-[#F0A87A] bg-[#3F1D38] text-[#FBF3E8]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4 space-y-8">
          <ScrollItem as="div" depth={28} tilt="left" className="space-y-3">
            <span className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
              02 // ABOUT G6 CREATIONS
            </span>
            <h2 className="font-display text-5xl sm:text-6xl uppercase text-[#FBF3E8] tracking-tighter leading-[0.85]">
              FOUNDED BY GOWTHAMY
            </h2>
          </ScrollItem>

          <ScrollItem as="div" delay={0.12} depth={36} tilt="right" className="border-l-2 border-[#F0A87A] pl-5 space-y-3">
            <h3 className="font-display text-2xl uppercase text-[#FBF3E8] tracking-tighter leading-[0.9]">
              G6 CREATIONS
            </h3>
            <p className="text-sm text-[#FBF3E8]/85 tracking-wide leading-relaxed">
              G6 Creations is a women&apos;s tailoring boutique founded by Gowthamy in Kilinochchi,
              Sri Lanka.
            </p>
            <p className="text-sm text-[#FBF3E8]/85 tracking-wide leading-relaxed">
              Explore custom saree blouses, bridal and festive wear, and garment alterations. Get in
              touch to discuss the style and fit you have in mind.
            </p>
          </ScrollItem>

          <ScrollItem as="div" delay={0.2} depth={48} tilt="left" className="border-2 border-[#FBF3E8]/25 bg-[#F0A87A] text-[#FBF3E8] p-6 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#FBF3E8]/85">
              OUR LOCATION
            </p>
            <p className="font-display text-3xl uppercase tracking-tighter leading-[0.9]">
              KILINOCHCHI, SRI LANKA
            </p>
          </ScrollItem>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
          <ScrollItem as="div" delay={0.08} depth={96} tilt="right" className="relative aspect-[4/5] w-full overflow-hidden bg-[#FBF3E8]/10 border-2 border-[#F0A87A] group">
            <img
              src={tailoringHandsPhoto}
              alt="Tailoring work at G6 Creations"
              decoding="async"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <DetailBadge label="G6 CREATIONS // KILINOCHCHI" position="bottom-left" />
          </ScrollItem>

          <div className="space-y-6">
            <ScrollItem as="div" delay={0.16} depth={72} tilt="left" className="relative aspect-square w-full overflow-hidden bg-[#FBF3E8]/10 border-2 border-[#F0A87A] group">
              <img
                src={heroAtelierPhoto}
                alt="Bespoke clothing inspiration for G6 Creations"
                decoding="async"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <DetailBadge label="CUSTOM FIT // PERSONAL STYLE" position="top-right" />
            </ScrollItem>

            <ScrollItem as="div" delay={0.24} depth={48} tilt="right" className="border-2 border-[#FBF3E8]/25 bg-[#FBF3E8] text-[#3F1D38] p-6 space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#3F1D38]/70">
                FOUNDER
              </p>
              <p className="font-display text-3xl uppercase tracking-tighter leading-[0.88]">
                GOWTHAMY
              </p>
              <p className="text-xs font-medium tracking-wide leading-relaxed">
                Visit or contact G6 Creations in Kilinochchi to discuss your tailoring needs.
              </p>
            </ScrollItem>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
