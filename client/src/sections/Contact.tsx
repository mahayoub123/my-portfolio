import { Mail, MapPin } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import ContactForm from "../components/ContactForm";
import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
  const { t } = useLanguage();
  const content = t.sections.contact;

  return (
    <section
      id="contact"
      className="bg-[var(--bg-primary)] px-6 py-24 text-[var(--text-primary)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Mail size={22} />
              </div>

              <div>
                <h3 className="font-semibold">{content.email}</h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {/* ضع بريدك الإلكتروني هنا */}
                  your-email@example.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <MapPin size={22} />
              </div>

              <div>
                <h3 className="font-semibold">{content.location}</h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {/* أضف موقعك الذي تريد عرضه */}
                </p>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
