import Image from "next/image";
export default function Navbar() {
  return (
<nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
         <Image
  src="/images/logo.png"
  alt="Bloom Dental Studio"
  width={70}
  height={70}
  className="h-16 w-auto"
/>

          <div>
            <h1 className="text-2xl font-bold text-[#2F4EA2]">
              Bloom Dental Studio
            </h1>
            <p className="text-sm text-gray-500">
              Luxury Dental Care
            </p>
          </div>
        </div>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#" className="hover:text-[#D4AF37] transition">Home</a>
          <a href="#" className="hover:text-[#D4AF37] transition">About</a>
          <a href="#" className="hover:text-[#D4AF37] transition">Treatments</a>
          <a href="#" className="hover:text-[#D4AF37] transition">Gallery</a>
          <a href="#" className="hover:text-[#D4AF37] transition">Contact</a>
        </div>

        {/* Button */}
        <button className="bg-[#2F4EA2] hover:bg-[#1E3575] text-white px-6 py-3 rounded-full font-semibold transition">
          Book Appointment
        </button>

      </div>
    </nav>
  );
}