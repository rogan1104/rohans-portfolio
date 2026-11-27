export default function FAQSection() {
  const faqs = [
    {
      q: "Are you currently available for opportunities?",
      a: "Affirmative. I’m actively open to internships, entry-level roles, and collaborative projects in software development and problem-solving domains."
    },
    {
      q: "Do you take up freelance or independent missions?",
      a: "Yes. I’m open to freelance, short-term, and experimental projects involving web systems, UI engineering, or data-driven logic."
    },
    {
      q: "What systems and technologies do you operate on?",
      a: "Primary systems include React, Tailwind CSS, Node.js, Express, Python, MongoDB, SQL, Git, REST APIs, and foundational ML concepts."
    },
    {
      q: "Are collaborations or mentorship requests welcome?",
      a: "Absolutely. I value collaboration, mentorship, and meaningful technical discussions."
    },
    {
      q: "What is your usual response window?",
      a: "Standard response time is within 24 hours. Priority transmissions are handled faster when clearly marked."
    }
  ];

  return (
    <section className="mt-32 px-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl tracking-widest text-foreground">
          FREQUENTLY ASKED QUESTIONS
        </h2>
        <p className="mt-3 text-base text-muted-foreground">
          Pre-flight clarifications before transmission
        </p>
      </div>

      {/* FAQ container */}
      <div className="max-w-4xl mx-auto space-y-5">
        {faqs.map((faq, index) => (
          <details
            key={index}
            open={index === 0}
            className="
              group relative overflow-hidden
              rounded-lg border border-border/40
              bg-gradient-to-br from-card/30 to-card/10
              p-5 transition
              hover:border-primary/60
            "
          >
            {/* Scan sweep */}
            <span
              className="
                pointer-events-none
                absolute inset-0
                bg-gradient-to-r
                from-transparent via-primary/10 to-transparent
                translate-x-[-120%]
                group-hover:translate-x-[120%]
                transition-transform duration-700 ease-out
              "
            />

            <summary className="cursor-pointer list-none flex items-center justify-between text-lg font-medium text-primary">
              {faq.q}
              <span className="text-primary/80 text-xl transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>

            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}