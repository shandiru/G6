// Broken asymmetric 12-column lookbook inventory grid styled in Royal Purple, Soft Gold, and Lavender Mist.
import { Link } from 'react-router-dom';
import BoutiqueImage from './BoutiqueImage';
import DetailBadge from './DetailBadge';
import ScrollReveal from './ScrollReveal';
import ScrollItem from './ScrollItem';

const SPAN_CLASSES = [
  'lg:col-span-6',
  'lg:col-span-4 lg:col-start-8 lg:mt-24',
  'lg:col-span-5 lg:col-start-2',
  'lg:col-span-6 lg:col-start-7 lg:mt-16',
];

const ASPECT_CLASSES = [
  'aspect-[4/3]',
  'aspect-[3/4]',
  'aspect-[4/5]',
  'aspect-[4/3]',
];

export default function ProjectsSection({ projects, loading, error }) {
  return (
    <ScrollReveal as="section" className="py-20 sm:py-28 px-5 sm:px-8 border-b-2 border-[#3F1D38] bg-[#FBF3E8]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
        <ScrollItem as="div" depth={28} tilt="left">
        <div>
          <span className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
            03 // ARCHIVE INVENTORY
          </span>
          <h2 className="font-display text-5xl sm:text-7xl uppercase text-[#3F1D38] tracking-tighter leading-[0.85] mt-3">
            RECENT GARMENTS
          </h2>
        </div>
        </ScrollItem>

        <ScrollItem as="div" delay={0.14} depth={24} tilt="right" className="self-start sm:self-auto">
        <Link
          to="/projects"
          className="text-xs font-bold uppercase tracking-widest text-[#3F1D38] border-b-2 border-[#F0A87A] pb-0.5 hover:bg-[#F0A87A] hover:text-[#FBF3E8] hover:px-2 hover:line-through decoration-2 self-start sm:self-auto transition-all"
        >
          FULL LOOKBOOK ARCHIVE
        </Link>
        </ScrollItem>
      </div>

      {loading && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 aspect-[4/3] bg-[#3F1D38]/10 animate-pulse" />
          <div className="lg:col-span-4 lg:col-start-8 lg:mt-24 aspect-[3/4] bg-[#3F1D38]/10 animate-pulse" />
        </div>
      )}

      {!loading && error && (
        <p className="inline-block bg-[#3F1D38] text-[#FBF3E8] px-3 py-1.5 text-xs font-bold uppercase tracking-widest">
          {error}
        </p>
      )}

      {!loading && !error && projects.length === 0 && (
        <p className="text-xs uppercase tracking-widest text-[#3F1D38]/65 py-8">
          No lookbook pieces published yet.
        </p>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-14 gap-x-8 items-start">
          {projects.slice(0, 4).map((project, index) => (
            <ScrollItem
              as="div"
              key={project._id || project.slug}
              delay={(index % 4) * 0.1}
              depth={90}
              tilt={index % 2 === 0 ? 'left' : 'right'}
              className={SPAN_CLASSES[index % SPAN_CLASSES.length]}
            >
              <Link to={`/projects/${project.slug}`} className="group block space-y-4">
                <div className="relative overflow-hidden border-2 border-[#3F1D38]">
                  <BoutiqueImage
                    src={project.images?.[0]}
                    alt={project.title}
                    fallbackTitle={project.title}
                    containerClassName={`w-full ${ASPECT_CLASSES[index % ASPECT_CLASSES.length]}`}
                  />
                  <DetailBadge
                    label={project.fabric || project.occasion || 'HAND-FINISHED'}
                    position="top-right"
                  />
                </div>

                <div className="space-y-2 border-t-2 border-[#3F1D38] pt-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-3xl sm:text-4xl uppercase text-[#3F1D38] tracking-tighter leading-[0.88] group-hover:line-through decoration-[#F0A87A] decoration-2">
                      {project.title}
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-[#F0A87A] text-[#FBF3E8] px-2 py-0.5 shrink-0 border border-[#3F1D38]">
                      {project.service?.title || 'BESPOKE'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-widest">
                    <span className="line-through text-[#3F1D38]/45 font-mono">XS S M L XL</span>
                    <span className="font-bold bg-[#3F1D38] text-[#FBF3E8] px-2 py-0.5">
                      MADE TO MEASURE ONLY
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollItem>
          ))}
        </div>
      )}
    </ScrollReveal>
  );
}
