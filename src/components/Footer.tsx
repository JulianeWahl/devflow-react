import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import Loader from "./Loader";

const footerLinks = {
  Product: ["Features", "Pricing", "Security", "Roadmap", "Changelog"],
  Company: ["About", "Blog", "Careers", "Press", "Partners"],
  Resources: ["Documentation", "Help Center", "Community", "API Reference", "Status"],
  Legal: ["Privacy", "Terms", "Cookie Policy", "Licenses", "Compliance"],
};

export default function Footer() {

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    }

    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-950/50 backdrop-blur-sm">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.18), transparent 40%)`,
        }}
      />
      <div className="absolute top-10 left-10 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-12">
          <div className="col-span-1 sm:col-span-3 lg:col-span-2 text-center sm:text-left">

          <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">

            <div className="w-8 h-8 flex items-center justify-center">
              <Loader />
            </div>

            <span className="text-xl font-bold leading-none">
              <span className="text-white">Dev</span>
              <span className="text-violet-400">Flow</span>
            </span>

          </div>

            <p className="text-gray-400 mb-6 max-w-xs mx-auto sm:mx-0 text-sm sm:text-base">
              Transform your workflow with AI-powered tools and automation. Built for modern teams.
            </p>

            <div className="flex justify-center sm:justify-start space-x-4">

              <a
                href="https://x.com/vraudev"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>

              <a
                href="https://github.com/JulianeWahl"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href="https://www.linkedin.com/in/juliane-wahl/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href="mailto:julianedev2026@gmail.com"
                className="p-2.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>

            </div>
          </div>
          <div className="sm:col-span-3 lg:col-span-4">
            <div className="grid grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">

              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>

                  <h3 className="font-semibold text-white mb-4">
                    {category}
                  </h3>

                  <ul className="space-y-3">

                    {links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="text-gray-400 hover:text-white transition-colors text-sm"
                        >
                          {link}
                        </a>
                      </li>
                    ))}

                  </ul>

                </div>
              ))}

            </div>
          </div>

        </div>
        <div className="pt-8 border-t border-white/10">

          <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">

            <p className="text-gray-400 text-sm">
              © 2025 JulianeWahl. All rights reserved.
            </p>

            <div className="flex items-center space-x-6 text-sm">

              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
              </a>

              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms of Service
              </a>

              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Cookie Settings
              </a>

            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}