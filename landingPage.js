import { useEffect, useState } from "react";
import { IoLocationSharp } from "react-icons/io5";
import { AiTwotoneMail } from "react-icons/ai";
import { PiPhoneCallFill } from "react-icons/pi";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaYoutube } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { TbBrandWhatsapp, TbPhoneCall } from "react-icons/tb";
import { MdOutlineMailOutline } from "react-icons/md";
import { BsInstagram } from "react-icons/bs";

export default function LandingPage() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = 150;
    const duration = 1200;
    const incrementTime = 16;
    const step = Math.ceil((end / duration) * incrementTime);

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <main
      className="relative h-screen text-white bg-cover bg-center"
      style={{
        backgroundImage: `url('https://www.soundmagixstudio.com/wp-content/uploads/2021/05/7-Stages-of-Film-Making-SPCinecorp-Film-Production-Company.jpg')`,
      }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]"></div>

      <div className="relative z-10 h-full overflow-y-auto">

        {/* FLOATING WHATSAPP */}
        <a
          href="https://wa.me/919167965601"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed z-50 bottom-8 right-6 group w-14 h-14 flex items-center justify-center rounded-full bg-white border border-green-500 shadow-[0_8px_30px_rgba(34,197,94,0.35)] transition hover:scale-110 hover:bg-green-500"
        >
          <span className="absolute inset-0 rounded-full bg-green-500/30 animate-ping group-hover:hidden" />
          <IoLogoWhatsapp className="relative z-10 text-3xl text-green-500 group-hover:text-white transition" />
        </a>

        {/* NAVBAR */}
        <header className="sticky top-0 z-100 flex items-center justify-between px-8 py-6 bg-black/70 backdrop-blur-md text-sm uppercase tracking-widest">
          <span className="text-white/70 hidden md:block">Work Portfolio</span>
          <div className="font-semibold md:text-2xl text-sm">Saif Nagori</div>

          <div className="flex items-center gap-5">
  <a
    href="https://www.instagram.com/saif__y07/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <GrInstagram className="text-lg hover:text-white transition cursor-pointer" />
  </a>

  <a href="tel:+919167965601">
    <TbPhoneCall className="text-xl hover:text-white transition cursor-pointer" />
  </a>

  <a href="https://wa.me/919167965601" target="_blank" rel="noopener noreferrer">
    <TbBrandWhatsapp className="text-xl hover:text-white transition cursor-pointer" />
  </a>

  <a href="mailto:nagorisaif1907@gmail.com">
    <MdOutlineMailOutline className="text-xl hover:text-white transition cursor-pointer" />
  </a>
</div>

        </header>

        {/* HERO */}
        <section className="text-center px-6 py-24">
          <h1 className="text-[4vw] leading-none font-light tracking-widest drop-shadow-[0_0_25px_rgba(255,255,255,0.15)]">
            Line Producer / UPM / Production Controller
          </h1>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest text-white/80">
            <span>Freelance · Advertising & Films</span>

            <span className="flex items-center gap-1.5">
              <IoLocationSharp className="text-sm opacity-80" />
              Mumbai, India
            </span>

            <a href="mailto:nagorisaif1907@gmail.com" className="flex items-center gap-1 underline hover:opacity-80">
              <AiTwotoneMail />
              Email Me
            </a>

            <a href="tel:+919167965601" className="flex items-center gap-2">
              <PiPhoneCallFill />
              +91-9167965601
            </a>
          </div>

          {/* COUNTER */}
          <div className="max-w-4xl mx-auto text-center mt-20">
            <h2 className="text-[7vw] md:text-[4vw] font-light tracking-widest">
              {count}+
            </h2>

            <p className="mt-6 text-sm uppercase tracking-widest opacity-80">
              Advertisements Delivered
            </p>

            <p className="mt-2 max-w-2xl mx-auto text-sm text-white/80 hidden md:block">
              Delivered across multiple formats, timelines, and production scales —
              collaborating with agencies, directors, and brands to ensure smooth execution.
            </p>
          </div>
        </section>

        <WorkSection />
      </div>
    </main>
  );
}

