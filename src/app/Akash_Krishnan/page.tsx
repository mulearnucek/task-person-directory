import Navbar from "@/components/Navbar";

import { connectWithMe, skillsInfo, myData, aboutMe } from "./dataset.js";
import Link from "next/link.js";

export default function YourNamePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        {/* Person Profile */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
            {/* Header */}
            {myData.map((details) => (
              <div
                className="bg-gradient-to-r from-red-600 to-blue-700 px-8 py-12"
                key={details.id}
              >
                <div className="flex items-center space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-4xl">
                      {details.first_letter}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {details.name}
                    </h1>
                    <p className="text-xl text-blue-100 mb-2">
                      {details.study}
                    </p>
                    <p className="text-blue-200">
                      Age: {details.age} • {details.year}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            {/* Content */}
            <div className="p-8">
              {/* Bio Section */}
              {aboutMe.map((about) => (
                <div className="mb-8" key={about.id}>
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                    About
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {about.details}
                  </p>
                </div>
              ))}
              {/* Skills Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                  Skills & Interests
                </h2>
                <div className="flex flex-wrap gap-3">
                  {skillsInfo.map((skills) => (
                    <span
                      className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                      key={skills.id}
                    >
                      {skills.title}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <Link href="/Akash_Krishnan/Projects">
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 hover:text-blue-500">
                    View My Projects
                  </h2>
                </Link>
              </div>

              {/* Contact Section */}
              {connectWithMe.map((details) => (
                <div className="mb-8" key={details.id}>
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                    Get in Touch
                  </h2>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-gray-600 dark:text-gray-400">
                        📧
                      </span>
                      <span className="text-gray-700 dark:text-gray-300">
                        {details.email_Id}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-gray-600 dark:text-gray-400">
                        🔗
                      </span>
                      <a
                        href={details.linkedin_Id}
                        className="text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        LinkedIn Profile
                      </a>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-gray-600 dark:text-gray-400">
                        🐙
                      </span>
                      <a
                        href={details.github_Id}
                        className="text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        GitHub Profile
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/*  */}
      </div>
    </div>
  );
}
