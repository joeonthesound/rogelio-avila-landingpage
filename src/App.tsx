import { FormEvent, useEffect, useState } from "react";

const copy = {
  es: {
    nav: ["Servicios", "Cómo trabajamos", "Preguntas"],
    badge: "Asesoría legal · Panamá",
    titleA: "Claridad legal para",
    titleB: "tomar el siguiente paso.",
    intro:
      "Orientación profesional en procesos penales, civiles, de familia, migratorios y gestiones administrativas ante instituciones del Estado.",
    primary: "Consultar por WhatsApp",
    secondary: "Ver áreas de práctica",
    response: "Atención directa y confidencial",
    statA: "5 áreas",
    statB: "de atención legal",
    statC: "ES · EN",
    statD: "atención bilingüe",
    servicesEyebrow: "Áreas de práctica",
    servicesTitle: "Acompañamiento legal según su situación",
    servicesIntro:
      "Cada caso requiere una evaluación individual. Seleccione el área que mejor describe su necesidad para preparar una primera consulta.",
    services: [
      [
        "Procesos penales",
        "Orientación y representación en las distintas etapas de un proceso penal.",
      ],
      [
        "Procesos civiles",
        "Asesoría en obligaciones, conflictos, reclamaciones y procedimientos civiles.",
      ],
      [
        "Derecho de familia",
        "Acompañamiento prudente en asuntos familiares y procesos relacionados.",
      ],
      [
        "Migración y visas",
        "Solicitudes, permisos, visas y trámites ante las autoridades migratorias.",
      ],
      [
        "Gestiones administrativas",
        "Solicitudes, consultas and actuaciones ante instituciones del Estado.",
      ],
      [
        "Representación legal",
        "Evaluación del asunto y definición de una ruta jurídica adecuada.",
      ],
    ],
    processEyebrow: "Proceso sencillo",
    processTitle: "Una consulta clara desde el primer contacto",
    steps: [
      [
        "01",
        "Cuéntenos su situación",
        "Complete el formulario con la información esencial, sin enviar datos sensibles.",
      ],
      [
        "02",
        "Evaluación inicial",
        "Se revisa el tipo de asunto y se coordina el canal apropiado para conversar.",
      ],
      [
        "03",
        "Próximos pasos",
        "Reciba orientación sobre documentos, alcance y forma de atención.",
      ],
    ],
    formEyebrow: "Primera consulta",
    formTitle: "Prepare su mensaje",
    formIntro:
      "Al enviar, se abrirá WhatsApp con un resumen listo para compartir. El envío no crea una relación abogado-cliente.",
    labels: [
      "Nombre completo",
      "Teléfono o correo",
      "Área legal",
      "¿En qué etapa se encuentra?",
      "Describa brevemente su situación",
      "¿Cómo prefiere ser contactado?",
    ],
    placeholders: [
      "Su nombre",
      "Ej. 6000-0000",
      "Seleccione una opción",
      "Seleccione una opción",
      "Evite incluir información altamente confidencial en este primer contacto",
      "Seleccione una opción",
    ],
    stages: [
      "Necesito orientación inicial",
      "Ya existe un proceso",
      "Tengo una fecha o audiencia próxima",
      "Necesito presentar una solicitud",
      "Otro",
    ],
    contact: ["WhatsApp", "Llamada", "Correo electrónico"],
    submit: "Enviar consulta por WhatsApp",
    privacy:
      "La información se utiliza únicamente para atender su solicitud. No envíe contraseñas, números completos de documentos ni pruebas sensibles por este formulario.",
    faqEyebrow: "Preguntas frecuentes",
    faqTitle: "Antes de contactarnos",
    faqs: [
      [
        "¿La primera conversación garantiza que el caso será aceptado?",
        "No. Primero se debe revisar la naturaleza del asunto, posibles conflictos y disponibilidad antes de confirmar una representación.",
      ],
      [
        "¿Qué documentos debo tener?",
        "Depende del caso. En el primer contacto puede indicar qué documentos posee; luego se le dirá cuáles son necesarios.",
      ],
      [
        "¿Puedo enviar información confidencial por WhatsApp?",
        "Para el primer contacto, comparta solo un resumen general. Los documentos sensibles deben enviarse únicamente por el medio que se le indique.",
      ],
    ],
    footer: "Abogado · Asesor y representante legal",
    disclaimer:
      "Contenido informativo. No constituye asesoría legal ni garantiza resultados.",
    waGreeting:
      "Hola, Mgtr. Rogelino Avilés. Deseo solicitar una consulta legal.",
  },
  en: {
    nav: ["Services", "How it works", "Questions"],
    badge: "Legal counsel · Panama",
    titleA: "Legal clarity for",
    titleB: "your next step.",
    intro:
      "Professional guidance in criminal, civil, family and immigration matters, as well as administrative proceedings before public institutions.",
    primary: "Chat on WhatsApp",
    secondary: "View practice areas",
    response: "Direct and confidential attention",
    statA: "5 areas",
    statB: "of legal assistance",
    statC: "ES · EN",
    statD: "bilingual service",
    servicesEyebrow: "Practice areas",
    servicesTitle: "Legal support for your situation",
    servicesIntro:
      "Every matter requires an individual assessment. Choose the area that best describes your needs to prepare an initial consultation.",
    services: [
      [
        "Criminal matters",
        "Guidance and representation throughout the stages of criminal proceedings.",
      ],
      [
        "Civil matters",
        "Advice on obligations, disputes, claims and civil proceedings.",
      ],
      [
        "Family law",
        "Prudent support in family matters and related proceedings.",
      ],
      [
        "Immigration and visas",
        "Applications, permits, visas and procedures before immigration authorities.",
      ],
      [
        "Administrative matters",
        "Applications, inquiries and proceedings before public institutions.",
      ],
      [
        "Legal representation",
        "Assessment of the matter and definition of an appropriate legal path.",
      ],
    ],
    processEyebrow: "Simple process",
    processTitle: "A clear consultation from the first contact",
    steps: [
      [
        "01",
        "Tell us what happened",
        "Complete the form with essential information, without sharing sensitive data.",
      ],
      [
        "02",
        "Initial assessment",
        "The type of matter is reviewed and the appropriate channel is arranged.",
      ],
      [
        "03",
        "Next steps",
        "Receive guidance on documents, scope and the form of assistance.",
      ],
    ],
    formEyebrow: "Initial consultation",
    formTitle: "Prepare your message",
    formIntro:
      "When submitted, WhatsApp will open with a ready-to-send summary. Submission does not create an attorney-client relationship.",
    labels: [
      "Full name",
      "Phone or email",
      "Legal area",
      "What stage are you at?",
      "Briefly describe your situation",
      "How do you prefer to be contacted?",
    ],
    placeholders: [
      "Your name",
      "E.g. 6000-0000",
      "Choose an option",
      "Choose an option",
      "Avoid highly confidential information in this first contact",
      "Choose an option",
    ],
    stages: [
      "I need initial guidance",
      "Proceedings have already started",
      "I have an upcoming hearing or deadline",
      "I need to submit an application",
      "Other",
    ],
    contact: ["WhatsApp", "Phone call", "Email"],
    submit: "Send consultation via WhatsApp",
    privacy:
      "The information is used only to respond to your request. Do not send passwords, full document numbers or sensitive evidence through this form.",
    faqEyebrow: "Frequently asked questions",
    faqTitle: "Before contacting us",
    faqs: [
      [
        "Does the first conversation guarantee that my case will be accepted?",
        "No. The nature of the matter, potential conflicts and availability must first be reviewed before representation is confirmed.",
      ],
      [
        "What documents should I have?",
        "It depends on the matter. During the first contact, you may indicate which documents you have; you will then be told what is required.",
      ],
      [
        "Can I send confidential information through WhatsApp?",
        "For the first contact, only share a general summary. Sensitive documents should be sent only through the channel indicated to you.",
      ],
    ],
    footer: "Attorney · Legal counsel and representative",
    disclaimer:
      "Informational content only. It is not legal advice and does not guarantee results.",
    waGreeting:
      "Hello, Mr. Rogelino Avilés. I would like to request a legal consultation.",
  },
};

