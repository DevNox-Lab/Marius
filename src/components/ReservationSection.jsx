import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MessageCircle,
  Users,
} from 'lucide-react';
import { businessData, waLink } from '../data/businessData';

const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12];

export default function ReservationSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    seating: businessData.reservation.seating[0],
    occasion: businessData.reservation.occasions[0],
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const onChange = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const waMessage =
    `Hello Marius, I'd like to reserve a table.\n` +
    `Name: ${form.name}\n` +
    `Phone: ${form.phone}\n` +
    `Date: ${form.date}\n` +
    `Time: ${form.time}\n` +
    `Guests: ${form.guests}\n` +
    `Seating: ${form.seating}\n` +
    `Occasion: ${form.occasion}\n` +
    (form.notes ? `Notes: ${form.notes}\n` : '');

  return (
    <section id="reservations" className="section bg-marius-white">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">
              <CalendarCheck size={12} /> Reservations
            </span>
            <h2 className="mt-4 font-serif text-3xl text-marius-charcoal sm:text-4xl lg:text-5xl">
              Reserve your table at Marius.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-marius-gray sm:text-lg">
              {businessData.reservation.peakLine}
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-marius-charcoal">
              <li className="flex items-center gap-2">
                <Clock size={16} className="text-marius-red" /> Open daily{' '}
                {businessData.hours.range}
              </li>
              <li className="flex items-center gap-2">
                <Users size={16} className="text-marius-red" /> Solo, couple,
                family, or group tables
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-marius-red" /> Rooftop,
                outdoor, indoor, romantic, or family seating
              </li>
            </ul>

            <div className="mt-7 rounded-2xl border border-marius-cream-warm bg-marius-cream/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-marius-red">
                Peak window
              </p>
              <p className="mt-1 font-serif text-2xl text-marius-charcoal">
                {businessData.hours.peak}
              </p>
              <p className="mt-1 text-sm text-marius-gray">
                Reserve ahead during peak hours so we can keep your favorite
                seat.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.form
              onSubmit={onSubmit}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4 }}
              className="card relative p-5 sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="label">Full name</label>
                  <input
                    required
                    value={form.name}
                    onChange={onChange('name')}
                    placeholder="e.g. Yasmine Bennani"
                    className="input"
                  />
                </div>
                <div>
                  <label className="label">Phone number</label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={onChange('phone')}
                    placeholder="+212 …"
                    className="input"
                  />
                </div>
                <div>
                  <label className="label">Number of guests</label>
                  <select
                    value={form.guests}
                    onChange={onChange('guests')}
                    className="input"
                  >
                    {guestOptions.map((g) => (
                      <option key={g} value={g}>
                        {g} {g === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Date</label>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={onChange('date')}
                    className="input"
                  />
                </div>
                <div>
                  <label className="label">Time</label>
                  <input
                    required
                    type="time"
                    value={form.time}
                    onChange={onChange('time')}
                    className="input"
                  />
                </div>
                <div>
                  <label className="label">Seating preference</label>
                  <select
                    value={form.seating}
                    onChange={onChange('seating')}
                    className="input"
                  >
                    {businessData.reservation.seating.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Occasion</label>
                  <select
                    value={form.occasion}
                    onChange={onChange('occasion')}
                    className="input"
                  >
                    {businessData.reservation.occasions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="label">Special request</label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={onChange('notes')}
                    placeholder="Birthday cake, allergies, romantic table, kids menu, …"
                    className="input resize-none"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] text-marius-gray">
                  This is a frontend demo. No data is sent.
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={waLink(waMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-whatsapp"
                  >
                    <MessageCircle size={14} /> Send on WhatsApp
                  </a>
                  <button type="submit" className="btn-primary">
                    <CalendarCheck size={14} /> Confirm Reservation
                  </button>
                </div>
              </div>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 size={18} className="mt-0.5 text-emerald-600" />
                  <div>
                    <p className="font-semibold">Reservation requested.</p>
                    <p className="text-emerald-800/80">
                      In the live version, the Marius team confirms within
                      minutes. You can also send your reservation directly on
                      WhatsApp.
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
