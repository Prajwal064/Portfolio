import { FaDribbble, FaTwitter, FaInstagram } from "react-icons/fa";

const NAV_LINKS = ["About", "Works", "Services", "Contact"];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200">
          <img
            src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80"
            alt="avatar"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Nav Links */}
        <ul className="flex gap-12 text-gray-500 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-gray-900 transition-colors">
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Social Icons */}
        <div className="flex items-center gap-4 text-gray-400">
          <a href="#" className="p-2 rounded-full bg-indigo-100 text-indigo-600 hover:bg-indigo-200 transition-colors">
            <FaDribbble size={16} />
          </a>
          <a href="#" className="hover:text-gray-700 transition-colors">
            <FaTwitter size={18} />
          </a>
          <a href="#" className="hover:text-gray-700 transition-colors">
            <FaInstagram size={18} />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-6 mt-4 rounded-3xl bg-gray-50 overflow-hidden relative min-h-[600px] flex items-center">
        {/* Decorative scattered shapes */}
        <Decorations />

        {/* Left Content */}
        <div className="relative z-10 pl-16 pr-8 py-16 max-w-xl">
          <h1 className="text-6xl font-black leading-tight text-gray-900 mb-2">
            Building digital
            <br />
            products, brands
          </h1>
          <h1 className="text-6xl font-black leading-tight flex items-center gap-3 mb-6">
            <span className="inline-flex items-center justify-center w-14 h-14 bg-indigo-600 rounded-full flex-shrink-0">
              {/* dribbble-like icon */}
              <FaDribbble className="text-white" size={26} />
            </span>
            <span className="text-indigo-600">experience.</span>
          </h1>

          <p className="text-gray-500 text-base leading-relaxed mb-8">
            a <span className="font-bold text-gray-800">Product Designer</span> and{" "}
            <span className="font-bold text-gray-800">Visual Developer</span> in SF.
            <br />
            I specialize in UI/UX Design, Responsive Web Design,
            <br />
            and Visual Development.
          </p>

          {/* Email CTA */}
          <div className="flex items-stretch gap-0 max-w-md">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-5 py-4 bg-white border border-gray-200 rounded-l-xl text-sm text-gray-600 placeholder-gray-400 outline-none focus:border-indigo-400 transition-colors"
            />
            <button className="px-6 py-4 bg-indigo-600 text-white text-sm font-semibold rounded-r-xl hover:bg-indigo-700 transition-colors whitespace-nowrap">
              Connect With Me
            </button>
          </div>
        </div>

        {/* Right — Person Image */}
        <div className="absolute right-0 bottom-0 h-full flex items-end pointer-events-none select-none">
          <img
            src="https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="designer"
            className="h-[95%] w-auto object-cover object-top"
            style={{ maxWidth: "480px" }}
          />
        </div>
      </section>
    </div>
  );
}

function Decorations() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Indigo dashes */}
      <div className="absolute top-[18%] left-[48%] w-8 h-1.5 bg-indigo-500 rounded-full rotate-[-40deg]" />
      <div className="absolute top-[55%] left-[43%] w-6 h-1.5 bg-indigo-400 rounded-full rotate-[30deg]" />
      <div className="absolute bottom-[20%] left-[50%] w-8 h-1.5 bg-indigo-600 rounded-full rotate-[-30deg]" />
      <div className="absolute top-[30%] right-[22%] w-7 h-1.5 bg-indigo-500 rounded-full rotate-[50deg]" />
      <div className="absolute bottom-[35%] right-[10%] w-8 h-1.5 bg-indigo-500 rounded-full rotate-[-20deg]" />
      <div className="absolute top-[15%] right-[10%] w-6 h-1.5 bg-indigo-400 rounded-full rotate-[60deg]" />

      {/* Gray dashes */}
      <div className="absolute top-[25%] left-[55%] w-5 h-1 bg-gray-300 rounded-full rotate-[80deg]" />
      <div className="absolute top-[60%] left-[47%] w-5 h-1 bg-gray-300 rounded-full rotate-[-70deg]" />
      <div className="absolute top-[40%] right-[28%] w-5 h-1 bg-gray-300 rounded-full rotate-[30deg]" />
      <div className="absolute bottom-[28%] right-[20%] w-4 h-1 bg-gray-300 rounded-full rotate-[-45deg]" />
      <div className="absolute top-[10%] right-[18%] w-4 h-1 bg-gray-300 rounded-full rotate-[70deg]" />

      {/* Circles */}
      <div className="absolute top-[20%] right-[14%] w-3 h-3 rounded-full bg-gray-200" />
      <div className="absolute top-[40%] right-[8%] w-5 h-5 rounded-full bg-gray-200" />
      <div className="absolute top-[65%] right-[24%] w-4 h-4 rounded-full bg-gray-200" />
      <div className="absolute bottom-[15%] right-[14%] w-6 h-6 rounded-full bg-indigo-100" />
    </div>
  );
}