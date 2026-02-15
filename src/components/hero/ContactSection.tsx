import React, { useState, type JSX } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  Send,
  CheckCircle,
} from "lucide-react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;
type TouchedFields = Partial<Record<keyof FormData, boolean>>;

export default function ContactSection(): JSX.Element {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<TouchedFields>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (name: keyof FormData, value: string): string => {
  // Do not validate until user types at least 3 characters
  if (value.trim().length < 3) return "";

  switch (name) {
    case "name":
      if (!/^[a-zA-Z\s]+$/.test(value)) {
        return "Name should contain letters only";
      }
      break;

    case "email":
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "Invalid email address";
      }
      break;

    case "phone":
      if (!/^\d{10}$/.test(value)) {
        return "Enter a valid 10-digit phone number";
      }
      break;

    case "message":
      if (value.length < 10) {
        return "Message must be at least 10 characters";
      }
      break;
  }

  return "";
};

  const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;
  const key = name as keyof FormData;

  setFormData((prev) => ({ ...prev, [key]: value }));

  if (touched[key] && value.length >= 3) {
    setErrors((prev) => ({
      ...prev,
      [key]: validate(key, value),
    }));
  } else {
    setErrors((prev) => ({ ...prev, [key]: "" }));
  }
};


  const handleBlur = (
  e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  const key = e.target.name as keyof FormData;

  setTouched((prev) => ({ ...prev, [key]: true }));

  if (formData[key].length >= 3) {
    setErrors((prev) => ({
      ...prev,
      [key]: validate(key, formData[key]),
    }));
  }
};


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: FormErrors = {};

    (Object.keys(formData) as (keyof FormData)[]).forEach((key) => {
      const err = validate(key, formData[key]);
      if (err) newErrors[key] = err;
    });

    setErrors(newErrors);

    setTouched({
      name: true,
      email: true,
      phone: true,
      message: true,
    });

    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      setErrors({});
      setTouched({});

      setTimeout(() => setSubmitted(false), 2000);
    }, 1500);
  };

  const isFormValid =
    Object.values(formData).every((v) => v.trim() !== "") &&
    Object.values(errors).every((e) => !e);

  return (
    <section className="w-full py-20 px-4 bg-gradient-to-br from-white via-[#f9f6fc] to-[#eef6fb] flex justify-center relative">

      {/* SUCCESS POPUP */}
      {submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />

          <div className="relative max-w-md w-full p-6 rounded-3xl bg-white shadow-[0_40px_120px_-30px_rgba(0,0,0,0.35)]">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle size={20} strokeWidth={2.5} />
              </div>

              <div>
                <p className="font-bold text-slate-800">Success</p>
                <p className="text-sm text-slate-600">
                  Your message has been sent. We'll get back to you shortly.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-6xl bg-white rounded-[2rem] shadow-[0_30px_80px_rgba(99,102,241,0.15)] overflow-hidden flex flex-col lg:flex-row">

        {/* LEFT SIDE */}
        <div className="w-full p-12 relative flex flex-col justify-center bg-gradient-to-br from-white via-purple-50/10 to-blue-50/10">

          <div className="max-w-md">
            <h2 className="text-4xl font-black text-slate-800 mb-3">
              Let's Connect
            </h2>

            <p className="text-slate-600 leading-relaxed mb-8">
              Excited to collaborate and create amazing projects.
              Reach me via email, phone, or social media!
            </p>

            <div className="flex flex-col gap-5">

              <ContactCard icon={<Mail />} title="Email" text="hello@reallycoolsite.com" color="text-blue-500" />

              <ContactCard icon={<Phone />} title="Phone" text="+1 (555) 000-1234" color="text-green-500" />

              <ContactCard icon={<MapPin />} title="Location" text="San Francisco, CA" color="text-purple-500" />

            </div>

            <div className="mt-8">
              <p className="text-sm text-slate-600 mb-2">
                Follow me for updates & insights
              </p>

              <div className="flex gap-4">
                <SocialIcon><Github /></SocialIcon>
                <SocialIcon><Twitter /></SocialIcon>
                <SocialIcon><Linkedin /></SocialIcon>
              </div>
            </div>
          </div>

          <div className="absolute bottom-[-5rem] right-[-5rem] w-80 h-80 bg-purple-500/10 blur-[120px] pointer-events-none" />
        </div>

        {/* RIGHT FORM */}
        <div className="w-full p-12 flex flex-col justify-center">

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <InputField
                name="name"
                placeholder="Your Name"
                value={formData.name}
                handleChange={handleChange}
                handleBlur={handleBlur}
                error={errors.name}
                touched={touched.name}
              />


              <InputField
                name="phone"
                placeholder="+91 XXXXX XXXXX"
                value={formData.phone}
                handleChange={handleChange}
                handleBlur={handleBlur}
                error={errors.phone}
                touched={touched.phone}
              />

              
              <InputField
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                handleChange={handleChange}
                handleBlur={handleBlur}
                error={errors.email}
                touched={touched.email}
                fullWidth
              />

            </div>

            <div>
              <textarea
                name="message"
                rows={5}
                placeholder="Your Message"
                className="w-full p-4 border-2 border-gray-300/60 rounded-xl font-mono font-semibold focus:border-purple-500 outline-none"
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.message && errors.message && (
                <p className="text-xs text-red-500 mt-1">{errors.message}</p>
              )}
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className={`px-12 py-4 rounded-xl font-bold flex items-center gap-2 transition-all
                ${
                  isFormValid && !isSubmitting
                    ? "bg-gradient-to-r from-slate-800 to-slate-900 text-white hover:scale-[0.98]"
                    : "bg-slate-500 text-slate-200 cursor-not-allowed"
                }`}
              >
                {isSubmitting ? "Processing..." : "Send Message"}
                <Send size={18} />
              </button>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------- SUB COMPONENTS ---------- */

type CardProps = {
  icon: React.ReactNode;
  title: string;
  text: string;
  color: string;
};

const ContactCard: React.FC<CardProps> = ({ icon, title, text, color }) => (
  <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition">
    <div className={`w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 ${color}`}>
      {icon}
    </div>
    <div>
      <span className="text-xs text-slate-400">{title}</span>
      <p className="font-semibold text-slate-800 text-sm">{text}</p>
    </div>
  </div>
);

const SocialIcon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <a className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 text-slate-800 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white transition transform hover:scale-110">
    {children}
  </a>
);

type InputProps = {
  name: keyof FormData;
  placeholder: string;
  value: string;
  handleChange: any;
  handleBlur: any;
  error?: string;
  touched?: boolean;
  type?: string;
  fullWidth?: boolean;
};

const InputField: React.FC<InputProps> = ({
  name,
  placeholder,
  value,
  handleChange,
  handleBlur,
  error,
  touched,
  type = "text",
  fullWidth = false,
}) => (
  <div className={`flex flex-col ${fullWidth ? "col-span-full" : ""}`}>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      onBlur={handleBlur}
      className="p-4 border-2 border-gray-300/60 rounded-xl font-mono font-semibold focus:border-purple-500 outline-none"
    />
    {touched && error && (
      <p className="text-xs text-red-500 mt-1">{error}</p>
    )}
  </div>
);
