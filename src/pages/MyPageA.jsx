import { FaGithub, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import profile from "../assets/me1.jpg";

function MyPageA() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-center text-white font-['Monomaniac_One'] p-10">
      {/* ===== Top Navbar ===== */}
      <div className="flex justify-between items-center mb-16">

        {/* Left Menu */}
        <div className="flex gap-8 text-sm">
          <button
            onClick={() => navigate("/portfolio")}
            className="hover:text-emerald-400 transition"
          >
            Portfolio
          </button>

          <button
            onClick={() => navigate("/about")}
            className="hover:text-emerald-400 transition"
          >
            About Me
          </button>

          <button
            onClick={() => navigate("/contact")}
            className="hover:text-emerald-400 transition"
          >
            Get In Touch
          </button>
        </div>

        {/* Center Logo */}
        <div className="text-2xl text-emerald-400 italic">
          hello
        </div>

        {/* Right Social Icons */}
        <div className="flex gap-5">

  <a
    href="#"
    className="w-10 h-10 flex items-center justify-center
               bg-white text-black rounded-full
               hover:scale-110 transition duration-300"
  >
    <FaGithub size={16} />
  </a>

  <a
    href="#"
    className="w-10 h-10 flex items-center justify-center
               bg-white text-black rounded-full
               hover:scale-110 transition duration-300"
  >
    <FaInstagram size={16} />
  </a>

  <a
    href="#"
    className="w-10 h-10 flex items-center justify-center
               bg-white text-black rounded-full
               hover:scale-110 transition duration-300"
  >
    <FaTwitter size={16} />
  </a>

  <a
    href="#"
    className="w-10 h-10 flex items-center justify-center
               bg-white text-black rounded-full
               hover:scale-110 transition duration-300"
  >
    <FaLinkedinIn size={16} />
  </a>

        </div>

      </div>

      <button
        onClick={() => navigate("/")}
        className="text-emerald-400 hover:underline mb-10"
      >

      </button>

      <h1 className="text-5xl text-emerald-400 mb-4">
        Somrak Sudyodjing
      </h1>

      <p className="text-xl text-emerald-300">
        Freelance Web Developer
      </p>

      <p className="mt-2 text-gray-400">
        Based in THAILAND
      </p>

      <div className="flex justify-center mt-10">
        <img
          src={profile}
          alt="profile"
          onClick={() => navigate("/")}
          className="w-[280px] h-[280px] 
               rounded-full 
               object-cover 
               border-4 border-emerald-400 
               shadow-[0_0_50px_#10b981]
               cursor-pointer 
               hover:scale-105 
               transition duration-300"
        />
      </div>
    </div>
  );
}

export default MyPageA;