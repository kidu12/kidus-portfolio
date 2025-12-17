import { RevealOnScroll } from "./RevealOnScroll"

export const About= () => {

    const frontendSkills = [
        "React",
        "Vue",
        "Nextjs", 
        "Typescript", 
        "TailwindCSS"
    ]

    const backendSkills = [
        "Node.js",
        "Python", 
        ".Net",
        "MongoDB", 
    ]

     return (
      <section 
      id="about" 
      className="min-h-screen flex items-center justify-center py-20"
      >
        <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                {""}
                About Me
            </h2>

            <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                <p className="text-gray-300 mb-6">
                    I'm Kidus, a passionate Software Engineer with a strong foundation in frontend development,
                     full-stack principles, and DevOps practices. I thrive on building intuitive, high-performance
                      web applications from the ground up — crafting responsive and visually engaging user interfaces
                       with technologies like React, Next.js, JavaScript, HTML/CSS, and Tailwind CSS, while ensuring
                        robust backend integration, automated CI/CD pipelines, containerization with Docker, and scalable
                         cloud infrastructure.
                    My passion lies in creating seamless digital experiences that solve real-world problems 
                    efficiently and elegantly. I love the entire software lifecycle: from writing clean, maintainable 
                    code and optimizing user interactions to automating deployments and maintaining reliable, secure 
                    systems. This blend of creativity and technical precision drives me to constantly learn and adapt
                     in a fast-evolving field.
                    Looking ahead, I'm ambitious about growing into a well-rounded engineer who contributes to
                     innovative, impactful projects — whether that's leading full-stack features, architecting
                      scalable systems, or advancing DevOps culture in dynamic teams. I'm excited to bring my enthusiasm,
                       problem-solving mindset, and commitment to quality to forward-thinking organizations where I can
                        continue to grow and make a meaningful difference.
                
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4">Frontend</h3>
                        <div className="flex flex-wrap gap-2">
                            {frontendSkills.map((tech, key) => (
                                <span 
                                   key={key}
                                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hove:bg-blue-500/20
                                              hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                                ">
                                   {tech}
                                </span>
                            ))}
                        </div>

                    </div>
                     <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4">Backend</h3>
                        <div className="flex flex-wrap gap-2">
                            {backendSkills.map((tech, key) => (
                                <span 
                                   key={key}
                                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hove:bg-blue-500/20
                                              hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                                ">
                                   {tech}
                                </span>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
            <div className="grid  grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1  transition-all">
                 <h3 className="text-xl font-bold mb-4">🏫 Education</h3>
                 <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li>
                        <strong> B.S in Software Engineering </strong> - Arba Minch University
                         (2019-2023)
                    </li>
                    <li>
                        Relevant CourseWork: Data Structures, Web Development, Cloud Computing, Robotics,
                        Big Data, Networking, Ethical Hacking...
                    </li>
                 </ul>
                </div>
                <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1  transition-all">
                 <h3 className="text-xl font-bold mb-4">💼 Work Experience</h3>
                 <div className="space-y-4 text-gray-300">
                     <div>
                    <h4 className="font-semibold">
                       {""}
                        Intern at Ethiopian Electric Power(EEP) (2022)</h4>
                    <p>
                        Assisted in building front-end components and integration REST 
                        APIs.
                        </p>
                   </div>
                   <div>
                    <h4 className="font-semibold">
                        {""} 
                        front-end developer at 1space (2023)</h4>
                    <p>
                        As a Junior Frontend Developer focuses on building
                         the user-facing side of web applications, creating 
                         responsive, interactive, and visually appealing interfaces.
                         Responsibilities include translating UI/UX designs into clean,
                         efficient code, implementing features with HTML, CSS, and JavaScript
                         (often using frameworks like React, Vue, or Next.js), ensuring cross-browser
                         compatibility, optimizing performance, and collaborating with designers and
                         backend developers. Proficient in modern tools such as Tailwind CSS, responsive
                         design principles, state management, and version control to deliver seamless
                         user experiences.
                        </p>
                   </div>
                    <div>
                    <h4 className="font-semibold">
                        {""} 
                        junior software developer at YOD Business Solution (2024-present)</h4>
                    <p>
                         designs, develops, and maintains software applications
                         under the guidance of senior team members. Responsibilities include writing clean, 
                         efficient code, debugging and fixing bugs, implementing new features, collaborating
                         with cross-functional teams, and contributing to code reviews. Proficient in programming
                         languages such as JavaScript, Python, or others, with a focus on building responsive, 
                         user-friendly solutions while following best practices in version control and testing.
                        </p>
                   </div>
                     <div>
                    <h4 className="font-semibold">
                        {""} 
                        junior DevOps at YOD Business Solution (2025-present)</h4>
                    <p>
                        supports the automation, deployment, and operation of software
                        systems by bridging development and operations teams. Key tasks
                        include setting up and maintaining CI/CD pipelines, managing cloud
                        infrastructure and servers, automating deployments, monitoring system
                        performance, and ensuring security and scalability. Skilled in tools 
                        like Docker, Git, Jenkins, Linux servers, cloud platforms (e.g., AWS/Azure),
                         and scripting to enable faster, reliable releases and smoother production 
                         environments.
                        </p>
                   </div>
                  
                 </div>
                </div>

            </div>
        </div>
        </RevealOnScroll>
      </section>
      )
}