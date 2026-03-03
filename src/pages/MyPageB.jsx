import { FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { SiBehance } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import me2 from "../assets/me2.jpg";

function MyPageB() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-slate-900 text-white font-['IBM_Plex_Mono'] p-10">

      {/* ===== Navbar ===== */}
      <div className="relative flex items-center bg-[#111] px-10 py-4 rounded-xl mb-16">

        {/* Menu Center */}
        <div className="flex gap-12 text-sm text-lime-400 mx-auto">
          <button onClick={() => navigate("/")}>Home</button>
          <button>Case Studies</button>
          <button>Testimonials</button>
          <button>Recent work</button>
          <button>Get In Touch</button>
        </div>

        {/* Social Right */}
        <div className="flex gap-6 text-lime-400 text-lg absolute right-10">
          <FaLinkedinIn className="hover:scale-110 transition cursor-pointer" />
          <SiBehance className="hover:scale-110 transition cursor-pointer" />
          <FaTwitter className="hover:scale-110 transition cursor-pointer" />
        </div>
      </div>

      {/* ===== Hero Section ===== */}
      <div className="flex flex-col md:flex-row items-center gap-12">

        <div className="flex-1">
          <h1 className="text-4xl text-lime-400 mb-4">
            Sombat Jaideemak
          </h1>

          <p className="text-gray-400 mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt rem odit labore unde nemo omnis sequi hic sit laudantium repellendus recusandae vitae ea laborum, ipsa nisi eos autem.
          </p>

          <button className="bg-lime-500 hover:bg-lime-400 px-6 py-3 rounded-lg shadow-[0_0_25px_#84cc16]">
            Let’s get started →
          </button>
        </div>

        <img
          src={me2}
          alt="profile"
          onClick={() => navigate("/")}
          className="w-[350px] h-[350px]
    rounded-full
    object-cover
    border-4 border-lime-400
    shadow-[0_0_40px_#84cc16]
    cursor-pointer
    hover:scale-105
    transition duration-300"
        />

      </div>

      {/* ===== Worked With Section ===== */}
      <div className="mt-24 text-center">

        <p className="text-gray-500 text-sm mb-10">
          Worked with
        </p>

        <div className="flex flex-wrap justify-center gap-6">

          {["ClickUp", "Dropbox", "PAYCHEX", "elastic", "stripe"].map((item) => (
            <div
              key={item}
              className="px-8 py-3 rounded-full border border-lime-400 text-lime-400 shadow-[0_0_20px_#84cc16] hover:bg-lime-400 hover:text-black transition duration-300"
            >
              {item}
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default MyPageB;