export default function NashvilleConcreteBusinessSite() {
  const services = [
    {
      title: 'Concrete Staining',
      description:
        'Give plain or faded concrete a refined, custom appearance with professional stain applications for patios, porches, walkways, pool decks, and interior slabs.',
    },
    {
      title: 'Concrete Sealing',
      description:
        'Protect concrete surfaces from moisture, UV exposure, stains, and surface wear with high-quality sealing systems designed for long-term durability.',
    },
    {
      title: 'Concrete Restoration',
      description:
        'Refresh aging concrete with cleaning, prep, surface improvement, and finish renewal that helps restore curb appeal without full replacement.',
    },
  ];

  const gallery = [
    {
      title: 'Patio Surface Upgrade',
      subtitle: 'Backyard entertaining area',
      image:
        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80',
    },
    {
      title: 'Garage Floor Finish',
      subtitle: 'Cleaner, sealed concrete',
      image:
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80',
    },
    {
      title: 'Outdoor Concrete Refresh',
      subtitle: 'Updated finish and protection',
      image:
        'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
    },
  ];

  const benefits = [
    'Local Nashville service you can count on',
    'Professional prep and application process',
    'Quality-focused workmanship',
    'Clear communication and reliable scheduling',
    'Long-lasting finishes designed for everyday use',
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      text: 'The finished patio looks completely different. Clean, professional, and exactly the updated look we wanted.',
    },
    {
      name: 'James T.',
      text: 'Easy to work with, on time, and very detail-oriented. The concrete sealing made a big difference right away.',
    },
    {
      name: 'Rachel P.',
      text: 'They helped us refresh old concrete without replacing it. The result looks sharp and much more polished.',
    },
  ];

  const faqs = [
    {
      q: 'How long does concrete staining last?',
      a: 'With the right prep and sealer, stained concrete can maintain its appearance for years. Lifespan depends on traffic, weather, and maintenance.',
    },
    {
      q: 'How often should concrete be resealed?',
      a: 'Most exterior surfaces should be resealed every 2 to 4 years, depending on exposure and wear.',
    },
    {
      q: 'Do you serve areas outside Nashville?',
      a: 'Yes. We serve Nashville and surrounding areas such as Brentwood, Franklin, Murfreesboro, Hendersonville, Mt. Juliet, and nearby communities.',
    },
    {
      q: 'How much does a project usually cost?',
      a: 'Pricing depends on square footage, current surface condition, prep requirements, and finish selection. We provide custom quotes based on your project.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <style>{`
        html { scroll-behavior: smooth; }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="text-xl font-semibold tracking-tight text-zinc-900">
            [YOUR BUSINESS NAME]
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-600 md:flex">
            <a href="#services" className="transition hover:text-zinc-900">Services</a>
            <a href="#gallery" className="transition hover:text-zinc-900">Gallery</a>
            <a href="#why-us" className="transition hover:text-zinc-900">Why Us</a>
            <a href="#service-area" className="transition hover:text-zinc-900">Service Area</a>
            <a href="#faq" className="transition hover:text-zinc-900">FAQ</a>
            <a href="#contact" className="transition hover:text-zinc-900">Contact</a>
          </nav>

          <a
            href="#contact"
            className="rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700"
          >
            Get Free Quote
          </a>
        </div>
      </header>

      <main>
        <section id="home" className="border-b border-zinc-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
            <div className="flex flex-col justify-center">
              <span className="mb-5 inline-flex w-fit rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
                Concrete Staining & Sealing in Nashville
              </span>
              <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
                Clean, durable concrete finishes for Nashville homes and businesses.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600">
                [YOUR BUSINESS NAME] provides professional concrete staining, concrete sealing, and restoration services across Nashville, Tennessee. We help upgrade surfaces with results that look polished, modern, and built to last.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="rounded-xl bg-zinc-900 px-6 py-3 text-center text-base font-semibold text-white transition hover:bg-zinc-700"
                >
                  Get Free Quote
                </a>
                <a
                  href="#services"
                  className="rounded-xl border border-zinc-300 px-6 py-3 text-center text-base font-semibold text-zinc-900 transition hover:bg-zinc-50"
                >
                  Explore Services
                </a>
              </div>

              <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
                <div className="rounded-2xl border border-zinc-200 p-5">
                  <div className="text-2xl font-semibold text-zinc-950">Local</div>
                  <div className="mt-1 text-sm text-zinc-600">Middle Tennessee service</div>
                </div>
                <div className="rounded-2xl border border-zinc-200 p-5">
                  <div className="text-2xl font-semibold text-zinc-950">Clean</div>
                  <div className="mt-1 text-sm text-zinc-600">Professional finish</div>
                </div>
                <div className="rounded-2xl border border-zinc-200 p-5">
                  <div className="text-2xl font-semibold text-zinc-950">Durable</div>
                  <div className="mt-1 text-sm text-zinc-600">Protection-focused work</div>
                </div>
              </div>
            </div>

            <div>
              <div className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-50 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80"
                  alt="Concrete surface project"
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[560px]"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Services</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Professional concrete services tailored to appearance and protection
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-600">
              We provide concrete staining, concrete sealing, and restoration for residential and commercial properties in Nashville and nearby areas.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm">
                <h3 className="text-xl font-semibold text-zinc-950">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-zinc-600">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="gallery" className="border-y border-zinc-200 bg-zinc-50">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Gallery</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                Showcase your concrete staining and sealing work with a clean portfolio section
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {gallery.map((item) => (
                <a
                  key={item.title}
                  href={item.image}
                  target="_blank"
                  rel="noreferrer"
                  className="group overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white shadow-sm"
                >
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-zinc-950">{item.title}</h3>
                    <p className="mt-1 text-sm text-zinc-500">{item.subtitle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="why-us" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Why Choose Us</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                Reliable service, quality work, and results that elevate your property
              </h2>
              <p className="mt-4 text-lg leading-8 text-zinc-600">
                We focus on clean execution, long-term value, and a straightforward customer experience. From first contact to final walkthrough, the process stays professional and easy.
              </p>
            </div>

            <div className="rounded-[2rem] border border-zinc-200 bg-zinc-50 p-8">
              <div className="space-y-5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-4 border-b border-zinc-200 pb-5 last:border-b-0 last:pb-0">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-zinc-900" />
                    <p className="text-base text-zinc-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="service-area" className="border-y border-zinc-200 bg-zinc-50">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Service Area</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                  Proudly serving Nashville and surrounding areas
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-600">
                  We provide concrete staining and concrete sealing services in Nashville, Tennessee, including neighborhoods and nearby cities that matter for local search visibility.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {['Nashville', 'East Nashville', 'Green Hills', '12 South', 'The Gulch', 'Belle Meade', 'Brentwood', 'Franklin', 'Murfreesboro', 'Hendersonville', 'Mt. Juliet', 'Smyrna'].map((area) => (
                    <span key={area} className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-700">
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white p-3 shadow-sm">
                <iframe
                  title="Nashville map"
                  src="https://www.google.com/maps?q=Nashville%2C%20Tennessee&z=9&output=embed"
                  className="h-[340px] w-full rounded-[1.5rem] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Testimonials</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Realistic review examples for a clean business presentation
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm">
                <div className="text-base font-semibold text-zinc-900">★★★★★</div>
                <p className="mt-4 text-sm leading-7 text-zinc-600">“{item.text}”</p>
                <p className="mt-5 text-sm font-semibold text-zinc-950">{item.name}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="border-y border-zinc-200 bg-zinc-50">
          <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">FAQ</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                Common questions from Nashville customers
              </h2>
            </div>

            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="rounded-[1.5rem] border border-zinc-200 bg-white p-6">
                  <summary className="cursor-pointer list-none text-lg font-semibold text-zinc-950">
                    {faq.q}
                  </summary>
                  <p className="mt-4 text-sm leading-7 text-zinc-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                Request a free quote
              </h2>
              <p className="mt-4 text-lg leading-8 text-zinc-600">
                Reach out for pricing, scheduling, and project questions. This section is ready for your actual business contact details and Google Business profile.
              </p>

              <div className="mt-8 space-y-4">
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">Phone</div>
                  <a href="tel:+16155550123" className="mt-2 block text-lg font-semibold text-zinc-950">
                    (615) 555-0123
                  </a>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">Email</div>
                  <a href="mailto:info@yourbusinessname.com" className="mt-2 block text-lg font-semibold text-zinc-950">
                    info@yourbusinessname.com
                  </a>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">Google Business Profile</div>
                  <a href="https://business.google.com/" target="_blank" rel="noreferrer" className="mt-2 inline-block text-lg font-semibold text-zinc-950 underline underline-offset-4">
                    View Profile
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-zinc-200 bg-zinc-50 p-8 shadow-sm">
              <form className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-700">Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-700">Phone</label>
                    <input
                      type="tel"
                      placeholder="(615) 555-0123"
                      className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Project Description</label>
                  <textarea
                    rows={6}
                    placeholder="Tell us about your project"
                    className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-zinc-900 px-6 py-3 text-base font-semibold text-white transition hover:bg-zinc-700"
                >
                  Request Free Quote
                </button>
                <p className="text-xs leading-6 text-zinc-500">
                  Connect this form to Formspree, Netlify Forms, EmailJS, or your backend before deployment.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-zinc-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} [YOUR BUSINESS NAME]. Concrete staining and concrete sealing in Nashville, Tennessee.</p>
          <div className="flex gap-5">
            <a href="#services" className="hover:text-zinc-900">Services</a>
            <a href="#gallery" className="hover:text-zinc-900">Gallery</a>
            <a href="#contact" className="hover:text-zinc-900">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
