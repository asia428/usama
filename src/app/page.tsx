import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="w-full bg-blue-600 text-white">
        <div className="max-w-5xl mx-auto flex items-center gap-4 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 relative rounded-full overflow-hidden bg-white/10">
              <Image
                src="/asi.jpg"
                alt="profile"
                fill
                sizes="50px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <h1 className="text-xl font-semibold">Aap ka Naam</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-start justify-center py-12">
        <div className="max-w-5xl w-full bg-white shadow-md rounded-2xl overflow-hidden flex">
          {/* Left Image */}
          <div className="w-1/3 min-h-[320px] relative">
            <Image
              src="/trvl 1.jfif"
              alt="Left picture"
              fill
              sizes="(max-width: 1024px) 33vw, 320px"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Right Text */}
          <div className="w-2/3 p-8">
            <h2 className="text-3xl font-bold mb-2">Aap ka Naam</h2>
            <p className="text-gray-600 mb-6">
             My name is Asia Parus.I am AI student.
            </p>

            <div className="space-y-3">
              <p className="text-sm text-gray-500">📧 email@example.com</p>
              <p className="text-sm text-gray-500">📍 City, Country</p>
            </div>

            <div className="mt-6">
              <a
                href="#"
                className="inline-block px-4 py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-gray-900 text-gray-300">
        <div className="max-w-5xl mx-auto p-4 text-center text-sm">
          © {new Date().getFullYear()} Aap ka Naam — All Rights Reserved
        </div>
      </footer>
    </div>
  );
}
