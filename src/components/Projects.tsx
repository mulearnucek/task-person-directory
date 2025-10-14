import React from 'react'

interface ProjectCard {
    projectTitle: string,
    projectDescription: string,
    projectType: string,
    technologies: string[]
}

function Projects({ projectTitle, projectDescription, technologies, projectType }: ProjectCard) {
    return (
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-800">
            <div className="flex flex-col items-start space-y-4">
                <div className="flex-1 mb-4">
                    <h3 className=" text-lg md:text-xl font-bold text-blue-700 dark:text-blue-300 mb-2">
                        {projectTitle}
                    </h3>
                    <p className="text-base text-gray-700 dark:text-gray-300 mb-3">
                        {projectDescription}
                    </p>
                    <button
                        type="button"
                        className="inline-block border-2 border-blue-600 dark:border-blue-400 bg-transparent text-blue-700 dark:text-blue-300 p-1 md:px-4 md:py-1 rounded-lg text-sm font-semibold mb-2 shadow hover:bg-blue-50 dark:hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        Domain: <span className="font-normal text-[14px]">{projectType}</span>
                    </button>
                </div>
                <div className="w-full">
                    <div className="flex flex-wrap gap-2">
                        {technologies.map((tech, idx) => (
                            <span
                                key={idx}
                                className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    [
                                        "bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-200",
                                        "bg-green-100 text-green-900 dark:bg-green-900 dark:text-green-200",
                                        "bg-purple-100 text-purple-900 dark:bg-purple-900 dark:text-purple-200",
                                        "bg-yellow-100 text-yellow-900 dark:bg-yellow-900 dark:text-yellow-200",
                                        "bg-pink-100 text-pink-900 dark:bg-pink-900 dark:text-pink-200",
                                        "bg-red-100 text-red-900 dark:bg-red-900 dark:text-red-200",
                                        "bg-indigo-100 text-indigo-900 dark:bg-indigo-900 dark:text-indigo-200",
                                        "bg-teal-100 text-teal-900 dark:bg-teal-900 dark:text-teal-200"
                                    ][idx % 8]
                                }`}
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Projects
