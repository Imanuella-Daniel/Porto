import { Link } from "react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Mail, X } from "lucide-react";
import Reveal from "../components/Reveal";
import AtmosphericBg from "../components/AtmosphericBg";
import SkillsSection from "../components/SkillsSection";
import Magnetic from "../components/Magnetic";
import profilePhoto from "../assets/DSC07436.JPG";
import fullBodyPhoto from "../assets/Foto Seluruh Badan Depan_Imanuella Daniel.jpg";
import cvPdf from "../assets/CV_Imanuella_Daniel.pdf";

const photos = [
  { src: fullBodyPhoto, objectClass: "object-cover object-top scale-[1.12] origin-top", backgroundClass: "bg-[#0d111e]" },
  { src: profilePhoto, objectClass: "object-cover object-[center_20%]", backgroundClass: "bg-transparent" },
];

export default function Home() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const currentPhoto = photos[activePhotoIndex];

  useEffect(() => {
    if (!isPhotoOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsPhotoOpen(false);
      if (event.key === "ArrowLeft") setActivePhotoIndex((index) => (index + photos.length - 1) % photos.length);
      if (event.key === "ArrowRight") setActivePhotoIndex((index) => (index + 1) % photos.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPhotoOpen]);

  const previousPhoto = () => setActivePhotoIndex((index) => (index + photos.length - 1) % photos.length);
  const nextPhoto = () => setActivePhotoIndex((index) => (index + 1) % photos.length);

  return (
    <main className="relative isolate min-h-screen w-full overflow-hidden bg-[#05070D] text-white">
      <AtmosphericBg />

      <section id="profile" className="scroll-mt-28 relative mx-auto max-w-7xl border-t border-white/10 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal delay={0.08}>
            <div className="mx-auto max-w-sm">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/[0.02] p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${currentPhoto.backgroundClass}`}>
                  <button type="button" onClick={() => setIsPhotoOpen(true)} className="group h-full w-full cursor-zoom-in" aria-label="Perbesar foto profil">
                    <img src={currentPhoto.src} alt="Imanuella Daniel" className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${currentPhoto.objectClass}`} />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070D]/40 via-transparent to-black/10" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-blue-400">Profil &amp; Ringkasan</p>
              <h2 className="m-0 text-3xl font-medium tracking-[-0.04em] text-white sm:text-5xl">Halo, saya Imanuella Daniel<span className="text-blue-500">.</span></h2>
              <div className="mt-7 space-y-4 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                <p>Saya merupakan lulusan S1 Informatika dari Universitas Atma Jaya Yogyakarta dengan fokus pada <strong className="font-semibold text-white">pengembangan sistem perangkat lunak</strong>, <strong className="font-semibold text-white">basis data relasional</strong>, dan <strong className="font-semibold text-white">integrasi sistem <span className="italic">enterprise</span></strong> untuk otomasi proses bisnis.</p>
                <p>Selama bekerja sebagai <strong className="font-semibold text-white">IT System Support Plantation di Great Giant Foods</strong>, saya merancang serta mengimplementasikan modul operasional perkebunan yang <strong className="font-semibold text-white">terintegrasi SAP</strong> dan membangun aplikasi monitoring rapat internal bernama <strong className="font-semibold text-white">MeeTrack</strong>. Dalam pengembangannya, saya menguasai <strong className="font-semibold text-white">React, TypeScript, dan Tailwind CSS</strong> untuk <span className="italic">front-end</span>; <strong className="font-semibold text-white">PHP (Laravel) dan Java</strong> untuk <span className="italic">back-end</span> serta RESTful API; <strong className="font-semibold text-white">Flutter</strong> untuk <span className="italic">mobile</span>; serta <strong className="font-semibold text-white">MySQL, PostgreSQL, dan SQL Server</strong>.</p>
                <p>Selain kemampuan teknis, peran saya sebagai <strong className="font-semibold text-white">Asisten Dosen OOP Java</strong> dan <strong className="font-semibold text-white">Student Staff Perpustakaan</strong> turut membentuk kemampuan komunikasi, ketelitian, serta kedisiplinan kerja dalam tim.</p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Magnetic className="inline-flex"><a href={cvPdf} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center justify-center gap-2 rounded-lg border border-blue-400/20 bg-blue-500/[0.10] px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-slate-200 transition-all hover:border-blue-400/40 hover:bg-blue-500/[0.16] hover:text-white"><Download className="h-4 w-4 text-blue-300" />Unduh CV</a></Magnetic>
                <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-slate-300 transition-all hover:border-white/25 hover:bg-white/[0.07] hover:text-white"><Mail className="h-4 w-4" />Hubungi Saya</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="relative mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12"><SkillsSection /></div>

      {isPhotoOpen && <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md" onClick={() => setIsPhotoOpen(false)}>
        <button type="button" onClick={() => setIsPhotoOpen(false)} className="absolute right-5 top-5 rounded-full border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-white/20" aria-label="Tutup foto"><X className="h-5 w-5" /></button>
        <button type="button" onClick={(event) => { event.stopPropagation(); previousPhoto(); }} className="absolute left-4 rounded-full border border-white/20 bg-black/60 p-2 text-white transition-colors hover:bg-white/20 sm:left-8" aria-label="Foto sebelumnya"><ChevronLeft className="h-6 w-6" /></button>
        <img src={currentPhoto.src} alt="Imanuella Daniel" onClick={(event) => event.stopPropagation()} className="max-h-[88vh] max-w-full rounded-2xl border border-white/15 bg-white/5 object-contain p-2 shadow-[0_20px_80px_rgba(0,0,0,0.7)]" />
        <button type="button" onClick={(event) => { event.stopPropagation(); nextPhoto(); }} className="absolute right-4 rounded-full border border-white/20 bg-black/60 p-2 text-white transition-colors hover:bg-white/20 sm:right-8" aria-label="Foto selanjutnya"><ChevronRight className="h-6 w-6" /></button>
      </div>}
    </main>
  );
}
