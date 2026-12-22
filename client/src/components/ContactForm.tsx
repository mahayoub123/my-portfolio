import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const ContactForm = () => {
  const { t } = useLanguage();
  const content = t.sections.contact.form;
  const reduce = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // سنربط النموذج بالـ Backend بعد الانتهاء من الواجهة.
  };

  const inputClasses =
    "w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-3 text-[var(--text-primary)] outline-none transition duration-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15";

  return (
    <motion.form onSubmit={handleSubmit} initial={reduce ? false : { opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          {content.name}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          {content.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-medium">
          {content.subject}
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          required
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          {content.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          required
          className={inputClasses}
        />
      </div>

      <motion.button
        whileHover={reduce ? undefined : { y: -3, scale: 1.02 }}
        whileTap={reduce ? undefined : { scale: 0.97 }}
        type="submit"
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500"
      >
        {content.send}
        <Send size={18} />
      </motion.button>
    </motion.form>
  );
};

export default ContactForm;
