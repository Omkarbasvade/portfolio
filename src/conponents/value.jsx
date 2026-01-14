import resume from './final_OMKAR.pdf'
const ValueSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6 space-y-24">

        {/* ================= SERVICES ================= */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            What I Can Do For You
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            I help individuals and businesses build fast, modern, and
            user-friendly web experiences that convert visitors into clients.
          </p>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Landing Pages",
                desc: "High-converting landing pages optimized for speed and SEO.",
              },
              {
                title: "Portfolio Websites",
                desc: "Personal portfolios that showcase your skills professionally.",
              },
              {
                title: "Business Websites",
                desc: "Clean and responsive websites for startups and businesses.",
              },
              {
                title: "UI Redesign",
                desc: "Modern redesigns to improve usability and visual appeal.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-white border border-gray-200 rounded-2xl p-6
                           hover:shadow-xl transition"
              >
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">
                  {service.title}
                </h3>
                <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= LIVE STATS ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "10+", label: "Projects Built" },
            { value: "6+", label: "Months Experience" },
            { value: "100%", label: "Responsive Design" },
            { value: "24/7", label: "Client Support" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-8"
            >
              <h3 className="text-4xl font-bold text-blue-600">
                {stat.value}
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* ================= TESTIMONIALS ================= */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            What Clients Say
          </h2>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Rahul Sharma",
                role: "Startup Founder",
                text: "Omkar delivered a clean and modern website that perfectly matched our vision.",
              },
              {
                name: "Anjali Patil",
                role: "Freelancer",
                text: "Very professional, fast delivery, and excellent UI skills.",
              },
              {
                name: "Demo Client",
                role: "Business Owner",
                text: "Great communication and high-quality frontend work.",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-6
                           hover:shadow-lg transition"
              >
                <p className="text-gray-600 text-sm leading-relaxed">
                  “{testimonial.text}”
                </p>

                <div className="mt-4">
                  <h4 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= RESUME CTA ================= */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Want to Work Together?
          </h2>
          <p className="mt-3 text-gray-600">
            Download my resume or contact me to discuss your project.
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <a
              href={resume}
              download
              className="px-8 py-3 rounded-full bg-blue-600 text-white font-medium
                         hover:bg-blue-700 transition"
            >
              Download Resume (PDF)
            </a>

            <a
              href="https://wa.me/919766863457?text=Hi%20Omkar,%20I%20saw%20your%20portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full border border-gray-300"
            >
              Contact Me
            </a>

        </div>
      </div>

    </div>
    </section >
  );
};

export default ValueSection;
