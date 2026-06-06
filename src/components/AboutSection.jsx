export default function AboutSection() {
  return (

    <section className="py-20">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de"
          alt="Restaurant"
          className="rounded-2xl shadow-lg"
        />

        <div>

          <h2 className="text-5xl font-bold mb-6">
            About Us
          </h2>

          <p className="text-lg text-gray-600">
            We bring unforgettable dining experiences with world-class chefs,
            premium ingredients, and exceptional service.
          </p>

        </div>

      </div>

    </section>
  );
}