import { useState } from 'react';
import {
  Download,
  Instagram as InstagramIcon,
  Loader as LoaderIcon,
  Mail,
  Phone,
  Send,
  Youtube,
  type LucideIcon,
} from 'lucide-react';
import type { Lang, Translations } from '@/types/content';
import { site } from '@/config/site';
import { submitBookingForm } from '@/adapters/form';
import { Reveal } from '../ui/Reveal';
import { Magnetic } from '../ui/Magnetic';
import { SectionHeader } from '../ui/SectionHeader';

type FormState = 'idle' | 'sending' | 'sent' | 'error';

interface ContactFormProps {
  t: Translations;
  lang: Lang;
}

export function ContactForm({ t, lang }: ContactFormProps) {
  const [data, setData] = useState({ name: '', venue: '', date: '', message: '' });
  const [state, setState] = useState<FormState>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('sending');
    const result = await submitBookingForm(data);
    setState(result.ok ? 'sent' : 'error');
  };

  const managerHours = lang === 'es' ? site.manager.hours_es : site.manager.hours_en;

  return (
    <section
      id="contacto"
      className="relative py-24 md:py-32 px-6 md:px-10 bg-ink2/40 border-t border-bone/10"
    >
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader
          number={t.contacto.number}
          label={t.contacto.label}
          heading={t.contacto.heading}
          subhead={t.contacto.sub}
        />

        <div className="grid md:grid-cols-12 gap-10 lg:gap-16">
          <Reveal className="md:col-span-7">
            <form onSubmit={submit} className="space-y-7">
              <div className="grid md:grid-cols-2 gap-6">
                <Field
                  label={t.contacto.name}
                  value={data.name}
                  onChange={(v) => setData({ ...data, name: v })}
                  placeholder={t.contacto.placeholderName}
                />
                <Field
                  label={t.contacto.venue}
                  value={data.venue}
                  onChange={(v) => setData({ ...data, venue: v })}
                  placeholder={t.contacto.placeholderVenue}
                />
              </div>
              <Field
                label={t.contacto.date}
                type="date"
                value={data.date}
                onChange={(v) => setData({ ...data, date: v })}
              />
              <Field
                label={t.contacto.message}
                multiline
                value={data.message}
                onChange={(v) => setData({ ...data, message: v })}
                placeholder={t.contacto.placeholderMessage}
              />

              <div className="pt-3">
                {state === 'sent' ? (
                  <div className="font-mono text-xs hairline accent-text border accent-border px-5 py-4 flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full accent-bg"></span>
                    {t.contacto.sent}
                  </div>
                ) : (
                  <Magnetic>
                    <button
                      type="submit"
                      disabled={state === 'sending'}
                      className="inline-flex items-center gap-3 px-7 py-4 accent-bg text-ink font-mono text-xs hairline font-semibold accent-glow hover:bg-bone transition disabled:opacity-60"
                    >
                      {state === 'sending' ? t.contacto.sending : t.contacto.submit}
                      {state === 'sending' ? (
                        <LoaderIcon size={16} strokeWidth={2} className="animate-spin" />
                      ) : (
                        <Send size={16} strokeWidth={2} />
                      )}
                    </button>
                  </Magnetic>
                )}
              </div>
            </form>
          </Reveal>

          <Reveal delay={150} className="md:col-span-5">
            <div className="space-y-7 border-l border-bone/10 pl-8 md:pl-10">
              <ContactLine
                Icon={Mail}
                label={t.contacto.email}
                value={site.bookingEmail}
                href={`mailto:${site.bookingEmail}`}
              />
              <ContactLine
                Icon={Phone}
                label={t.contacto.mgr}
                value={`${site.manager.name} · ${site.manager.phone}`}
                sub={managerHours}
              />
              <ContactLine
                Icon={InstagramIcon}
                label={t.contacto.ig}
                value="@caminoalexilio"
                href={site.social.instagram}
              />
              <ContactLine
                Icon={Youtube}
                label={t.contacto.yt}
                value="@CaminoAlExilio"
                href={site.social.youtube}
              />

              <div className="pt-6 border-t border-bone/10">
                <div className="font-mono text-[10px] hairline text-dust mb-3">
                  RIDER · PROMO PACK
                </div>
                <div className="flex flex-wrap gap-2">
                  <DownloadChip label="TECH RIDER · PDF" />
                  <DownloadChip label="STAGE PLOT · PDF" />
                  <DownloadChip label="PRESS PHOTOS · ZIP" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  multiline?: boolean;
}

function Field({
  label,
  value,
  onChange,
  placeholder = '',
  type = 'text',
  multiline = false,
}: FieldProps) {
  const id = label.replace(/\s+/g, '-').toLowerCase();
  const [focus, setFocus] = useState(false);
  return (
    <div>
      <label
        htmlFor={id}
        className={`block font-mono text-[10px] hairline mb-2 transition ${
          focus ? 'accent-text' : 'text-dust'
        }`}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          placeholder={placeholder}
          rows={4}
          className="field w-full resize-none"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          placeholder={placeholder}
          className="field w-full"
        />
      )}
    </div>
  );
}

interface ContactLineProps {
  Icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
  href?: string;
}

function ContactLine({ Icon, label, value, sub, href }: ContactLineProps) {
  const isExternal = !!href && /^https?:\/\//i.test(href);
  const Tag = href ? 'a' : 'div';
  return (
    <Tag
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className={`block group ${href ? 'cursor-pointer' : ''}`}
    >
      <div className="font-mono text-[10px] hairline text-dust mb-1 flex items-center gap-2">
        <Icon size={11} />
        {label}
      </div>
      <div className="font-display text-xl md:text-2xl text-bone group-hover:accent-text transition">
        {value}
      </div>
      {sub && <div className="font-mono text-[10px] hairline text-dust mt-1">{sub}</div>}
    </Tag>
  );
}

function DownloadChip({ label }: { label: string }) {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-2 border border-bone/20 hover:accent-border hover:accent-text transition text-bone font-mono text-[10px] hairline px-3 py-2"
    >
      <Download size={12} /> {label}
    </a>
  );
}
