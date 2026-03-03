import { useNavigate } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="h-screen bg-[#050816] relative font-[Kanit] overflow-hidden">

      {/* Glow Background */}
      <div className="absolute w-[700px] h-[700px] 
                      bg-emerald-500/10 blur-[140px] 
                      rounded-full 
                      top-1/2 left-1/2 
                      -translate-x-1/2 -translate-y-1/2">
      </div>

      {/* Center Anchor */}
      <div className="absolute top-1/2 left-1/2 
                      -translate-x-1/2 -translate-y-1/2">

        {/* Somrak */}
        <button
          onClick={() => navigate("/mypagea")}
          className="group absolute 
                     -translate-x-[150px] -translate-y-[60px]
                     px-16 py-6 text-2xl font-semibold text-white
                     bg-emerald-400 rounded-md
                     shadow-[0_0_45px_rgba(16,185,129,0.8)]
                     hover:scale-110 transition duration-300
                     flex items-center gap-6"
        >
          Somrak
          <FaChevronRight className="group-hover:translate-x-3 transition" />
        </button>

        {/* Sombat */}
        <button
          onClick={() => navigate("/mypageb")}
          className="group absolute 
                     translate-x-[150px] translate-y-[60px]
                     px-16 py-6 text-2xl font-semibold text-white
                     bg-lime-600 rounded-md
                     shadow-[0_0_45px_rgba(132,204,22,0.8)]
                     hover:scale-110 transition duration-300
                     flex items-center gap-6"
        >
          Sombat
          <FaChevronRight className="group-hover:translate-x-3 transition" />
        </button>

      </div>
    </div>
  );
}

export default Home;