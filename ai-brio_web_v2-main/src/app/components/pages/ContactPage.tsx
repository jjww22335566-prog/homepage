import { useMemo, useState, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_TOPIC_ORDER,
  CONTACT_TOPICS,
  isContactTopicId,
  type ContactTopicId,
} from "../../../site/contact";
import { GlobalPageLayout } from "../global/GlobalPageLayout";

type FormState = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  message: string;
};

type FieldName = keyof FormState;
type ErrorState = Partial<Record<FieldName, string>>;
type TouchedState = Partial<Record<FieldName, boolean>>;

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [topic, setTopic] = useState<ContactTopicId>(getInitialTopic);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [touched, setTouched] = useState<TouchedState>({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validateForm(form, topic), [form, topic]);
  const selectedTopic = CONTACT_TOPICS[topic];
  const selectedDescription =
    "description" in selectedTopic ? selectedTopic.description : undefined;
  const mailtoHref = buildMailtoHref(topic, form);
  const isProfessional = topic === "professional";

  function updateTopic(nextTopic: ContactTopicId) {
    setTopic(nextTopic);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("topic", nextTopic);
      window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}`);
    }
  }

  function updateField(name: FieldName, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function markTouched(name: FieldName) {
    setTouched((current) => ({ ...current, [name]: true }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setTouched({
      name: true,
      email: true,
      phone: true,
      organization: true,
      message: true,
    });

    if (Object.keys(errors).length > 0) return;

    if (typeof window !== "undefined") {
      window.location.href = mailtoHref;
    }
  }

  return (
    <GlobalPageLayout currentSection="contact">
      <section
        aria-labelledby="contact-heading"
        style={{
          padding: "var(--space-6) var(--space-4) var(--space-7)",
          minHeight: "calc(100vh - var(--header-height-mobile) - 220px)",
          background:
            "radial-gradient(circle at top left, rgba(45, 106, 79, 0.12) 0%, rgba(45, 106, 79, 0) 34%), linear-gradient(180deg, #f5f1e8 0%, var(--color-bg) 100%)",
        }}
      >
        <div className="contact-shell">
          <div className="contact-hero">
            <span className="contact-eyebrow">Contact</span>
            <h1 id="contact-heading" tabIndex={-1} className="contact-title">
              Contact
            </h1>
            <p className="contact-copy contact-copy--lead">
              제품·일반 문의와 전문 분야 문의를 나누어 받고 있습니다. 주제를
              선택하신 후 내용을 남겨 주세요.
            </p>
          </div>

          <div className="contact-grid">
            <aside className="contact-panel" aria-labelledby="contact-topic-heading">
              <h2 id="contact-topic-heading" className="contact-section-title">
                문의 주제
              </h2>
              <fieldset className="contact-topic-list">
                <legend className="sr-only">문의 주제 선택</legend>
                {CONTACT_TOPIC_ORDER.map((topicId) => {
                  const item = CONTACT_TOPICS[topicId];
                  const active = topic === topicId;
                  return (
                    <button
                      key={topicId}
                      type="button"
                      className={`contact-topic-btn${active ? " contact-topic-btn--active" : ""}`}
                      aria-pressed={active}
                      onClick={() => updateTopic(topicId)}
                    >
                      <span>{item.label}</span>
                      <small>{item.sla}</small>
                    </button>
                  );
                })}
              </fieldset>

              <div className="contact-sla" role="status" aria-live="polite">
                <strong>{selectedTopic.label}</strong>
                <span>{selectedTopic.sla}</span>
              </div>
            </aside>

            <form className="contact-panel contact-form" noValidate onSubmit={handleSubmit}>
              <div className="contact-form-intro" role="status" aria-live="polite">
                <span className="contact-form-intro-label">
                  {selectedTopic.label}
                </span>
                {selectedDescription ? (
                  <p className="contact-form-intro-desc">{selectedDescription}</p>
                ) : (
                  <p className="contact-form-intro-desc">
                    제품 사용, 구매, 배송 관련 문의를 받습니다.
                  </p>
                )}
              </div>

              <div className="contact-form-grid">
                <ContactField
                  id="contact-name"
                  label="이름"
                  value={form.name}
                  error={getVisibleError("name", errors, touched, submitted)}
                  required
                  onBlur={() => markTouched("name")}
                  onChange={(value) => updateField("name", value)}
                />
                <ContactField
                  id="contact-email"
                  label="이메일"
                  type="email"
                  value={form.email}
                  error={getVisibleError("email", errors, touched, submitted)}
                  required
                  onBlur={() => markTouched("email")}
                  onChange={(value) => updateField("email", value)}
                />
                <ContactField
                  id="contact-phone"
                  label="연락처"
                  type="tel"
                  value={form.phone}
                  onBlur={() => markTouched("phone")}
                  onChange={(value) => updateField("phone", value)}
                />
                <ContactField
                  id="contact-organization"
                  label="소속/기관"
                  value={form.organization}
                  error={getVisibleError("organization", errors, touched, submitted)}
                  required={isProfessional}
                  onBlur={() => markTouched("organization")}
                  onChange={(value) => updateField("organization", value)}
                />
                <ContactTextArea
                  id="contact-message"
                  label="문의 내용"
                  value={form.message}
                  error={getVisibleError("message", errors, touched, submitted)}
                  onBlur={() => markTouched("message")}
                  onChange={(value) => updateField("message", value)}
                />
              </div>

              <div className="contact-mail-note">
                <Mail size={16} aria-hidden="true" />
                <p>
                  작성하신 내용은 {CONTACT_EMAIL} 로 전달되며, 확인 후
                  회신드리겠습니다.
                </p>
              </div>

              <button type="submit" className="contact-submit gc-focus">
                메일 초안으로 보내기
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        .contact-shell {
          max-width: 1120px;
          margin: 0 auto;
          display: grid;
          gap: var(--space-5);
        }

        .contact-hero {
          display: grid;
          gap: var(--space-2);
          max-width: 760px;
        }

        .contact-eyebrow {
          width: fit-content;
          font-family: var(--font-kr-body);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0;
          color: var(--color-primary-dark);
        }

        .contact-title,
        .contact-section-title {
          margin: 0;
          font-family: var(--font-kr-headline);
          letter-spacing: 0;
          color: var(--color-text-primary);
        }

        .contact-title {
          font-size: clamp(36px, 7vw, 56px);
          line-height: 1.16;
        }

        .contact-section-title {
          font-size: clamp(22px, 4vw, 30px);
          line-height: 1.3;
        }

        .contact-copy {
          margin: 0;
          font-family: var(--font-kr-body);
          color: var(--color-text-secondary);
          line-height: 1.82;
        }

        .contact-copy--lead {
          font-size: clamp(16px, 3vw, 19px);
        }

        .contact-grid {
          display: grid;
          gap: var(--space-4);
        }

        .contact-panel {
          display: grid;
          gap: var(--space-3);
          padding: clamp(22px, 4vw, 32px);
          border-radius: var(--radius-xl);
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          box-shadow: var(--shadow-sm);
        }

        .contact-topic-list {
          display: grid;
          gap: 10px;
          border: 0;
          padding: 0;
          margin: 0;
        }

        .contact-topic-btn {
          display: grid;
          gap: 5px;
          width: 100%;
          min-height: 64px;
          padding: 13px 14px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border-light);
          background: var(--color-surface);
          color: var(--color-text-primary);
          font-family: var(--font-kr-body);
          text-align: left;
          cursor: pointer;
          transition:
            transform var(--duration-fast) var(--ease-out),
            border-color var(--duration-fast) var(--ease-out),
            background var(--duration-fast) var(--ease-out);
        }

        .contact-topic-btn:hover,
        .contact-topic-btn:focus-visible {
          transform: translateY(-1px);
          border-color: rgba(45, 106, 79, 0.28);
          background: var(--color-primary-subtle);
        }

        .contact-topic-btn--active {
          border-color: rgba(45, 106, 79, 0.42);
          background: var(--color-primary-subtle);
        }

        .contact-topic-btn span {
          font-size: 15px;
          font-weight: 800;
        }

        .contact-topic-btn small {
          font-size: 12px;
          color: var(--color-text-muted);
          line-height: 1.5;
        }

        .contact-sla,
        .contact-resource-note,
        .contact-mail-note {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          padding: 14px 16px;
          border-radius: var(--radius-lg);
          font-family: var(--font-kr-body);
          font-size: 14px;
          line-height: 1.7;
        }

        .contact-sla {
          display: grid;
          gap: 3px;
          background: var(--color-primary-subtle);
          border: 1px solid rgba(45, 106, 79, 0.16);
          color: var(--color-primary-dark);
        }

        .contact-sla strong {
          font-size: 14px;
        }

        .contact-resource-note {
          background: var(--color-warning-bg);
          border: 1px dashed rgba(221, 161, 94, 0.7);
          color: var(--color-warning);
        }

        .contact-resource-note p,
        .contact-mail-note p {
          margin: 0;
        }

        .contact-form-intro {
          display: grid;
          gap: 6px;
          padding: 16px 18px;
          border-radius: var(--radius-lg);
          background: var(--color-primary-subtle);
          border: 1px solid rgba(45, 106, 79, 0.16);
        }

        .contact-form-intro-label {
          font-family: var(--font-kr-body);
          font-size: 15px;
          font-weight: 800;
          color: var(--color-primary-dark);
        }

        .contact-form-intro-desc {
          margin: 0;
          font-family: var(--font-kr-body);
          font-size: 14px;
          line-height: 1.7;
          color: var(--color-text-secondary);
        }

        .contact-form-grid {
          display: grid;
          gap: var(--space-3);
        }

        .contact-field {
          display: grid;
          gap: 8px;
        }

        .contact-field--full {
          grid-column: 1 / -1;
        }

        .contact-label {
          font-family: var(--font-kr-body);
          font-size: 14px;
          font-weight: 800;
          color: var(--color-text-primary);
        }

        .contact-required {
          margin-left: 6px;
          font-size: 12px;
          color: var(--color-primary-dark);
        }

        .contact-input,
        .contact-textarea {
          width: 100%;
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border-light);
          background: var(--color-surface);
          padding: 12px 14px;
          font-family: var(--font-kr-body);
          font-size: 15px;
          color: var(--color-text-primary);
          box-sizing: border-box;
        }

        .contact-input {
          min-height: 48px;
        }

        .contact-textarea {
          min-height: 150px;
          resize: vertical;
          line-height: 1.65;
        }

        .contact-input:focus,
        .contact-textarea:focus {
          outline: 2px solid rgba(45, 106, 79, 0.28);
          outline-offset: 2px;
          border-color: rgba(45, 106, 79, 0.36);
        }

        .contact-input[aria-invalid="true"],
        .contact-textarea[aria-invalid="true"] {
          border-color: var(--color-primary-dark);
        }

        .contact-error {
          margin: 0;
          font-family: var(--font-kr-body);
          font-size: 12px;
          color: var(--color-primary-dark);
          line-height: 1.5;
        }

        .contact-mail-note {
          background: rgba(45, 106, 79, 0.06);
          border: 1px solid rgba(45, 106, 79, 0.14);
          color: var(--color-text-secondary);
        }

        .contact-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 52px;
          border: 0;
          border-radius: var(--radius-full);
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          font-family: var(--font-kr-body);
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          text-decoration: none;
          transition:
            transform var(--duration-fast) var(--ease-out),
            background var(--duration-fast) var(--ease-out);
        }

        .contact-submit:hover {
          transform: translateY(-1px);
          background: var(--color-primary-dark);
        }

        @media (min-width: 768px) {
          .contact-grid {
            grid-template-columns: minmax(280px, 0.78fr) minmax(0, 1.22fr);
            align-items: start;
          }

          .contact-form-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 599px) {
          .contact-panel {
            padding: 20px;
          }
        }
      `}</style>
    </GlobalPageLayout>
  );
}