export default function App() {
  const [lang, setLang] = useState<"es" | "en">("es");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [formStep, setFormStep] = useState(1);
  const t = copy[lang];
  const services = t.services.map((s) => s[0]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("revealed");
        }),
      { threshold: 0.14 },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);
  function nextStep(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const panel = e.currentTarget.querySelector(
      `[data-form-step="${formStep}"]`,
    );
    const required = Array.from(
      panel?.querySelectorAll<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >("[required]") ?? [],
    );
    const invalid = required.find((field) => !field.checkValidity());
    if (invalid) {
      invalid.reportValidity();
      return;
    }
    setFormStep((current) => Math.min(3, current + 1));
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const panel = e.currentTarget.querySelector('[data-form-step="3"]');
    const required = Array.from(
      panel?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        "[required]",
      ) ?? [],
    );
    const invalid = required.find((field) => !field.checkValidity());
    if (invalid) {
      invalid.reportValidity();
      return;
    }
    const d = new FormData(e.currentTarget);
    const message = `${t.waGreeting}\n\n*DATOS DE CONTACTO*\n${t.labels[0]}: ${d.get("name")}\n${t.labels[1]}: ${d.get("contact")}\n${lang === "es" ? "Ubicación" : "Location"}: ${d.get("location")}\n${t.labels[5]}: ${d.get("preference")}\n\n*INFORMACIÓN DEL ASUNTO*\n${t.labels[2]}: ${d.get("area")}\n${t.labels[3]}: ${d.get("stage")}\n${lang === "es" ? "Urgencia o fecha límite" : "Urgency or deadline"}: ${d.get("deadline") || "No indicada"}\n${lang === "es" ? "Otra parte involucrada" : "Other party involved"}: ${d.get("counterparty") || "No indicada"}\n${lang === "es" ? "Documentos disponibles" : "Documents available"}: ${d.get("documents")}\n\n*RESUMEN*\n${d.get("details")}\n\n*RESULTADO QUE BUSCA*\n${d.get("outcome")}`;
    window.open(
      `https://wa.me/50765164741?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }
  return (
    <main>
      <header id="header">
        <a className="brand" href="#top" aria-label="Rogelino Avilés inicio">
          <span className="monogram">RA</span>
          <span>
            Rogelino Avilés<small>{t.footer}</small>
          </span>
        </a>
        <nav>
          <a href="#services">{t.nav[0]}</a>
          <a href="#process">{t.nav[1]}</a>
          <a href="#faq">{t.nav[2]}</a>
        </nav>
        <div className="header-tools">
          <button
            className="theme-switch"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label={
              theme === "light" ? "Activar modo oscuro" : "Activar modo claro"
            }
          >
            <span className="theme-track">
              <i>{theme === "light" ? "☀" : "☾"}</i>
            </span>
          </button>
          <button
            className="lang"
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            aria-label="Change language"
          >
            {lang === "es" ? "EN" : "ES"}
          </button>
        </div>
      </header>
      <section className="hero" id="top">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">
            <span />
            {t.badge}
          </p>
          <h1>
            {t.titleA}
            <br />
            <em>{t.titleB}</em>
          </h1>
          <p className="lead">{t.intro}</p>
          <div className="actions">
            <a className="button primary" href="#consult">
              {t.primary} <b>↗</b>
            </a>
            <a className="button ghost" href="#services">
              {t.secondary}
            </a>
          </div>
          <p className="response">● {t.response}</p>
        </div>
        <div className="hero-card" data-reveal>
          <div className="seal">
            RA<span>LEX · FIDES</span>
          </div>
          <blockquote>
            “
            {lang === "es"
              ? "La estrategia comienza por comprender su situación."
              : "Strategy begins by understanding your situation."}
            ”
          </blockquote>
          <div className="card-name">
            Mgtr. Rogelino Avilés
            <small>
              {lang === "es"
                ? "Abogado · Asesor legal"
                : "Attorney · Legal counsel"}
            </small>
          </div>
          <div className="card-stats">
            <div>
              <strong>{t.statA}</strong>
              <span>{t.statB}</span>
            </div>
            <div>
              <strong>{t.statC}</strong>
              <span>{t.statD}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="services" data-reveal>
        <p className="eyebrow">
          <span />
          {t.servicesEyebrow}
        </p>
        <div className="section-heading">
          <h2>{t.servicesTitle}</h2>
          <p>{t.servicesIntro}</p>
        </div>
        <div className="service-grid">
          {t.services.map((s, i) => (
            <article key={s[0]} data-reveal>
              <span>0{i + 1}</span>
              <h3>{s[0]}</h3>
              <p>{s[1]}</p>
              <a href="#consult">
                {lang === "es" ? "Evaluar mi situación" : "Assess my situation"}{" "}
                →
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="expertise" data-reveal>
        <div className="expertise-intro">
          <p className="eyebrow light">
            <span />
            {lang === "es"
              ? "Orientación con propósito"
              : "Purposeful guidance"}
          </p>
          <h2>
            {lang === "es"
              ? "Entender el problema antes de definir la estrategia"
              : "Understand the problem before defining the strategy"}
          </h2>
          <p>
            {lang === "es"
              ? "Una atención jurídica útil comienza al identificar hechos, plazos, documentos y el objetivo real del cliente. Esta información permite preparar una conversación más eficiente y detectar qué vía legal conviene evaluar."
              : "Useful legal assistance begins by identifying facts, deadlines, documents and the client’s real objective. This helps prepare a more efficient conversation and identify which legal route should be assessed."}
          </p>
        </div>
        <div className="expertise-grid">
          {(lang === "es"
            ? [
                [
                  "Análisis inicial",
                  "Organización de los hechos y preguntas clave del asunto.",
                ],
                [
                  "Ruta jurídica",
                  "Identificación de opciones que deben evaluarse según el caso.",
                ],
                [
                  "Preparación documental",
                  "Orientación sobre la información y documentos relevantes.",
                ],
                [
                  "Comunicación clara",
                  "Explicación directa del proceso, alcance y próximos pasos.",
                ],
              ]
            : [
                [
                  "Initial analysis",
                  "Organization of the facts and key questions.",
                ],
                [
                  "Legal pathway",
                  "Identification of options to be assessed for the matter.",
                ],
                [
                  "Document preparation",
                  "Guidance on relevant information and documents.",
                ],
                [
                  "Clear communication",
                  "Direct explanation of process, scope and next steps.",
                ],
              ]
          ).map((item, i) => (
            <article key={item[0]} data-reveal>
              <b>0{i + 1}</b>
              <h3>{item[0]}</h3>
              <p>{item[1]}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="process" id="process">
        <div data-reveal>
          <p className="eyebrow light">
            <span />
            {t.processEyebrow}
          </p>
          <h2>{t.processTitle}</h2>
        </div>
        <div className="steps">
          {t.steps.map((s) => (
            <article key={s[0]} data-reveal>
              <strong>{s[0]}</strong>
              <div>
                <h3>{s[1]}</h3>
                <p>{s[2]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="consult" id="consult">
        <div className="consult-copy" data-reveal>
          <p className="eyebrow">
            <span />
            {t.formEyebrow}
          </p>
          <h2>
            {lang === "es"
              ? "Cuéntenos su situación en 3 pasos"
              : "Tell us about your situation in 3 steps"}
          </h2>
          <p>
            {lang === "es"
              ? "Este formulario organiza la información esencial para aprovechar mejor el primer contacto. Al finalizar se abrirá WhatsApp con el resumen preparado."
              : "This form organizes the essential information to make better use of the first contact. When finished, WhatsApp will open with the prepared summary."}
          </p>
          <div className="contact-card">
            <span>WA</span>
            <div>
              <small>WhatsApp</small>
              <strong>+507 6516-4741</strong>
            </div>
          </div>
          <div className="safe-note">
            <b>{lang === "es" ? "Importante" : "Important"}</b>
            <p>
              {lang === "es"
                ? "No incluya contraseñas, números completos de documentos, confesiones ni evidencia sensible en este primer mensaje."
                : "Do not include passwords, full document numbers, confessions or sensitive evidence in this first message."}
            </p>
          </div>
        </div>
        <form noValidate onSubmit={formStep < 3 ? nextStep : submit} data-reveal>
          <div className="form-progress">
            <div>
              <span style={{ width: `${formStep * 33.333}%` }} />
            </div>
            <p>
              {lang === "es"
                ? `Paso ${formStep} de 3`
                : `Step ${formStep} of 3`}
            </p>
          </div>
          <section
            className="form-panel"
            data-form-step="1"
            hidden={formStep !== 1}
          >
            <h3>{lang === "es" ? "Sus datos" : "Your details"}</h3>
            <p>
              {lang === "es"
                ? "¿Cómo podemos identificarle y contactarle?"
                : "How can we identify and contact you?"}
            </p>
            <div className="fields">
              <label>
                {t.labels[0]}
                <input name="name" required placeholder={t.placeholders[0]} />
              </label>
              <label>
                {t.labels[1]}
                <input
                  name="contact"
                  required
                  placeholder={t.placeholders[1]}
                />
              </label>
              <label>
                {lang === "es"
                  ? "Provincia o ubicación"
                  : "Province or location"}
                <input
                  name="location"
                  required
                  placeholder={
                    lang === "es" ? "Ej. Ciudad de Panamá" : "E.g. Panama City"
                  }
                />
              </label>
              <label>
                {t.labels[5]}
                <select name="preference" required defaultValue="">
                  <option value="" disabled>
                    {t.placeholders[5]}
                  </option>
                  {t.contact.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
            </div>
          </section>
          <section
            className="form-panel"
            data-form-step="2"
            hidden={formStep !== 2}
          >
            <h3>{lang === "es" ? "Contexto legal" : "Legal context"}</h3>
            <p>
              {lang === "es"
                ? "Ayúdenos a identificar el tipo y la urgencia del asunto."
                : "Help us identify the type and urgency of the matter."}
            </p>
            <div className="fields">
              <label>
                {t.labels[2]}
                <select name="area" required defaultValue="">
                  <option value="" disabled>
                    {t.placeholders[2]}
                  </option>
                  {services.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                {t.labels[3]}
                <select name="stage" required defaultValue="">
                  <option value="" disabled>
                    {t.placeholders[3]}
                  </option>
                  {t.stages.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                {lang === "es"
                  ? "Fecha límite, audiencia o urgencia"
                  : "Deadline, hearing or urgency"}
                <input
                  name="deadline"
                  placeholder={
                    lang === "es"
                      ? "Indique la fecha si existe"
                      : "Add a date if applicable"
                  }
                />
              </label>
              <label>
                {lang === "es"
                  ? "Otra persona o entidad involucrada"
                  : "Other person or entity involved"}
                <input
                  name="counterparty"
                  placeholder={
                    lang === "es"
                      ? "Nombre general para verificar conflictos"
                      : "General name for conflict check"
                  }
                />
              </label>
              <label className="wide">
                {lang === "es"
                  ? "¿Cuenta con documentos relacionados?"
                  : "Do you have related documents?"}
                <select name="documents" required defaultValue="">
                  <option value="" disabled>
                    {t.placeholders[2]}
                  </option>
                  <option>
                    {lang === "es"
                      ? "Sí, tengo documentos"
                      : "Yes, I have documents"}
                  </option>
                  <option>
                    {lang === "es" ? "No tengo documentos" : "No documents"}
                  </option>
                  <option>
                    {lang === "es" ? "No estoy seguro" : "I am not sure"}
                  </option>
                </select>
              </label>
            </div>
          </section>
          <section
            className="form-panel"
            data-form-step="3"
            hidden={formStep !== 3}
          >
            <h3>
              {lang === "es" ? "Resumen y objetivo" : "Summary and objective"}
            </h3>
            <p>
              {lang === "es"
                ? "Explique lo esencial con sus propias palabras."
                : "Explain the essentials in your own words."}
            </p>
            <div className="fields">
              <label className="wide">
                {t.labels[4]}
                <textarea
                  name="details"
                  required
                  rows={6}
                  placeholder={t.placeholders[4]}
                />
              </label>
              <label className="wide">
                {lang === "es"
                  ? "¿Qué resultado u orientación está buscando?"
                  : "What result or guidance are you seeking?"}
                <textarea
                  name="outcome"
                  required
                  rows={3}
                  placeholder={
                    lang === "es"
                      ? "Ej. conocer mis opciones, preparar una solicitud o recibir representación"
                      : "E.g. understand my options, prepare an application or obtain representation"
                  }
                />
              </label>
            </div>
            <label className="consent">
              <input type="checkbox" required />
              <span>{t.privacy}</span>
            </label>
          </section>
          <div className="form-nav">
            {formStep > 1 && (
              <button
                type="button"
                className="back"
                onClick={() => setFormStep((s) => s - 1)}
              >
                ← {lang === "es" ? "Anterior" : "Back"}
              </button>
            )}
            <button className="button primary" type="submit">
              {formStep < 3
                ? lang === "es"
                  ? "Continuar"
                  : "Continue"
                : t.submit}{" "}
              {formStep < 3 ? "→" : "↗"}
            </button>
          </div>
        </form>
      </section>
      <section className="section faq" id="faq">
        <p className="eyebrow">
          <span />
          {t.faqEyebrow}
        </p>
        <h2>{t.faqTitle}</h2>
        <div>
          {t.faqs.map((f, i) => (
            <details key={f[0]} open={i === 0}>
              <summary>
                {f[0]}
                <span>+</span>
              </summary>
              <p>{f[1]}</p>
            </details>
          ))}
        </div>
      </section>
      <footer>
        <a className="brand" href="#top">
          <span className="monogram">RA</span>
          <span>
            Rogelino Avilés<small>{t.footer}</small>
          </span>
        </a>
        <p>
          {t.disclaimer}
          <br />© 2026 Rogelino Avilés.
        </p>
        <a href="https://wa.me/50765164741" target="_blank" rel="noreferrer">
          WhatsApp ↗
        </a>
      </footer>
      <a
        className="floating-wa"
        href="https://wa.me/50765164741"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        WA
      </a>
    </main>
  );
}
