import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-4">
            Person Directory
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Click on any person&apos;s name below to view their detailed information and profile.
          </p>
        </header>

        <main className="max-w-4xl mx-auto">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {/* Aswath Card */}
            <Link href="/Aswath" className="group">
              <div className="relative w-full h-32 [perspective:1000px]">
                <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  
                  {/* Front of Card */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl shadow-lg p-6 border border-gray-600">
                    <div className="flex items-center space-x-4 h-full">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                          A
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white">
                          Aswath S A
                        </h3>
                        <p className="text-sm text-gray-300">
                          Software Engineer | CS Student
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Technology Consultant • Third Year
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Back of Card */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 rounded-xl shadow-lg p-6 border border-blue-500/50">
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-2">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-2xl border-2 border-white/30">
                        👨‍💻
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          Aswath S A
                        </h3>
                        <p className="text-sm text-blue-100">
                          Full Stack Developer
                        </p>
                        <p className="text-xs text-blue-200 mt-1">
                          Click to view profile →
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* David Brown Card */}
            <Link href="/david-brown" className="group">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 dark:border-gray-700 hover:scale-105">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                      D
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      David Brown
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Computer Science Student
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      Age: 21 • Final Year
                    </p>
                  </div>
                </div>
              </div>
            </Link>

          </div>
        </main>
      </div>
    </div>
  );
}