function ContactField({
  id,
  label,
  type = "text",
  value,
  error,
  required = false,
  onBlur,
  onChange,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  error?: string;
  required?: boolean;
  onBlur: () => void;
  onChange: (value: string) => void;
}) {
  const errorId = `${id}-error`;

  return (
    <div className="contact-field">
      <label htmlFor={id} className="contact-label">
        {label}
        {required ? <span className="contact-required">필수</span> : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        required={required}
        aria-required={required ? "true" : undefined}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? errorId : undefined}
        className="contact-input"
        onBlur={onBlur}
        onChange={(event) => onChange(event.currentTarget.value)}
      />
      {error ? (
        <p id={errorId} className="contact-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function ContactTextArea({
  id,
  label,
  value,
  error,
  onBlur,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onBlur: () => void;
  onChange: (value: string) => void;
}) {
  const errorId = `${id}-error`;

  return (
    <div className="contact-field contact-field--full">
      <label htmlFor={id} className="contact-label">
        {label}
        <span className="contact-required">필수</span>
      </label>
      <textarea
        id={id}
        name={id}
        value={value}
        required
        aria-required="true"
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? errorId : undefined}
        className="contact-textarea"
        onBlur={onBlur}
        onChange={(event) => onChange(event.currentTarget.value)}
      />
      {error ? (
        <p id={errorId} className="contact-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function getInitialTopic(): ContactTopicId {
  if (typeof window === "undefined") return "general";
  const topic = new URLSearchParams(window.location.search).get("topic");
  return isContactTopicId(topic) ? topic : "general";
}

function validateForm(form: FormState, topic: ContactTopicId): ErrorState {
  const errors: ErrorState = {};
  const name = form.name.trim();
  const email = form.email.trim();
  const organization = form.organization.trim();
  const message = form.message.trim();

  if (!name) {
    errors.name = "이름을 입력해 주세요";
  } else if (name.length < 2) {
    errors.name = "이름은 2자 이상 입력해 주세요";
  }

  if (!email) {
    errors.email = "이메일을 입력해 주세요";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "올바른 이메일 형식이 아닙니다";
  }

  if (topic === "professional" && !organization) {
    errors.organization = "전문 분야 문의는 소속/기관을 입력해 주세요";
  }

  if (!message) {
    errors.message = "문의 내용을 입력해 주세요";
  } else if (message.length < 10) {
    errors.message = "문의 내용은 10자 이상 입력해 주세요";
  }

  return errors;
}

function getVisibleError(
  field: FieldName,
  errors: ErrorState,
  touched: TouchedState,
  submitted: boolean
) {
  return submitted || touched[field] ? errors[field] : undefined;
}

function buildMailtoHref(topic: ContactTopicId, form: FormState) {
  const topicLabel = CONTACT_TOPICS[topic].label;
  const subject = `[AiBrio] ${topicLabel}`;
  const body = [
    `문의 주제: ${topicLabel}`,
    `이름: ${form.name}`,
    `이메일: ${form.email}`,
    `연락처: ${form.phone || "미입력"}`,
    `소속/기관: ${form.organization || "미입력"}`,
    "",
    "문의 내용:",
    form.message,
  ].join("\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
