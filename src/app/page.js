export default function HomePage() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="text-center max-w-4xl">

        <h1 className="text-6xl md:text-8xl font-extrabold text-black leading-tight">
          Building Modern <br />
          Web Experiences
        </h1>

        <p className="mt-6 text-gray-600 text-lg md:text-xl">
          Developer focused on performance, clean UI, and scalable systems.
          <br />
          Turning ideas into polished digital products.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <a href="/list">
            <button className="px-8 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition">
              Users
            </button>
          </a>

          <a href="/about">
            <button className="px-8 py-3 border-2 border-black text-black rounded-xl hover:bg-black hover:text-white transition">
              About
            </button>
          </a>

        </div>
      </div>
    </main>
  );
}