import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Edit3, Send } from 'lucide-react';
import {
  BACKGROUND_OPTIONS,
  COLOR_PALETTE_OPTIONS,
  DESIGN_IDEAS,
  DISCIPLINES,
  FONT_PAIRING_OPTIONS,
} from '../data/studioData';
import type { ContactSubmission, StudioCustomization } from '../types/studio';
import { LiveDesignCanvas } from './LiveDesignCanvas';

interface ContactSectionProps {
  customization: StudioCustomization;
  onEditDesign: () => void;
  submissions: ContactSubmission[];
  onSubmitInquiry: (submission: ContactSubmission) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export function ContactSection({
  customization,
  onEditDesign,
  submissions,
  onSubmitInquiry,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactSubmission | null>(null);

  const discipline =
    DISCIPLINES.find((d) => d.id === customization.discipline) ?? DISCIPLINES[2];
  const idea =
    DESIGN_IDEAS.find((i) => i.id === customization.ideaId) ?? DESIGN_IDEAS[0];
  const bg =
    BACKGROUND_OPTIONS.find((b) => b.id === customization.backgroundId) ??
    BACKGROUND_OPTIONS[0];
  const palette =
    COLOR_PALETTE_OPTIONS.find((c) => c.id === customization.colorId) ??
    COLOR_PALETTE_OPTIONS[0];
  const font =
    FONT_PAIRING_OPTIONS.find((f) => f.id === customization.fontId) ??
    FONT_PAIRING_OPTIONS[0];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Ingresa tu nombre completo (mínimo 2 caracteres).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    const digitsOnly = phone.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Ingresa un número de contacto válido (mínimo 7 dígitos).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const summaryText = `${discipline.name} · ${idea.title} · Fondo: ${bg.label} · Color: ${palette.label} · Tipografía: ${font.displayLabel} + ${font.bodyLabel}`;
    const newRecord: ContactSubmission = {
      id: `orb-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      designSummary: summaryText,
      submittedAt: new Date().toLocaleString('es-CO', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    onSubmitInquiry(newRecord);
    setSubmittedRecord(newRecord);
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
  };

  return (
    <section id="contactanos" className="scroll-mt-16 bg-[#F5F4F0] border-b border-[#E5E3DC]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium tracking-wide text-[#52525B] mb-2">
            Paso 4 · Contáctanos
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113]"
            style={{ textWrap: 'balance' }}
          >
            Cuéntanos sobre tu proyecto
          </h2>
          <p className="text-base text-[#52525B] mt-2.5 leading-relaxed">
            Completa el formulario y adjuntaremos automáticamente la configuración visual que
            personalizaste para preparar tu propuesta.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Validated Contact Form (Wireframe Page 7) */}
          <div className="lg:col-span-7 bg-white border border-[#E5E3DC] rounded-2xl p-6 sm:p-8">
            {submittedRecord ? (
              <div className="py-6 space-y-5">
                <div className="flex items-start gap-3 text-[#166534] bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-4">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#14532D]">
                      Solicitud recibida con éxito
                    </h3>
                    <p className="text-sm text-[#166534] mt-1">
                      Gracias, {submittedRecord.name}. Nuestro equipo revisará tu diseño de{' '}
                      <strong>{discipline.name}</strong> y se pondrá en contacto contigo al correo{' '}
                      <span className="underline">{submittedRecord.email}</span> en menos de 24 horas
                      hábiles.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[#FAFAF8] border border-[#E5E3DC] rounded-xl text-xs text-[#52525B] space-y-1">
                  <p className="font-semibold text-[#111113]">Resumen adjunto:</p>
                  <p>{submittedRecord.designSummary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors cursor-pointer"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-1.5"
                  >
                    Nombre
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Sofía Restrepo"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-4 py-3 text-sm bg-[#FAFAF8] border rounded-lg text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#1E40AF] ${
                      errors.name ? 'border-[#BE123C]' : 'border-[#DEDAD0]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#BE123C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-1.5"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@empresa.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-4 py-3 text-sm bg-[#FAFAF8] border rounded-lg text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#1E40AF] ${
                        errors.email ? 'border-[#BE123C]' : 'border-[#DEDAD0]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#BE123C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-1.5"
                    >
                      Número de contacto
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+57 300 000 0000"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-4 py-3 text-sm bg-[#FAFAF8] border rounded-lg text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#1E40AF] ${
                        errors.phone ? 'border-[#BE123C]' : 'border-[#DEDAD0]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#BE123C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-1.5"
                  >
                    Detalles de tu proyecto (opcional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Cuéntanos fechas clave, entregables prioritarios o referencias adicionales..."
                    className="w-full px-4 py-3 text-sm bg-[#FAFAF8] border border-[#DEDAD0] rounded-lg text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#1E40AF] resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E40AF]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enviar solicitud</span>
                  </button>
                  <span className="text-xs text-[#52525B]">
                    Respuesta garantizada en menos de 24 h hábiles.
                  </span>
                </div>
              </form>
            )}

            {/* Recent Submissions History */}
            {submissions.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#E5E3DC]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-3">
                  Solicitudes recientes en este navegador ({submissions.length})
                </p>
                <div className="space-y-2.5">
                  {submissions.slice(0, 3).map((sub) => (
                    <div
                      key={sub.id}
                      className="p-3 bg-[#FAFAF8] border border-[#E5E3DC] rounded-lg text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <span className="font-semibold text-[#111113]">{sub.name}</span>
                        <span className="text-[#52525B]"> · {sub.designSummary}</span>
                      </div>
                      <span className="text-[#52525B] whitespace-nowrap shrink-0 tabular-nums">
                        {sub.submittedAt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Live Summary Panel (replacing empty X box in wireframe Page 7) */}
          <div className="lg:col-span-5 bg-white border border-[#E5E3DC] rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#52525B]">Selección actual</p>
                <h3 className="font-display text-lg font-bold text-[#111113]">
                  Resumen de tu diseño
                </h3>
              </div>
              <button
                type="button"
                onClick={onEditDesign}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E40AF] hover:bg-[#EFF6FF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Editar</span>
              </button>
            </div>

            <LiveDesignCanvas customization={customization} compact />

            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 pt-4 border-t border-[#E5E3DC] text-xs">
              <div>
                <dt className="text-[#52525B]">Disciplina</dt>
                <dd className="font-semibold text-[#111113] mt-0.5">{discipline.name}</dd>
              </div>
              <div>
                <dt className="text-[#52525B]">Concepto base</dt>
                <dd className="font-semibold text-[#111113] mt-0.5 truncate">{idea.title}</dd>
              </div>
              <div>
                <dt className="text-[#52525B]">Fondo</dt>
                <dd className="font-semibold text-[#111113] mt-0.5">{bg.label}</dd>
              </div>
              <div>
                <dt className="text-[#52525B]">Color de acento</dt>
                <dd className="font-semibold text-[#111113] mt-0.5 flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: palette.accentHex }}
                  />
                  <span>{palette.label}</span>
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[#52525B]">Tipografías</dt>
                <dd className="font-semibold text-[#111113] mt-0.5">
                  {font.displayLabel} + {font.bodyLabel}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
