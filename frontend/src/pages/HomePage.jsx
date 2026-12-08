// Home page orchestrating the HEAVYWEIGHT brutalist G6 Creations layout.
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { api } from '../api/client';
import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';
import HeroSection from '../components/HeroSection';
import PageTitle from '../components/PageTitle';
import ProjectsSection from '../components/ProjectsSection';
import ReviewsSection from '../components/ReviewsSection';
import ServicesSection from '../components/ServicesSection';
import { SAMPLE_PROJECTS, SAMPLE_REVIEWS, SAMPLE_SERVICES } from '../data/sampleShowcase';

export default function HomePage() {
  const [services, setServices] = useState(SAMPLE_SERVICES);
  const [projects, setProjects] = useState(SAMPLE_PROJECTS);
  const [reviews, setReviews] = useState(SAMPLE_REVIEWS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadHomeData() {
      setError('');
      try {
        const [svcRes, projRes, revRes] = await Promise.all([
          api.get('/services?featured=true'),
          api.get('/projects?featured=true&limit=4'),
          api.get('/reviews'),
        ]);
        if (!active) return;
        setServices(svcRes.data?.services?.length ? svcRes.data.services : SAMPLE_SERVICES);
        setProjects(projRes.data?.projects?.length ? projRes.data.projects : SAMPLE_PROJECTS);
        setReviews(revRes.data?.reviews?.length ? revRes.data.reviews : SAMPLE_REVIEWS);
      } catch {
        if (!active) return;
        setServices(SAMPLE_SERVICES);
        setProjects(SAMPLE_PROJECTS);
        setReviews(SAMPLE_REVIEWS);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadHomeData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageTitle title="" />
      <HeroSection />
      <ServicesSection services={services} loading={loading} error={error} />
      <AboutSection />
      <ProjectsSection projects={projects} loading={loading} error={error} />
      <ReviewsSection reviews={reviews} loading={loading} />
      <ContactSection services={services} />
    </motion.main>
  );
}
