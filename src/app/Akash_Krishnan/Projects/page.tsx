import Navbar from "@/components/Navbar";
import { myProjects } from "../dataset";

export default function MyProjects() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-red-600 to-blue-700 px-8 py-12">
              <div className="flex items-center space-x-6">
                <div className="flex-shrink-0"></div>
                <div className="flex-1">
                  <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 align-middle">
                    My Projects
                  </h1>
                </div>
              </div>
            </div>
            {myProjects.map((project) => (
              <div className="p-8" key={project.id}>
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 hover:text-blue-500">
                    {project.id + 1}.{project.title}
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="mb-8"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
