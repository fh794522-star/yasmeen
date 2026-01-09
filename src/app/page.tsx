// app/page.tsx (Next.js 13+)
"use client";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-pink-400 via-purple-500 to-green-400 flex flex-col items-center p-8">
      
      {/* Welcome Section */}
      <section className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
          Welcome to my project
        </h1>
        <h2 className="text-3xl font-semibold text-white drop-shadow-md">
          Alishba Fatima
        </h2>
        <p className="text-xl text-white mt-2 drop-shadow-md">
          AI Developer
        </p>
      </section>

      {/* About AI Section */}
      <section className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-white shadow-lg hover:scale-105 transition-transform">
          <h3 className="text-2xl font-semibold mb-2">Artificial Intelligence</h3>
          <p>
            AI is technology that enables machines to think, learn, and make decisions like humans.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-white shadow-lg hover:scale-105 transition-transform">
          <h3 className="text-2xl font-semibold mb-2">Machine Learning</h3>
          <p>
            Machine Learning allows systems to improve automatically through data analysis and experience.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-white shadow-lg hover:scale-105 transition-transform">
          <h3 className="text-2xl font-semibold mb-2">AI Applications</h3>
          <p>
            AI is used in healthcare, robotics, finance, self-driving cars, and many smart technologies.
          </p>
        </div>
      </section>
    </main>
  );
}