// Clean single-admin dashboard managing services, lookbook projects, reviews, enquiries, and security.
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import G6Logo from '../components/G6Logo';
import PageTitle from '../components/PageTitle';
import AdminEnquiriesTab from './AdminEnquiriesTab';
import AdminPasswordTab from './AdminPasswordTab';
import AdminProjectsTab from './AdminProjectsTab';
import AdminReviewsTab from './AdminReviewsTab';
import AdminServicesTab from './AdminServicesTab';

const TABS = [
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'enquiries', label: 'Enquiries' },
  { id: 'password', label: 'Password' },
];

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [tab, setTab] = useState('services');
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    const [svcRes, projRes, revRes, enqRes] = await Promise.all([
      api.get('/services'),
      api.get('/projects?limit=50'),
      api.get('/admin/reviews'),
      api.get('/admin/enquiries'),
    ]);
    setServices(svcRes.data?.services || []);
    setProjects(projRes.data?.projects || []);
    setReviews(revRes.data?.reviews || []);
    setEnquiries(enqRes.data?.enquiries || []);
  }, []);

  useEffect(() => {
    api
      .get('/auth/me')
      .then(async ({ data }) => {
        setAdmin(data.admin);
        await loadAll();
      })
      .catch(() => navigate('/admin/login', { replace: true }))
      .finally(() => setLoading(false));
  }, [loadAll, navigate]);

  async function handleLogout() {
    await api.post('/auth/logout').catch(() => {});
    navigate('/admin/login', { replace: true });
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F9F0E0] p-8 flex items-center justify-center text-sm">
        Loading boutique workspace...
      </main>
    );
  }

  if (!admin) return null;

  const pendingReviews = reviews.filter((r) => r.status === 'pending').length;
  const newEnquiries = enquiries.filter((e) => e.status === 'new').length;

  return (
    <div className="min-h-screen bg-[#F9F0E0] text-[#2E1622]">
      <PageTitle title="Admin Dashboard" />

      <header className="bg-[#FFFDF9] border-b border-[#5C1A3D]/15 px-5 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link to="/">
              <G6Logo />
            </Link>
            <span className="text-xs text-[#2E1622]/70 hidden sm:inline">
              Signed in as {admin.email}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="px-4 py-2 text-xs border border-[#5C1A3D]/25 text-[#5C1A3D] hover:bg-[#5C1A3D]/5"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 text-xs bg-[#5C1A3D] text-[#F9F0E0]"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-8 space-y-8">
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#FFFDF9] border border-[#5C1A3D]/15 p-4">
            <p className="text-xs uppercase tracking-wider text-[#2E1622]/70">Services</p>
            <p className="font-display text-3xl text-[#5C1A3D] mt-1 tabular-nums">{services.length}</p>
          </div>
          <div className="bg-[#FFFDF9] border border-[#5C1A3D]/15 p-4">
            <p className="text-xs uppercase tracking-wider text-[#2E1622]/70">Lookbook Pieces</p>
            <p className="font-display text-3xl text-[#5C1A3D] mt-1 tabular-nums">{projects.length}</p>
          </div>
          <div className="bg-[#FFFDF9] border border-[#5C1A3D]/15 p-4">
            <p className="text-xs uppercase tracking-wider text-[#2E1622]/70">Pending Reviews</p>
            <p className="font-display text-3xl text-[#5C1A3D] mt-1 tabular-nums">{pendingReviews}</p>
          </div>
          <div className="bg-[#FFFDF9] border border-[#5C1A3D]/15 p-4">
            <p className="text-xs uppercase tracking-wider text-[#2E1622]/70">New Enquiries</p>
            <p className="font-display text-3xl text-[#5C1A3D] mt-1 tabular-nums">{newEnquiries}</p>
          </div>
        </section>

        <div className="flex flex-wrap gap-2 border-b border-[#5C1A3D]/15 pb-4">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-4 py-2 text-xs uppercase tracking-widest border ${
                tab === item.id
                  ? 'bg-[#5C1A3D] text-[#F9F0E0] border-[#5C1A3D]'
                  : 'bg-[#FFFDF9] text-[#2E1622] border-[#5C1A3D]/20'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'services' && <AdminServicesTab services={services} onRefresh={loadAll} />}
        {tab === 'projects' && (
          <AdminProjectsTab projects={projects} services={services} onRefresh={loadAll} />
        )}
        {tab === 'reviews' && <AdminReviewsTab reviews={reviews} onRefresh={loadAll} />}
        {tab === 'enquiries' && <AdminEnquiriesTab enquiries={enquiries} onRefresh={loadAll} />}
        {tab === 'password' && <AdminPasswordTab />}
      </main>
    </div>
  );
}
