import React from 'react';
import { Mail, ExternalLink, Phone, Terminal, Award, CheckCircle, Code, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { SiC, SiCplusplus, SiPython, SiJavascript, SiPhp, SiReact, SiNodedotjs, SiHtml5, SiTailwindcss, SiMysql, SiExpress, SiMongodb } from 'react-icons/si';
import { FaJava, FaLinkedinIn, FaGithub } from 'react-icons/fa';

const radarData = [
  { subject: 'Frontend', proficiency: 90, fullMark: 100 },
  { subject: 'Backend', proficiency: 85, fullMark: 100 },
  { subject: 'Databases', proficiency: 80, fullMark: 100 },
  { subject: 'DSA & Algorithms', proficiency: 75, fullMark: 100 },
  { subject: 'UI/UX & CSS', proficiency: 85, fullMark: 100 },
];

const techIcons = [
  { name: 'React.js', icon: <SiReact size={50} color="#61DAFB" /> },
  { name: 'Node.js', icon: <SiNodedotjs size={50} color="#339933" /> },
  { name: 'MongoDB', icon: <SiMongodb size={50} color="#47A248" /> },
  { name: 'Express', icon: <SiExpress size={50} color="#fff" /> },
  { name: 'JavaScript', icon: <SiJavascript size={50} color="#F7DF1E" /> },
  { name: 'Python', icon: <SiPython size={50} color="#3776AB" /> },
  { name: 'C++', icon: <SiCplusplus size={50} color="#00599C" /> },
  { name: 'Java', icon: <FaJava size={50} color="#007396" /> },
  { name: 'HTML & CSS', icon: <SiHtml5 size={50} color="#E34F26" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss size={50} color="#06B6D4" /> },
  { name: 'PHP', icon: <SiPhp size={50} color="#777BB4" /> },
  { name: 'MySQL', icon: <SiMysql size={50} color="#4479A1" /> },
];

const progressData = [
  { label: "Frontend Architecture", percent: 90, color: "#61DAFB" },
  { label: "Backend API Systems", percent: 85, color: "#47A248" },
  { decp: "Data Logic & DSA", percent: 78, color: "#007396", label: "Data Logic & DSA" },
  { label: "Design Prototyping", percent: 85, color: "#8b5cf6" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const ProgressLine = ({ label, percentage, color }) => (
  <div className="progress-wrapper">
    <div className="progress-info">
      <span className="progress-label">{label}</span>
      <span className="progress-percent" style={{color, textShadow: `0 0 10px ${color}`}}>{percentage}%</span>
    </div>
    <div className="progress-bar-bg">
      <motion.div 
        className="progress-bar-fill" 
        style={{ backgroundColor: color, boxShadow: `0 0 15px ${color}` }}
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
        viewport={{ once: true }}
      />
    </div>
  </div>
);

function App() {
  return (
    <>
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      <div className="bg-grid"></div>

      <header>
        <div className="container nav-container">
          <div className="logo">LAKSHAY<span>.</span></div>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#achievements">Achievements</a></li>
            <li><a href="#education">Education</a></li>
          </ul>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="about" className="hero container">
          <motion.div className="hero-flex" initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.div className="hero-content" variants={fadeInUp}>
              <h2 className="hero-subtitle">MERN Stack Developer</h2>
              <h1 className="hero-title">Lakshay</h1>
              <p className="hero-bio">
                A passionate developer specializing in React.js, Node.js, and modern web technologies. 
                Creating highly interactive web applications equipped with stunning aesthetics and optimized backend logic.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">View My Work</a>
                <a href="/Lakshay_CV.pdf" download="Lakshay_CV.pdf" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Download size={18} /> Download CV
                </a>
                <a href="#contact" className="btn btn-outline">Contact Me</a>
              </div>
              <div className="social-links">
                <a href="https://github.com/Lakshay156" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <FaGithub size={24} />
                </a>
                <a href="https://www.linkedin.com/in/lakshay156/" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <FaLinkedinIn size={24} />
                </a>
              </div>
            </motion.div>
            <motion.div 
              className="hero-image-wrapper"
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: "easeOut" } }
              }}
            >
              <img src="/profile.jpeg" alt="Lakshay" className="profile-img" />
            </motion.div>
          </motion.div>
        </section>

        {/* Stats Section / Infographics */}
        <section className="container" style={{paddingTop: '2rem', paddingBottom: '2rem'}}>
          <motion.div className="stats-grid" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}>
            <motion.div className="glass-card stat-card" variants={fadeInUp}>
              <h3 className="stat-number">3+</h3>
              <p className="stat-label">Full Stack Projects</p>
            </motion.div>
            <motion.div className="glass-card stat-card" variants={fadeInUp}>
              <h3 className="stat-number">1555</h3>
              <p className="stat-label">LeetCode Peak Rating</p>
            </motion.div>
            <motion.div className="glass-card stat-card" variants={fadeInUp}>
              <h3 className="stat-number">Top 15</h3>
              <p className="stat-label">CODE-A-HAUNT Teams</p>
            </motion.div>
            <motion.div className="glass-card stat-card" variants={fadeInUp}>
              <h3 className="stat-number">12+</h3>
              <p className="stat-label">Technologies Mastered</p>
            </motion.div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section container">
          <motion.h2 className="section-title" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}>
            <span>01.</span> Featured Projects
          </motion.h2>
          
          <motion.div className="projects-grid" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}>
            
            <motion.div className="glass-card project-card" variants={fadeInUp}>
              <h3>REPORTIT</h3>
              <div className="project-date">November 2025 | Live Platform</div>
              <p className="project-desc">
                Neighborhood Management Platform. Engineered a full-stack MERN application for complaint reporting, tracking, and community announcements with role-based dashboards. Secured JWT authentication.
              </p>
              <div className="project-tech">
                <span className="tag">React.js</span>
                <span className="tag">Node.js</span>
                <span className="tag">MongoDB</span>
                <span className="tag">Tailwind</span>
              </div>
              <a href="https://reportit-ten.vercel.app/" className="btn btn-outline" style={{padding: '0.4rem 0.8rem', fontSize: '0.9rem'}}>
                <ExternalLink size={18}/> Live Demo
              </a>
            </motion.div>

            <motion.div className="glass-card project-card" variants={fadeInUp}>
              <h3>SCHEDULIFY</h3>
              <div className="project-date">August 2025</div>
              <p className="project-desc">
                Job Scheduling Algorithm Platform. Implemented key CPU Scheduling Algorithms using C and foundational DSA concepts. Integrated backend operations with PHP and MySQL.
              </p>
              <div className="project-tech">
                <span className="tag">C / C++</span>
                <span className="tag">PHP</span>
                <span className="tag">MySQL</span>
                <span className="tag">JavaScript</span>
              </div>
              
            </motion.div>

            <motion.div className="glass-card project-card" variants={fadeInUp}>
              <h3>BOOKNEST</h3>
              <div className="project-date">May 2025</div>
              <p className="project-desc">
                Online Book Lending Platform. Designed and developed a fully functional platform with complete user authentication, borrowing workflow, and payment tracking. Built admin dashboard.
              </p>
              <div className="project-tech">
                <span className="tag">React JS</span>
                <span className="tag">PHP</span>
                <span className="tag">MySQL</span>
                <span className="tag">InfinityFree</span>
              </div>
               <a href="https://github.com/Lakshay156/Booknest" className="btn btn-outline" style={{padding: '0.4rem 0.8rem', fontSize: '0.9rem'}}>
                <ExternalLink size={18}/> GitHub Repo
              </a>
            </motion.div>

          </motion.div>
        </section>

        {/* Skills Section with Advanced Infographics */}
        <section id="skills" className="section container">
          <motion.h2 className="section-title" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}>
            <span>02.</span> Technical Arsenal
          </motion.h2>

          {/* New Colorful Tech Logos Grid */}
          <motion.div 
            className="tech-icons-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {techIcons.map((tech, i) => (
              <motion.div key={i} className="tech-icon-wrapper" variants={fadeInUp} whileHover={{ scale: 1.05 }}>
                {tech.icon}
                <span>{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>

          <div className="skills-layout">
            <motion.div 
              className="glass-card infographic-container"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
              style={{ alignItems: "stretch", padding: "3rem" }}
            >
              <h3 style={{ marginBottom: '2rem', color: 'var(--accent-color)', fontSize: '1.5rem', textAlign: 'center' }}>Skill Distribution Radar</h3>
              <div style={{ width: '100%', height: 350 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3"/>
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#e2e8f0', fontSize: 13, fontWeight: 600 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="Proficiency" dataKey="proficiency" stroke="#14b8a6" strokeWidth={3} fill="rgba(20, 184, 166, 0.3)" fillOpacity={0.8} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(20, 184, 166, 0.5)', borderRadius: '12px', color: '#fff', boxShadow: '0 0 20px rgba(20, 184, 166, 0.3)' }}
                      itemStyle={{ color: '#5eead4', fontWeight: 'bold' }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div 
              className="glass-card infographic-container"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
              style={{ alignItems: "flex-start", padding: "3rem" }}
            >
              <h3 style={{ marginBottom: '2.5rem', color: 'var(--accent-secondary)', fontSize: '1.5rem', textShadow: '0 0 15px rgba(139, 92, 246, 0.5)' }}>Core Proficiencies</h3>
              <div className="progress-list" style={{width: '100%'}}>
                {progressData.map((data, i) => (
                  <motion.div key={i} variants={fadeInUp} style={{width: '100%'}}>
                    <ProgressLine label={data.label} percentage={data.percent} color={data.color} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="section container" style={{paddingBottom: '2rem'}}>
          <motion.h2 className="section-title" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}>
            <span>03.</span> Achievements
          </motion.h2>
          
          <motion.div className="projects-grid" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}>
            
            <motion.div className="glass-card project-card" variants={fadeInUp}>
              <h3>Competitive Programming Peak</h3>
              <div className="project-date">November 2025</div>
              <p className="project-desc">
                Reached a peak LeetCode contest rating of 1555. Showcased competitive programming strength globally by consistently solving algorithmic constraints under pressure.
              </p>
            </motion.div>

            <motion.div className="glass-card project-card" variants={fadeInUp}>
              <h3>Hackathon Excellence</h3>
              <div className="project-date">February 2024</div>
              <p className="project-desc">
                Ranked among the Top 15 Teams (from 2000+ registrations) in the CODE-A-HAUNT Hackathon. Developed "Ecosphere" – an environment sustainability web platform.
              </p>
            </motion.div>

          </motion.div>
        </section>

        {/* Education Section */}
        <section id="education" className="section container">
          <motion.h2 className="section-title" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}>
            <span>04.</span> Education
          </motion.h2>
          
          <motion.div className="timeline" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}>
            
            <motion.div className="timeline-item" variants={fadeInUp}>
              <div className="timeline-dot"></div>
              <div className="glass-card">
                <h3>Lovely Professional University Phagwara, Punjab</h3>
                <h4 style={{ color: "var(--accent-color)", margin: "0.5rem 0", fontSize: '1.25rem' }}>Bachelor Of Technology – Computer Science and Engineering</h4>
                <p className="project-desc">CGPA: 7.28 | August 2023 - Present</p>
              </div>
            </motion.div>

            <motion.div className="timeline-item" variants={fadeInUp}>
              <div className="timeline-dot"></div>
              <div className="glass-card">
                <h3>Government Senior Secondary School Chandigarh, Punjab</h3>
                <h4 style={{ color: "var(--accent-color)", margin: "0.5rem 0", fontSize: '1.25rem' }}>Intermediate (12th Grade)</h4>
                <p className="project-desc">Percentage: 67% | April 2020 - March 2022</p>
              </div>
            </motion.div>

            <motion.div className="timeline-item" variants={fadeInUp}>
              <div className="timeline-dot"></div>
              <div className="glass-card">
                <h3>Christ Raja Convent School Jind, Haryana</h3>
                <h4 style={{ color: "var(--accent-color)", margin: "0.5rem 0", fontSize: '1.25rem' }}>Matriculation (10th Grade)</h4>
                <p className="project-desc">Percentage: 79% | April 2018 - March 2020</p>
              </div>
            </motion.div>

          </motion.div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="section container">
          <motion.h2 className="section-title" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}>
            <span>05.</span> Certifications & Milestones
          </motion.h2>
          
          <motion.div className="cert-grid" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}>
            
            <motion.div className="glass-card cert-card" variants={fadeInUp}>
              <div className="cert-icon">
                <Award size={40} />
              </div>
              <h3 className="cert-title">Privacy and Security in Online Social Media</h3>
              <div className="cert-issuer">NPTEL Elite</div>
              <div className="badge-verified">
                <CheckCircle size={16} /> Verified (Oct 2025)
              </div>
            </motion.div>

            <motion.div className="glass-card cert-card" variants={fadeInUp}>
              <div className="cert-icon">
                <Code size={40} />
              </div>
              <h3 className="cert-title">Legacy Responsive Web Design V8</h3>
              <div className="cert-issuer">freeCodeCamp</div>
              <div className="badge-verified">
                <CheckCircle size={16} /> Verified (Nov 2023)
              </div>
            </motion.div>

          </motion.div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section container">
          <motion.div className="glass-card" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}>
            <div className="contact-grid">
              <div className="contact-info">
                <h2 className="section-title" style={{marginBottom: "1rem", border: "none"}}>
                  <span style={{fontSize: "2rem"}}>06.</span> Get In Touch
                </h2>
                <p>I'm currently looking for new opportunities. Whether you have a question, a project proposal, or just want to network, my inbox is always open!</p>
                <div className="contact-item">
                  <Mail size={28} />
                  <span>lakshaybh156@gmail.com</span>
                </div>
                <div className="contact-item">
                  <Phone size={28} />
                  <span>+91-9466812417</span>
                </div>
              </div>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <motion.a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=lakshaybh156@gmail.com&su=Hello%20Lakshay!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary" 
                  style={{padding: "1.5rem 3rem", fontSize: "1.25rem", textDecoration: "none", color: "#000"}}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Say Hello
                </motion.a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
      
      <footer style={{textAlign: "center", padding: "3rem", borderTop: "1px solid var(--card-border)", color: "var(--text-secondary)", fontSize: "0.95rem"}}>
        <p>Built by Lakshay &copy; {new Date().getFullYear()}</p>
      </footer>
    </>
  );
}

export default App;
