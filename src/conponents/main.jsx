import profileImg from "./Gemini_Generated_Image_l1sd2yl1sd2yl1sd.png"
const Main=()=> {
  return (
    <main
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-b from-gray-50 to-white pt-28"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        {/* Text Content */}
        <section className="space-y-6">
          <span className="text-sm tracking-widest uppercase text-blue-600 font-medium">
            Software Developer
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Hi, I’m <span className="text-blue-600">Omkar</span><br />
            I build clean & scalable web experiences
          </h1>

          <p className="text-gray-600 max-w-xl text-lg leading-relaxed">
            I’m a passionate frontend developer focused on building elegant,
            performant, and user-friendly web applications using modern
            technologies like React and Tailwind CSS.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
            >
              View Projects
            </a>

            <a
              href="#Contact"
              className="px-6 py-3 rounded-full border border-gray-300 text-gray-800 font-medium hover:border-gray-900 transition"
            >
              Contact Me
            </a>
          </div>
        </section>

        {/* Profile Image */}
        <section className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-blue-100 blur-2xl opacity-60"></div>

            <img
              src={profileImg}
              alt="Profile"
              className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-white shadow-xl"
            />
          </div>
        </section>

      </div>
    </main>
  );
}

export default Main;