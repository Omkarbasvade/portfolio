import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-zinc-950 text-zinc-300 border-t border-zinc-800 overflow-hidden"id="Contact">
      {/* subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-transparent to-pink-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-semibold text-white tracking-wide">
              Omkar<span className="text-indigo-500">.</span>
            </h2>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed max-w-sm">
              Frontend developer crafting modern, clean and interactive
              web experiences with React & Tailwind CSS.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white text-lg font-medium mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              {["Home", "About", "Skills", "Projects", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-zinc-400 hover:text-white transition"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white text-lg font-medium mb-4">
              Connect
            </h3>

            <div className="flex gap-4 flex-wrap">
              {[
                {
                  icon: Instagram,
                  link: "https://www.instagram.com/omkarbasvde/?next=%2F",
                  hover: "hover:bg-gradient-to-tr hover:from-pink-500 hover:to-purple-600",
                },
                {
                  icon: Github,
                  link: "https://github.com/Omkarbasvade",
                  hover: "hover:bg-zinc-700",
                },
                {
                  icon: Linkedin,
                  link: "https://www.linkedin.com/in/omkar-basvade-278197363",
                  hover: "hover:bg-indigo-600",
                },
                {
                  icon: Mail,
                  link: "mailto:omkarbasvde@gmail.com",
                  hover: "hover:bg-emerald-600",
                },
                {
                  icon: MessageCircle,
                  link: "https://wa.me/919766863457",
                  hover: "hover:bg-green-600",
                },
              ].map(({ icon: Icon, link, hover }, i) => (
                <a
                  key={i}
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className={`group relative w-11 h-11 rounded-full bg-zinc-800
                              flex items-center justify-center
                              transition-all duration-300 ease-out
                              hover:-translate-y-1 ${hover}`}
                >
                  {/* ripple illusion using Tailwind only */}
                  <span
                    className="absolute inset-0 rounded-full scale-0
                               bg-white/30 opacity-0
                               transition-all duration-500
                               group-hover:scale-150 group-hover:opacity-100"
                  />
                  <Icon className="w-5 h-5 text-zinc-300 group-hover:text-white relative z-10" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* bottom */}
        <div className="border-t border-zinc-800 mt-10 pt-6 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} Omkar. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
