import React from 'react'

const test = () => {
    return (

        <div className="flex items-center gap-2">

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight">

                {/* Animated Building Digital */}
                <span className="block bg-gradient-to-r from-white via-primary to-cyan-400 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_5s_ease_infinite]">
                    Building Digital
                </span>

                {/* Animated Experiences */}
                <span className="block mt-3 bg-gradient-to-r from-primary via-cyan-400 to-purple-500 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_4s_ease_infinite]">
                    Experiences
                </span>

                {/* Animated That Matter */}
                <span className="block mt-3 bg-gradient-to-r from-purple-400 via-pink-400 to-primary bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_6s_ease_infinite]">
                    That Matter.
                </span>

            </h1>
            <diV>
                {/* Animated Name */}
                <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_5s_ease_infinite]">
                    {PERSONAL_INFO.name}
                </h2>

                {/* Animated Job Title */}
                <p className="mt-3 font-medium text-lg bg-gradient-to-r from-purple-400 via-pink-400 via-primary to-cyan-400 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_4s_ease_infinite]">
                    {PERSONAL_INFO.title}
                </p>

                {/* Location */}
                <p className="mt-3 text-sm text-white/50">
                    {PERSONAL_INFO.location}
                </p>


            </diV>
            <div className="mb-12 text-center">

                <FadeIn delay={0}>
                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                        <Zap className="h-4 w-4 fill-primary text-primary" />

                        <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium bg-gradient-to-r from-primary via-cyan-400 to-purple-400 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_5s_ease_infinite]">
                            My Skills
                        </span>

                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                        </span>
                    </div>
                </FadeIn>

                <FadeIn delay={100}>
                    <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                        Tech Stack &{" "}
                        <span className="inline-block bg-gradient-to-r from-primary via-cyan-400 to-purple-500 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_5s_ease_infinite]">
                            Expertise
                        </span>
                    </h2>
                </FadeIn>

                <FadeIn delay={200}>
                    <p className="mt-4 bg-gradient-to-r from-white/50 via-primary to-cyan-400 bg-clip-text text-sm text-transparent bg-[length:300%_auto] animate-[gradient_6s_ease_infinite] md:text-base">
                        Technologies I work with to build amazing products
                    </p>
                </FadeIn>

            </div>

            {/* Action Buttons */}
            <FadeIn delay={300}>
                <div className="flex flex-wrap items-center gap-4 mt-10">

                    <button
                        onClick={() => scrollToSection('contact')}
                        className="group flex items-center gap-3 px-7 py-4 bg-primary text-black font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300 hover:-translate-y-1"
                    >
                        Get in Touch

                        <ArrowUpRight
                            size={20}
                            className="group-hover:rotate-45 transition-transform duration-300"
                        />
                    </button>

                    <button
                        onClick={() => scrollToSection('projects')}
                        className="flex items-center gap-3 px-7 py-4 border border-white/20 text-white font-semibold rounded-xl hover:border-primary hover:text-primary transition-all duration-300"
                    >
                        View Projects
                    </button>

                </div>
            </FadeIn>




            <div className="text-center mb-10">

                <h2 className="text-3xl font-bold text-white">
                    {PERSONAL_INFO.name}
                </h2>

                <p className="mt-3 text-primary font-medium">
                    {PERSONAL_INFO.title}
                </p>

                <p className="mt-3 text-sm text-white/50">
                    {PERSONAL_INFO.location}
                </p>

            </div>

            <FadeIn delay={100}>
                <h1 className="text-3xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] tracking-tight text-white">

                    Building Digital

                    <span className="block bg-linear-to-r from-primary via-primary/70 to-primary/30 bg-clip-text text-transparent mt-3">
                        Experiences
                    </span>

                    <span className="block text-white mt-3">
                        That Matter.
                    </span>

                </h1>
            </FadeIn>

            <FadeIn delay={0}>

                <div className="text-center mb-12">

                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">

                        <Briefcase className="w-4 h-4 text-primary" />

                        <span className="text-sm text-primary font-medium">
                            My Work
                        </span>

                    </div>

                    <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4">
                        Featured Projects
                    </h2>

                    <p className="text-lg text-white/60 max-w-2xl mx-auto">
                        Explore my latest projects, creative solutions,
                        and development experience. I build modern,
                        responsive, and user-friendly web applications.
                    </p>

                </div>

            </FadeIn>
            <FadeIn delay={0}>
                <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">

                    <Zap className="h-4 w-4 fill-primary text-primary" />

                    <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary">
                        My Skills
                    </span>

                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />

                        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                    </span>

                </div>
            </FadeIn>

            <FadeIn delay={100}>
                <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                    Tech Stack &{" "}
                    <span className="text-primary">
                        Expertise
                    </span>
                </h2>
            </FadeIn>

            <FadeIn delay={200}>
                <p className="mt-4 text-sm text-white/50 md:text-base">
                    Technologies I work with to build amazing products
                </p>
            </FadeIn>

            <diV>
                {/* Section Heading */}
                <div className="mb-14 text-center">

                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                        <Quote className="h-4 w-4 text-primary" />

                        <span className="text-sm font-medium text-primary">
                            Testimonials
                        </span>

                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                        </span>
                    </div>

                    <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                        What People{" "}
                        <span className="text-primary">
                            Say About Me
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/50 md:text-base">
                        Feedback and experiences from people I've worked with
                        and clients I've helped.
                    </p>
                </div>
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    About Me
                </span>

                <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                    Crafting Digital
                    <br />
                    Experiences That{' '}
                    <span className="text-primary">Matter</span>
                </h2>
            </diV>
            <div>
                {/* Animated Name */}
                {/* Animated Name */}
                <h2 className="text-3xl font-bold">
                    {PERSONAL_INFO.name.split("").map((letter, index) => (
                        <span
                            key={index}
                            className="inline-block animate-letter-color"
                            style={{ animationDelay: `${index * 0.12}s` }}
                        >
                            {letter === " " ? "\u00A0" : letter}
                        </span>
                    ))}
                </h2>

                {/* Animated Job Title */}
                <p className="mt-3 text-lg font-medium">
                    {PERSONAL_INFO.title.split("").map((letter, index) => (
                        <span
                            key={index}
                            className="inline-block animate-letter-color"
                            style={{
                                animationDelay: `${(index + PERSONAL_INFO.name.length) * 0.12}s`,
                            }}
                        >
                            {letter === " " ? "\u00A0" : letter}
                        </span>
                    ))}
                </p>

                {/* Location */}
                <p className="mt-3 text-sm text-white/50">
                    {PERSONAL_INFO.location}
                </p>
            </div>
            <div>
                <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                    <Code2 className="h-4 w-4 text-primary" />

                    What I Offer

                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                    </span>
                </div>

                <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                    Services & <span className="text-primary">Solutions</span>
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/50 md:text-base">
                    I help businesses and individuals turn ideas into modern,
                    responsive, and user-friendly digital experiences.
                </p>
            </div>
            <div>
                <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                    <Quote className="h-4 w-4 text-primary" />

                    <span className="text-sm font-medium text-primary">
                        Get In Touch
                    </span>

                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                    </span>
                </div>


                <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                    Let's Work{' '}
                    <span className="text-primary">Together</span>
                </h2>

            </div>
            <div className="mb-14 text-center">
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary">
                    <Zap size={15} />
                    My Expertise
                </span>

                <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                    Skills & <span className="text-primary">Technologies</span>
                </h2>

                <p className="mt-4 text-sm text-white/50 md:text-base">
                    A comprehensive overview of my technical skills and proficiency levels
                </p>
            </div>
            <div>
                {/* Rotating Border */}
                <div className="absolute inset-2 rounded-full border border-dashed border-primary/40 animate-spin [animation-duration:20s]" />

                {/* Profile Image */}
                <div className="relative z-10 w-44 h-44 rounded-full overflow-hidden border-2 border-primary/40">
                    <img
                        src={hero}
                        alt={PERSONAL_INFO.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                </div>

            </div>
        </div>
        </div >


    )
}

export default test
