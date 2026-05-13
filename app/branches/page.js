import BranchCard from "../components/BranchCard";
import branches from "../components/branches";

export const metadata = {
  title: "Branches | Anna Pharmacy",
  description: "Find your nearest Anna Pharmacy branch.",
};

export default function BranchesPage() {
  return (
    <>
      {/* Global animation styles */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateX(-30px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .hero-title {
          opacity: 0;
          animation: heroFadeIn 0.7s ease forwards 0.15s;
        }
        .section-heading {
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards 0.3s;
        }
        .card-animate {
          opacity: 0;
          transform: translateY(40px);
        }
        .card-in-view {
          animation: fadeInUp 0.55s ease forwards;
        }
        .btn-visit {
          transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1);
        }
        .btn-visit:hover {
          transform: translateY(0px);
        }
        .btn-visit:active {
          transform: translateY(0) scale(0.97);
        }
        .btn-visit::before {
          content: "";
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 1px;
          background: white;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1) 0s;
          border-radius: 4px 4px 0 0;
        }
        .btn-visit::after {
          content: "";
          position: absolute;
          bottom: 0; right: 0;
          width: 100%; height: 1px;
          background: white;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1) 0s;
          border-radius: 0 0 4px 4px;
        }
        .btn-visit:hover::before,
        .btn-visit:hover::after {
          transform: scaleX(1);
        }
        .btn-visit .b-left {
          position: absolute;
          left: 0; top: 0;
          width: 1px; height: 100%;
          background: white;
          transform: scaleY(0);
          transform-origin: top;
          transition: transform 0.3s cubic-bezier(0.22,1,0.36,1) 0.18s;
          border-radius: 4px 0 0 4px;
        }
        .btn-visit .b-right {
          position: absolute;
          right: 0; bottom: 0;
          width: 1px; height: 100%;
          background: white;
          transform: scaleY(0);
          transform-origin: bottom;
          transition: transform 0.3s cubic-bezier(0.22,1,0.36,1) 0.18s;
          border-radius: 0 4px 4px 0;
        }
        .btn-visit:hover .b-left,
        .btn-visit:hover .b-right {
          transform: scaleY(1);
        }
        .btn-visit .btn-text {
          position: relative;
          z-index: 1;
        }
      `}</style>

      <main
        style={{
          backgroundColor: "#fff",
          fontFamily: "sans-serif",
          minHeight: "100vh",
        }}
      >
        {/* Hero */}
        <section className="bg-[#3a3a3a] h-[200px] md:h-[470px] overflow-hidden relative">
          <p className="h-[200px] md:h-full">
            <img
              src="/images/about-main-banner.jpg"
              alt="Branches"
              className="w-full h-full object-cover opacity-20"
            />
          </p>
          <div className="h-[60px] md:h-[470px] flex items-center flex-row w-full px-6 md:px-12 absolute top-[120px] md:top-0 md:bg-black/70">
            <h1 className="text-4xl md:text-[65px] text-white font-light hero-title">
              Branches
            </h1>
          </div>
        </section>

        {/* Cards */}
        <section className="py-[65px] px-4 md:px-0">
          <div className="sm:mx-6 md:w-[1260px] md:mx-auto">
            <h2 className="text-3xl md:text-5xl font-light text-black mb-14 leading-snug text-center section-heading">
              A <span className="font-bold">Growing</span> Network
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-x-8 md:gap-y-16">
              {branches.map((branch, i) => (
                <BranchCard key={branch.id} branch={branch} index={i} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
