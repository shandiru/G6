// Appointment request section styled in Royal Purple, Soft Gold, and Lavender Mist with Fitting Bag integration.
import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { api, getErrorMessage } from '../api/client';
import { useFittingBag } from '../context/FittingBagContext';
import ScrollReveal from './ScrollReveal';
import ScrollItem from './ScrollItem';

export default function ContactSection({ services = [] }) {
  const { items } = useFittingBag();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [serviceInterest, setServiceInterest] = useState('Custom Saree Blouses');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [company, setCompany] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const whatsappRaw = import.meta.env.VITE_WHATSAPP_NUMBER || '94766132982';
  const whatsappClean = whatsappRaw.replace(/[^\d]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(
    'Hello G6 Creations, I would like to ask about a tailoring fitting.'
  )}`;

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: '', text: '' });

    const shortlistNote =
      items.length > 0
        ? `\n\nShortlisted in Fitting Bag: ${items.map((item) => item.title).join(', ')}`
        : '';

    try {
      const { data } = await api.post('/enquiries', {
        name,
        contact,
        serviceInterest,
        preferredDate,
        message: `${message}${shortlistNote}`,
        company,
      });
      setFeedback({
        type: 'success',
        text: data?.message || 'Thank you. Your fitting request has been received.',
      });
      setName('');
      setContact('');
      setPreferredDate('');
      setMessage('');
    } catch (err) {
      setFeedback({ type: 'error', text: getErrorMessage(err) });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ScrollReveal as="section" id="contact" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#FBF3E8] text-[#3F1D38]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <ScrollItem as="div" depth={52} tilt="left" className="lg:col-span-5 space-y-6">
          <span className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
            05 // APPOINTMENTS
          </span>
          <h2 className="font-display text-5xl sm:text-7xl uppercase text-[#3F1D38] tracking-tighter leading-[0.85]">
            BOOK A FITTING
          </h2>

          <p className="text-sm text-[#3F1D38]/85 tracking-wide leading-relaxed max-w-md">
            Bring your bridal lehenga fabric, heirloom saree, or everyday kurta cloth for a focused
            one-on-one measurement session at our studio.
          </p>

          <ScrollItem as="div" delay={0.1} depth={36} tilt="right" className="bg-[#3F1D38] text-[#FBF3E8] p-6 space-y-4 text-xs tracking-widest uppercase border-2 border-[#3F1D38]">
            <div>
              <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2 py-0.5 text-[10px] font-bold">
                STUDIO
              </p>
              <p className="mt-1.5 font-bold text-[#FBF3E8]">14 Rose Garden Lane, Boutique Quarter</p>
            </div>
            <div>
              <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2 py-0.5 text-[10px] font-bold">
                HOURS
              </p>
              <p className="mt-1.5 font-bold text-[#FBF3E8]">Tue — Sun · 10:30 AM – 7:00 PM</p>
            </div>
            <div>
              <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2 py-0.5 text-[10px] font-bold">
                TELEPHONE
              </p>
              <p className="mt-1.5 font-bold text-[#FBF3E8] tabular-nums">+94 76 613 2982</p>
            </div>
          </ScrollItem>

          <ScrollItem as="div" delay={0.18} depth={24} tilt="left" className="inline-block">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#3F1D38] text-[#FBF3E8] text-xs font-bold uppercase tracking-widest hover:bg-[#F0A87A] hover:text-[#FBF3E8] border-2 border-[#3F1D38] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>MESSAGE ON WHATSAPP</span>
          </a>
          </ScrollItem>
        </ScrollItem>

        <ScrollItem
          as="form"
          depth={88}
          tilt="right"
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-[#FBF3E8] border-2 border-[#3F1D38] p-7 sm:p-10 space-y-5"
        >
          {items.length > 0 && (
            <div className="border-2 border-[#3F1D38] bg-[#F0A87A] text-[#FBF3E8] px-4 py-3 text-xs tracking-wide">
              <span className="font-bold uppercase tracking-widest">
                FITTING BAG ATTACHED ({items.length}):
              </span>{' '}
              <span className="font-medium">
                {items.map((item) => item.title).join(', ')}
              </span>
            </div>
          )}

          <div className="sr-only" aria-hidden="true">
            <label htmlFor="enquiry-company">Company</label>
            <input
              id="enquiry-company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="enquiry-name"
                className="block text-[11px] font-bold uppercase tracking-widest text-[#3F1D38] mb-2"
              >
                Your Name
              </label>
              <input
                id="enquiry-name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#FBF3E8] border-2 border-[#3F1D38] text-sm text-[#3F1D38] focus:outline-none focus:border-[#F0A87A]"
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-contact"
                className="block text-[11px] font-bold uppercase tracking-widest text-[#3F1D38] mb-2"
              >
                Phone or Email
              </label>
              <input
                id="enquiry-contact"
                type="text"
                required
                minLength={5}
                maxLength={140}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#FBF3E8] border-2 border-[#3F1D38] text-sm text-[#3F1D38] focus:outline-none focus:border-[#F0A87A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="enquiry-service"
                className="block text-[11px] font-bold uppercase tracking-widest text-[#3F1D38] mb-2"
              >
                Stitching Service
              </label>
              <select
                id="enquiry-service"
                value={serviceInterest}
                onChange={(e) => setServiceInterest(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#FBF3E8] border-2 border-[#3F1D38] text-sm text-[#3F1D38] focus:outline-none focus:border-[#F0A87A]"
              >
                {services.length > 0 ? (
                  services.map((svc) => (
                    <option key={svc._id || svc.slug} value={svc.title}>
                      {svc.title}
                    </option>
                  ))
                ) : (
                  <>
                    <option value="Bridal Lehengas & Trousseau">
                      Bridal Lehengas &amp; Trousseau
                    </option>
                    <option value="Custom Saree Blouses">Custom Saree Blouses</option>
                    <option value="Festive & Ethnic Ensembles">
                      Festive &amp; Ethnic Ensembles
                    </option>
                    <option value="Heirloom Alterations & Restyling">
                      Heirloom Alterations &amp; Restyling
                    </option>
                  </>
                )}
                <option value="General Fitting">General Fitting</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-date"
                className="block text-[11px] font-bold uppercase tracking-widest text-[#3F1D38] mb-2"
              >
                Preferred Week or Date
              </label>
              <input
                id="enquiry-date"
                type="text"
                maxLength={60}
                placeholder="e.g. Next Saturday afternoon"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#FBF3E8] border-2 border-[#3F1D38] text-sm text-[#3F1D38] focus:outline-none focus:border-[#F0A87A]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-message"
              className="block text-[11px] font-bold uppercase tracking-widest text-[#3F1D38] mb-2"
            >
              Garment Notes
            </label>
            <textarea
              id="enquiry-message"
              required
              minLength={10}
              maxLength={1500}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your fabric, event date, or silhouette preference..."
              className="w-full px-4 py-2.5 bg-[#FBF3E8] border-2 border-[#3F1D38] text-sm text-[#3F1D38] focus:outline-none focus:border-[#F0A87A]"
            />
          </div>

          {feedback.text && (
            <p
              className={`text-xs font-bold uppercase tracking-widest px-3 py-2 ${
                feedback.type === 'error'
                  ? 'bg-[#3F1D38] text-[#FBF3E8]'
                  : 'bg-[#F0A87A] text-[#FBF3E8]'
              }`}
              role="status"
            >
              {feedback.text}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-4 bg-[#F0A87A] text-[#FBF3E8] border-2 border-[#3F1D38] text-xs font-bold uppercase tracking-widest hover:bg-[#3F1D38] hover:text-[#FBF3E8] transition-colors disabled:opacity-60 cursor-pointer"
          >
            {submitting ? 'SENDING ENQUIRY...' : 'SEND FITTING ENQUIRY'}
          </button>
        </ScrollItem>
      </div>
    </ScrollReveal>
  );
}
