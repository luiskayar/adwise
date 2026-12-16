"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

type FieldErrors = { name: string; email: string; message: string };
type Status =
  | { type: "idle" }
  | { type: "sending" }
  | { type: "error"; detail?: string }
  | { type: "cooldown" };

const COOLDOWN_MS = 60_000;
const COOLDOWN_KEY = "adwise_contact_last";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactForm() {
  const t = useTranslations("contacto.form");
  const v = useTranslations("contacto.form.validation");
  const router = useRouter();

  const startedAt = useRef<number>(Date.now());

  const validateName = (value: string) => {
    if (value.trim() === "") return v("nameRequired");
    if (value.length > 50) return v("nameMax");
    if (value.length < 2) return v("nameMin");
    return "";
  };
  const validateEmail = (value: string) => {
    if (value.trim() === "") return v("emailRequired");
    if (value.length > 254) return v("emailMax");
    if (value.length < 5) return v("emailMin");
    if (!isValidEmail(value.trim())) return v("emailInvalid");
    return "";
  };
  const validateMessage = (value: string) => {
    if (value.trim() === "") return v("messageRequired");
    if (value.length > 1000) return v("messageMax");
    if (value.length < 10) return v("messageMin");
    return "";
  };

  const [values, setValues] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    subject: "",
    message: "",
  });
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<FieldErrors>({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });

  const runValidation = (field: keyof FieldErrors, value: string) => {
    const err =
      field === "name"
        ? validateName(value)
        : field === "email"
        ? validateEmail(value)
        : validateMessage(value);
    setErrors((prev) => ({ ...prev, [field]: err }));
    return err;
  };

  const onChange =
    (field: keyof typeof values) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const value = e.target.value;
      setValues((prev) => ({ ...prev, [field]: value }));
      if (field === "name" || field === "email" || field === "message") {
        setTouched((prev) => ({ ...prev, [field]: true }));
        runValidation(field, value);
      }
    };

  const cls = (field: keyof FieldErrors) => {
    if (!touched[field]) return "form-control input-adwise";
    return `form-control input-adwise ${errors[field] ? "is-invalid" : "is-valid"}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Anti-bot: espera mínima de 1 minuto entre envíos (lado cliente).
    const last = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
    if (Date.now() - last < COOLDOWN_MS) {
      setStatus({ type: "cooldown" });
      return;
    }

    const nameErr = runValidation("name", values.name);
    const emailErr = runValidation("email", values.email);
    const messageErr = runValidation("message", values.message);
    setTouched({ name: true, email: true, message: true });
    if (nameErr || emailErr || messageErr) return;

    setStatus({ type: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          InputName: values.name,
          InputCompany: values.company,
          InputEmail: values.email,
          InputPhone: values.phone,
          InputCountry: values.country,
          InputSubject: values.subject,
          InputMessage: values.message,
          website, // honeypot
          elapsedMs: Date.now() - startedAt.current,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
        router.push("/gracias");
      } else if (res.status === 429) {
        setStatus({ type: "cooldown" });
      } else {
        setStatus({ type: "error", detail: data.error });
      }
    } catch {
      setStatus({ type: "error" });
    }
  };

  return (
    <div className="container p-3 p-lg-5 pt-lg-3">
      {status.type === "error" && (
        <div className="alert alert-danger" role="alert">
          {t("errorAlert")}
          <label className="text-secondary" style={{ userSelect: "all" }}>
            sales@adwise.us
          </label>
        </div>
      )}
      {status.type === "cooldown" && (
        <div className="alert alert-warning" role="alert">
          {t("cooldown")}
        </div>
      )}
      <form id="contactForm" onSubmit={handleSubmit} noValidate>
        <div className="row">
          <div className="col-12 col-lg-6 mb-3">
            <label htmlFor="InputName" className="form-label text-form">
              {t("name")} <label className="text-danger">*</label>
            </label>
            <input
              type="text"
              className={cls("name")}
              id="InputName"
              name="InputName"
              maxLength={50}
              value={values.name}
              onChange={onChange("name")}
            />
            <div className="invalid-feedback">{errors.name}</div>
          </div>
          <div className="col-12 col-lg-6 mb-3">
            <label htmlFor="InputCompany" className="form-label text-form">
              {t("company")}{" "}
              <span className="text-secondary small">{t("optional")}</span>
            </label>
            <input
              type="text"
              className="form-control input-adwise"
              id="InputCompany"
              name="InputCompany"
              maxLength={100}
              value={values.company}
              onChange={onChange("company")}
            />
          </div>
        </div>

        <div className="row">
          <div className="col-12 col-lg-6 mb-3">
            <label htmlFor="InputEmail" className="form-label text-form">
              {t("email")} <label className="text-danger">*</label>
            </label>
            <input
              type="email"
              className={cls("email")}
              id="InputEmail"
              name="InputEmail"
              maxLength={254}
              value={values.email}
              onChange={onChange("email")}
            />
            <div className="invalid-feedback">{errors.email}</div>
          </div>
          <div className="col-12 col-lg-6 mb-3">
            <label htmlFor="InputPhone" className="form-label text-form">
              {t("phone")}{" "}
              <span className="text-secondary small">{t("optional")}</span>
            </label>
            <input
              type="tel"
              className="form-control input-adwise"
              id="InputPhone"
              name="InputPhone"
              maxLength={30}
              value={values.phone}
              onChange={onChange("phone")}
            />
          </div>
        </div>

        <div className="row">
          <div className="col-12 col-lg-6 mb-3">
            <label htmlFor="InputCountry" className="form-label text-form">
              {t("country")}{" "}
              <span className="text-secondary small">{t("optional")}</span>
            </label>
            <input
              type="text"
              className="form-control input-adwise"
              id="InputCountry"
              name="InputCountry"
              maxLength={60}
              value={values.country}
              onChange={onChange("country")}
            />
          </div>
          <div className="col-12 col-lg-6 mb-3">
            <label htmlFor="InputSubject" className="form-label text-form">
              {t("subject")}{" "}
              <span className="text-secondary small">{t("optional")}</span>
            </label>
            <select
              className="form-select input-adwise"
              id="InputSubject"
              name="InputSubject"
              value={values.subject}
              onChange={onChange("subject")}
            >
              <option value="">{t("subjectDefault")}</option>
              <option value="Talent Management">{t("subjectOptions.talent")}</option>
              <option value="Process Innovation">{t("subjectOptions.process")}</option>
              <option value="Finance & Audit">{t("subjectOptions.finance")}</option>
              <option value="Outsourcing">{t("subjectOptions.outsourcing")}</option>
              <option value="Adwise University">{t("subjectOptions.university")}</option>
              <option value="General">{t("subjectOptions.general")}</option>
            </select>
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="InputMessage" className="form-label text-form">
            {t("message")} <label className="text-danger">*</label>
          </label>
          <textarea
            className={cls("message")}
            id="InputMessage"
            name="InputMessage"
            rows={5}
            maxLength={1000}
            value={values.message}
            onChange={onChange("message")}
          />
          <div className="invalid-feedback">{errors.message}</div>
        </div>

        {/* Honeypot anti-bot: invisible para humanos, los bots lo rellenan */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          style={{
            position: "absolute",
            left: "-9999px",
            width: "1px",
            height: "1px",
            opacity: 0,
          }}
        />

        <button
          type="submit"
          className="btn btn-primary button-adwise"
          disabled={status.type === "sending"}
        >
          {status.type === "sending" ? t("sending") : t("submit")}
        </button>
      </form>
    </div>
  );
}