/* ================= WORK SECTION ================= */

function WorkSection() {

 const WORK_DATA = [
  // ================= UPM / CONTROLLER =================
  { id: 1, videoId: "RkQxLvEuNAk", youtubeLink: "https://youtu.be/RkQxLvEuNAk?feature=shared", role: "UPM / Controller", productionHouse: "Whiskas" },
  { id: 2, videoId: "ZBS3VTpwukw", youtubeLink: "https://youtu.be/ZBS3VTpwukw?feature=shared", role: "UPM / Controller", productionHouse: "Whiskas" },
  { id: 3, videoId: "6L8q50dzFAo", youtubeLink: "https://youtu.be/6L8q50dzFAo?feature=shared", role: "UPM / Controller", productionHouse: "Whiskas" },
  { id: 4, videoId: "mOZVZHdG8xI", youtubeLink: "https://youtu.be/mOZVZHdG8xI?feature=shared", role: "UPM / Controller", productionHouse: "Thums Up x Force X Zepto" },
  { id: 5, videoId: "N9rg7rmStbU", youtubeLink: "https://youtu.be/N9rg7rmStbU?si=VmfrwZonWGhVX1Xr", role: "UPM / Controller", productionHouse: "RUGR Bank" },
  { id: 6, videoId: "CwmvwV9IyAQ", youtubeLink: "https://youtu.be/CwmvwV9IyAQ?si=j944xVuc_hW_0iDw", role: "UPM / Controller", productionHouse: "Flipkart Super Cooling Days" },
  { id: 7, videoId: "q1dxkkV8pVI", youtubeLink: "https://youtu.be/q1dxkkV8pVI?si=_cUR58L4LJAvXkBK", role: "UPM / Controller", productionHouse: "Flipkart Super Cooling Days" },
  { id: 8, videoId: "fr7ReB1NKCw", youtubeLink: "https://youtube.com/shorts/fr7ReB1NKCw?si=sWKWzqIFfBLDncpy", role: "UPM / Controller", productionHouse: "Bajaj Finserve (Rakul Preet & Suresh Raina)" },
  { id: 9, videoId: "FkesRgBpsyc", youtubeLink: "https://youtu.be/FkesRgBpsyc?feature=shared", role: "UPM / Controller", productionHouse: "Bajaj Finserve Gold Loan (Sreeleela)" },
  { id: 10, videoId: "DP6PEGiio69", youtubeLink: "https://www.instagram.com/reel/DP6PEGiio69/?igsh=NDl1NnVyNW95MTZq", role: "UPM / Controller", productionHouse: "Bajaj Finserve (Sunny Singh & Adha Sharma)" },
  { id: 11, videoId: "DQHm2bUAXbQ", youtubeLink: "https://www.instagram.com/reel/DQHm2bUAXbQ/?igsh=MXdwaDE3OGZqMTBwcA==", role: "UPM / Controller", productionHouse: "Bajaj Finserve (Sunny Singh & Adha Sharma)" },
  { id: 12, videoId: "zOvRhNhK8ZY", youtubeLink: "https://youtu.be/zOvRhNhK8ZY?si=COVcz_Pa11suk3kN", role: "UPM / Controller", productionHouse: "Bourbon Nic" },
  { id: 13, videoId: "Run2kZt8Wkc", youtubeLink: "https://youtu.be/Run2kZt8Wkc?si=8mPPEwGP7SQxWiJP", role: "UPM / Controller", productionHouse: "Saffola Muesli" },
  { id: 14, videoId: "ci5G8FPBVko", youtubeLink: "https://youtu.be/ci5G8FPBVko?si=gFZVWHA9nyu4Se1t", role: "UPM / Controller", productionHouse: "Myntra Now" },
  { id: 15, videoId: "82VGxrt49lI", youtubeLink: "https://youtu.be/82VGxrt49lI?si=MYSWrUEvc3dAg6SY", role: "UPM / Controller", productionHouse: "Myntra Rakhi" },
  { id: 16, videoId: "HImyHqygx18", youtubeLink: "https://youtu.be/HImyHqygx18?si=5Jnc1-DekbzUkehP", role: "UPM / Controller", productionHouse: "Flipkart x Marriott Bonvoy" },
  { id: 17, videoId: "iI2EnaCrjBY", youtubeLink: "https://youtu.be/iI2EnaCrjBY?si=3NBKsx0iKb9A3yhL", role: "UPM / Controller", productionHouse: "Flipkart x Marriott Bonvoy" },
  { id: 18, videoId: "7qMog1H_Xd4", youtubeLink: "https://youtu.be/7qMog1H_Xd4?si=B8yLYFcVwtpj5O9W", role: "UPM / Controller", productionHouse: "Lakshita Fashion" },
  { id: 19, videoId: "yrM9jKNY03k", youtubeLink: "https://youtube.com/shorts/yrM9jKNY03k?si=TTWI4SWD3ZsDfzYV", role: "UPM / Controller", productionHouse: "Lakshita Fashion" },
  { id: 20, videoId: "GAgF5pacdYE", youtubeLink: "https://youtube.com/shorts/GAgF5pacdYE?si=nKyqauZfazkszx8s", role: "UPM / Controller", productionHouse: "Lakshita Fashion" },
  { id: 21, videoId: "aogrT2V22Rk", youtubeLink: "https://youtu.be/aogrT2V22Rk?feature=shared", role: "UPM / Controller", productionHouse: "Merino Laminates" },
  { id: 22, videoId: "xGVK-8s18Z8", youtubeLink: "https://youtu.be/xGVK-8s18Z8?si=Z9YPrHWV-8H7SJO8", role: "UPM / Controller", productionHouse: "The Sleep Company" },
  { id: 23, videoId: "qnntrLFzKyY", youtubeLink: "https://youtu.be/qnntrLFzKyY?si=uDBw-WmdnU85Jbt2", role: "UPM / Controller", productionHouse: "The Sleep Company" },
  { id: 24, videoId: "eGaXPXftHlg", youtubeLink: "https://youtu.be/eGaXPXftHlg?si=I5cA_ybJEpjo1LIk", role: "UPM / Controller", productionHouse: "The Sleep Company" },
  { id: 25, videoId: "XB3dCeU5l1M", youtubeLink: "https://youtu.be/XB3dCeU5l1M?si=DtLhGBnbXAPlrsYr", role: "UPM / Controller", productionHouse: "Zrika Fintech" },
  { id: 26, videoId: "IU5cfVspe50", youtubeLink: "https://youtu.be/IU5cfVspe50?si=dKw_JUaMTC2vtMhq", role: "UPM / Controller", productionHouse: "Indriya Jewels" },
  { id: 27, videoId: "QSJaauw5TmM", youtubeLink: "https://youtu.be/QSJaauw5TmM?si=S5R3p7sgx-D1eZLN", role: "UPM / Controller", productionHouse: "Indriya Jewels" },
  { id: 28, videoId: "w29CmQBOdMk", youtubeLink: "https://youtu.be/w29CmQBOdMk?si=0NMsDxnn3igsVror", role: "UPM / Controller", productionHouse: "Indriya Jewels" },
  { id: 29, videoId: "sEXuyPr1vFw", youtubeLink: "https://youtu.be/sEXuyPr1vFw?si=DGBsah4_2jZHYzMn", role: "UPM / Controller", productionHouse: "Indriya Jewels" },
  { id: 30, videoId: "dC5ubLTqAhI", youtubeLink: "https://youtu.be/dC5ubLTqAhI?si=fJcig-UVqatGrfrM", role: "UPM / Controller", productionHouse: "Indriya Jewels" },
  { id: 31, videoId: "YBOzCl0b4LI", youtubeLink: "https://youtu.be/YBOzCl0b4LI?si=2D4g5V0sNUxPb3xk", role: "UPM / Controller", productionHouse: "Zootopia 2 Promotional (Sharaddha Kapoor)" },
  { id: 32, videoId: "88ScHanlC1M", youtubeLink: "https://youtube.com/shorts/88ScHanlC1M?si=91D9Ylz_10i8xZXl", role: "UPM / Controller", productionHouse: "Google AI" },
  { id: 33, videoId: "aE1-Z4XVRm8", youtubeLink: "https://youtube.com/shorts/aE1-Z4XVRm8?si=xrVk7kPKEHqKF8ln", role: "UPM / Controller", productionHouse: "Google AI" },
  { id: 34, videoId: "fulnN8EOgBE", youtubeLink: "https://youtube.com/shorts/fulnN8EOgBE?si=F4uErJwrC7dCoZg7", role: "UPM / Controller", productionHouse: "Google AI" },
  { id: 35, videoId: "DTFdbgliFVv", youtubeLink: "https://www.instagram.com/reel/DTFdbgliFVv/?igsh=MTh0M3RrMG94d2Riaw==", role: "UPM / Controller", productionHouse: "Navyasa" },
  { id: 36, videoId: "DTC0WhmCB7b", youtubeLink: "https://www.instagram.com/reel/DTC0WhmCB7b/?igsh=Y3Z6cGZvN2Q4eDht", role: "UPM / Controller", productionHouse: "Navyasa" },
  { id: 37, videoId: "DTnIdSeCDRJ", youtubeLink: "https://www.instagram.com/reel/DTnIdSeCDRJ/?igsh=cjhzbjZ4bjIybnp1", role: "UPM / Controller", productionHouse: "Navyasa" },

  // ================= LINE PRODUCER =================
  { id: 38, videoId: "DOf7e6DDTY1", youtubeLink: "https://www.instagram.com/reel/DOf7e6DDTY1/?igsh=eTdoemZvdXZvM2c3", role: "Line Producer", productionHouse: "Irasva Fine Jewellery" },
  { id: 39, videoId: "DPYyrsIDAP1", youtubeLink: "https://www.instagram.com/reel/DPYyrsIDAP1/?igsh=Y2d1M2JuMWp4a2M5", role: "Line Producer", productionHouse: "Irasva Fine Jewellery" },
  { id: 40, videoId: "DQWYI69kYx6", youtubeLink: "https://www.instagram.com/reel/DQWYI69kYx6/?igsh=Z2VxZHg5YXBlYWYz", role: "Line Producer", productionHouse: "Irasva Fine Jewellery" },

  // ================= PRODUCTION MANAGER =================
  { id: 41, videoId: "tjo0BVbDs70", youtubeLink: "https://youtu.be/tjo0BVbDs70?feature=shared", role: "Production Manager", productionHouse: "Unknown" },
  { id: 42, videoId: "iqVxepWT4VU", youtubeLink: "https://youtu.be/iqVxepWT4VU?si=Aq6X473UawJcZeFl", role: "Production Manager", productionHouse: "Infinix Mobile" },
  { id: 43, videoId: "wxsnx0Kjh7w", youtubeLink: "https://youtu.be/wxsnx0Kjh7w?si=rHT1L9uN0omjVUem", role: "Production Manager", productionHouse: "SBI Bank" },
  { id: 44, videoId: "CHADHQsftng", youtubeLink: "https://youtu.be/CHADHQsftng?si=59mL4s_vrcSny9P1", role: "Production Manager", productionHouse: "Mahindra XUV 700" },
  { id: 45, videoId: "1oURUKsowcM", youtubeLink: "https://youtu.be/1oURUKsowcM?si=7wzcrAc1pPmYRyGw", role: "Production Manager", productionHouse: "Canon India" },
  { id: 46, videoId: "NotuNPAEs-4", youtubeLink: "https://youtu.be/NotuNPAEs-4?feature=shared", role: "Production Manager", productionHouse: "Canon India" },
  { id: 47, videoId: "aVucSOTggw0", youtubeLink: "https://youtu.be/aVucSOTggw0?si=BeXD2rvzsHXR8Fm2", role: "Production Manager", productionHouse: "Canon India" },
  { id: 48, videoId: "yhWBrCQA-yg", youtubeLink: "https://youtu.be/yhWBrCQA-yg?si=I7RxLYjDPiVvhVoe", role: "Production Manager", productionHouse: "Canon India" },
  { id: 49, videoId: "en2CY0apMiM", youtubeLink: "https://youtu.be/en2CY0apMiM?si=P04jdKLNhNh-qrFf", role: "Production Manager", productionHouse: "Dabur Cooling Talc" },
  { id: 50, videoId: "dF1q3u7tOQU", youtubeLink: "https://youtu.be/dF1q3u7tOQU?si=xULiB0KDEK4Uw1WG", role: "Production Manager", productionHouse: "Jack Daniels Merchandise" },
  { id: 51, videoId: "IXwyhE3mcw4", youtubeLink: "https://youtu.be/IXwyhE3mcw4?si=w_NNTfSmrntGTG5h", role: "Production Manager", productionHouse: "Jack Daniels Merchandise" },
  { id: 52, videoId: "krNWJFM_IzE", youtubeLink: "https://youtu.be/krNWJFM_IzE?si=wTaj6HcjNX9TuVt5", role: "Production Manager", productionHouse: "Jack Daniels Merchandise" },
  { id: 53, videoId: "55s7CbpHLwM", youtubeLink: "https://youtu.be/55s7CbpHLwM?si=_zuZNqEAPVbzqq_w", role: "Production Manager", productionHouse: "Epson Printers" },
  { id: 54, videoId: "p3GxdyheLnQ", youtubeLink: "https://youtu.be/p3GxdyheLnQ?si=LYl5w5vasay6B74l", role: "Production Manager", productionHouse: "Epson Printers" },
  { id: 55, videoId: "6fC2FOAFHfU", youtubeLink: "https://youtu.be/6fC2FOAFHfU?si=6q5T3qz39KLKzCfG", role: "Production Manager", productionHouse: "Epson Projectors" },
  { id: 56, videoId: "iZ30K_4o6X4", youtubeLink: "https://youtu.be/iZ30K_4o6X4?si=-nWIBJxl1zaDBazR", role: "Production Manager", productionHouse: "Bata" },
  { id: 57, videoId: "ZZ84z86Emf0", youtubeLink: "https://youtu.be/ZZ84z86Emf0?si=4KME-8ifEF_URYag", role: "Production Manager", productionHouse: "Bata" },
  { id: 58, videoId: "7ibuDiYDeYE", youtubeLink: "https://youtu.be/7ibuDiYDeYE?si=gOV_0-ZVXDL-gvuL", role: "Production Manager", productionHouse: "Zebronics" },
  { id: 59, videoId: "fAFw4qmJBno", youtubeLink: "https://youtu.be/fAFw4qmJBno?si=LNfXqGuRB6fMBm40", role: "Production Manager", productionHouse: "BGMI" }
];

// Helper to get thumbnail
const getThumbnail = (work) => {
  // YouTube thumbnail
  if (work.videoId && !work.youtubeLink.includes("instagram.com")) {
    return `https://img.youtube.com/vi/${work.videoId}/hqdefault.jpg`;
  }

  // Instagram fallback thumbnail
  if (work.youtubeLink.includes("instagram.com")) {
    return "https://www.100partnerprogramme.de/uploads/instagram-reels.jpg"; // add your custom image
  }

  // Default fallback
  return "https://www.100partnerprogramme.de/uploads/instagram-reels.jpg";
};


const isInstagram = (work) =>
  work.youtubeLink.includes("instagram.com");

const isYouTube = (work) =>
  work.youtubeLink.includes("youtube.com") || work.youtubeLink.includes("youtu.be");


const getVideoIcon = (work) => {
  if (work.youtubeLink.includes("youtube.com") || work.youtubeLink.includes("youtu.be")) {
    return <FaYoutube className="text-white text-3xl" />;
  } else if (work.youtubeLink.includes("instagram.com")) {
    return <BsInstagram className="text-white text-3xl" />;
  }
  return <FaYoutube className="text-white text-3xl" />;
};


const FILTERS = ["All", "Line Producer", "UPM / Controller", "Production Manager"]
  const [activeFilter, setActiveFilter] = useState("All");

   const filteredWork =
    activeFilter === "All"
      ? WORK_DATA
      : WORK_DATA.filter((work) => work.role === activeFilter);

  return (
    <>
      {/* FILTER */}
      <section className="px-8 py-10 border-t border-white/15">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-[11px] uppercase tracking-widest text-white/60">
            Filter by Saif’s role in these advertisements
          </span>

          <div className="flex flex-wrap gap-3">
            {FILTERS.map((item) => {
              const isActive = activeFilter === item;
              return (
                <button
                  key={item}
                  onClick={() => setActiveFilter(item)}
                  className={`px-4 py-1.5 rounded-full text-[11px] uppercase tracking-widest border transition ${
                    isActive
                      ? "bg-white text-black border-white"
                      : "bg-white/5 text-white/70 border-white/20 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* DESKTOP CARDS */}
      <section className="px-8 pb-32 md:block hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredWork.map((work) => (
            <a
              key={work.id}
              href={work.youtubeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="relative rounded-xl overflow-hidden bg-black/80 border border-white/10 backdrop-blur-md transition hover:-translate-y-2 hover:border-white/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)]">

                {/* THUMBNAIL */}
                <div className="relative aspect-video overflow-hidden">
                  <img
  src={getThumbnail(work)}
  alt={work.adName || work.productionHouse}
  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
/>


                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition" />

                  {/* PLAY BUTTON */}
                 {/* PLAY BUTTON */}
<div className="absolute inset-0 flex items-center justify-center">
  <div className="opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition">
    <div
      className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg
        ${isInstagram(work)
          ? "bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500"
          : "bg-red-600"
        }
      `}
    >
      {getVideoIcon(work)}
    </div>
  </div>
</div>


                </div>

                {/* META */}
                <div className="p-5">
                  <p className="text-sm font-bold text-white group-hover:text-yellow-400 transition">
                    {work.productionHouse || work.videoId}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-white/60">
                    {work.role}
                  </p>
                </div>

              </div>
            </a>
          ))}
        </div>
      </section>

      {/* MOBILE CARDS */}
      <section className="px-5 pb-28 block md:hidden">
        <div className="grid grid-cols-1 gap-6">
          {filteredWork.map((work) => (
            <a
              key={work.id}
              href={work.youtubeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="
                flex gap-4
                rounded-2xl
                border border-white/30
                bg-white/10
                backdrop-blur-lg
                p-3
                transition-all duration-300
                hover:border-white/50
                hover:shadow-2xl
                hover:-translate-y-1
              ">
                {/* Thumbnail */}
                <div className="relative w-40 aspect-video shrink-0 rounded-lg overflow-hidden">
                  <img
  src={getThumbnail(work)}
  alt={work.adName || work.productionHouse}
  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
/>


                  {/* YouTube overlay */}
                  <div className="
  absolute inset-0
  flex items-center justify-center
  bg-black/30
  opacity-0 group-hover:opacity-100
  transition-opacity duration-300
">
  <div
    className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition
      ${work.youtubeLink.includes("instagram.com")
        ? "bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 shadow-pink-500/40"
        : "bg-red-600 shadow-red-500/40"
      }
    `}
  >
    {getVideoIcon(work)}
  </div>
</div>
s
                </div>

                {/* Meta */}
                <div className="flex flex-col justify-between py-1">
                  <div>
                    <p className="text-sm font-bold text-white group-hover:text-yellow-400">
                      {work.productionHouse|| work.videoId}
                    </p>
                    <p className="mt-1 text-[12px] uppercase tracking-widest text-white/60">
                      {work.role}
                    </p>
                  </div>
                  <span className="text-[11px] uppercase tracking-widest text-white/60 mt-2">
                    Watch on YouTube →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
