import ContactForm from "../components/ContactForm";

const Contact = () => {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-20 text-white">
      <section className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Contact
          </span>

          <h1 className="mb-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Get in Touch
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Have a project in mind or want to work together? Feel free to send
            me a message.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl sm:p-10">
          <ContactForm />
        </div>
      </section>
    </main>
  );
};

export default Contact;
