
import React from "react";
import { ExternalLink, Code2, TrendingUp, ExclamationMark, Star } from "lucide-react";
import FadeIn from '../animations/FadeIn';
const ProjectCard = ({ project }) => {
    const {
        title,
        description,
        image,
        category,
        technologies,
        metric,
        demoUrl,
        githubUrl,
    } = project;

    return (
        <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">

            {/* Project Image */}
            <div className="relative h-64 overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Project Links */}
                <div className="absolute bottom-4 right-4 flex items-center gap-3">
                    {demoUrl && (
                        <a
                            href={demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all duration-300 hover:bg-primary"
                            title="View Linkdin"
                            aria-label={`View ${title} on demo`}
                        >
                            <ExternalLink size={18} />
                        </a>
                    )}


                    {githubUrl && (
                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all duration-300 hover:bg-primary"
                            title="View GitHub"
                            aria-label={`View ${title} on GitHub`}
                        >
                            <Code2 size={18} />
                        </a>
                    )}
                </div>

                {/* Category */}


                <div className="absolute top-4 left-4">

                    <FadeIn delay={0}>
                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-8">

                            <Star className="w-6 h-6 text-primary fill-primary" />

                            <span className="inline-flex rounded-full border border-primary/30  px-4 py-1.5 text-xs font-semibold tracking-wide text-blue backdrop-blur-md">
                                {category}
                            </span>

                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
                            </span>

                        </div>
                    </FadeIn>


                </div>
            </div>

            {/* Project Content */}
            <div className="p-6">

                {/* Title and Description */}
                <div className="mb-5">
                    <h3 className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-primary">
                        {title}
                    </h3>

                    <p className="text-sm leading-7 text-gray-400">
                        {description}
                    </p>
                </div>

                {/* Technologies */}
                <div className="mb-5 flex flex-wrap gap-2">
                    {technologies?.map((tech, index) => (
                        <span
                            key={`${tech}-${index}`}
                            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300 transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Project Metric */}
                {metric && (
                    <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <TrendingUp size={18} />
                        </div>

                        <p className="text-sm font-medium text-gray-300">
                            {metric}
                        </p>
                    </div>
                )}
            </div>
        </div >
    );
};

export default ProjectCard;


