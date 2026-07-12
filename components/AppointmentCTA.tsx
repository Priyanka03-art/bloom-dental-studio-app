export default function AppointmentCTA() {
  return (
    <section className="py-24 bg-[#2F4EA2]">
      <div className="max-w-6xl mx-auto text-center px-8">

        <h2 className="text-5xl font-bold text-white">
          Ready for a Healthier, More Confident Smile?
        </h2>

        <p className="text-blue-100 mt-6 text-xl max-w-3xl mx-auto leading-8">
          Whether you need braces, clear aligners, implants, or a routine dental
          check-up, our team is here to help you achieve your best smile.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mt-12">

          <a
            href="tel:7738572102"
            className="bg-white text-[#2F4EA2] px-8 py-4 rounded-full font-bold hover:scale-105 transition"
          >
            📞 Call Now
          </a>

          <a
            href="https://wa.me/917738572102"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition"
          >
            💬 WhatsApp
          </a>

          <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-[#2F4EA2] transition">
            📅 Book Appointment
          </button>

        </div>

      </div>
    </section>
  );
}