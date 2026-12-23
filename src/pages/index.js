import * as React from "react"

const navLinks = [
  { label: "Overview", href: "#home", id: "home" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Writing", href: "#writing", id: "writing" },
  { label: "Contact", href: "#contact", id: "contact" },
]

const experiences = [
  {
    role: "Software Engineer II · Fanatics",
    period: "Present",
  },
  {
    role: "Sr. Software Engineer · Capital One",
    period: "Jun 2023 – Sep 2025",
    summary:
      "Engineered enterprise-scale financial applications leveraging Java, C#, Node.js, and React.js, supporting core banking capabilities such as account services, payment processing, and financial reporting for 100K+ daily transactions.",
    highlights: [
      "Delivered high-performance RESTful services using Node.js and Java, enabling account management, transactional reconciliation, reporting, and audit trails while achieving 99.9% uptime.",
      "Established a microservices architecture that reduced deployment dependencies by 40%, improved system scalability, and enhanced fault isolation across distributed financial services.",
      "Optimized MySQL database performance by designing efficient schemas, complex joins, stored procedures, and indexing strategies, resulting in 30% faster query execution for high-volume transaction data.",
      "Strengthened application security by implementing role-based access control (RBAC), token-based authentication, and session management, ensuring adherence to financial regulatory and security standards and reducing unauthorized access incidents by 35%.",
      "Delivered responsive and reusable UI components using React.js, HTML5, CSS3, and Bootstrap, improving page load times by 25% and enhancing user experience across modern browsers and devices.",
      "Increased application reliability by creating comprehensive unit and integration tests with JUnit, boosting test coverage to 85%+ and reducing post-release defects by 40%.",
    ],
  },
  {
    role: "Software Engineer · Epic Systems",
    period: "Jun 2021 – May 2023",
    summary:
      "Delivered scalable healthcare web applications using React.js, Node.js, Java, and RESTful APIs, supporting clinical, administrative, and operational workflows for 50K+ active users.",
    highlights: [
      "Owned development of mission-critical healthcare modules including patient records, appointment scheduling, clinical workflows, and reporting systems, maintaining 99.9% system availability.",
      "Architected secure, high-throughput RESTful services enabling seamless data exchange between internal healthcare platforms and multiple third-party systems, improving interoperability by 35%.",
      "Strengthened data privacy, security, and regulatory compliance by implementing industry best practices for handling sensitive patient information, reducing security incidents by 30%.",
      "Delivered responsive and accessible UI components using HTML5, CSS3, and React.js, improving cross-browser compatibility and increasing user engagement scores by 25%.",
      "Optimized backend data operations by integrating MySQL databases, designing efficient schemas, and tuning SQL queries, resulting in 30% faster data retrieval for healthcare applications.",
      "Improved application reliability by developing comprehensive unit tests with JUnit, increasing test coverage to 80%+ and reducing production defects by 35%.",
    ],
  },
]

const projects = [
  {
    title: "Financial Application Platform",
    year: "2024",
    summary:
      "Enterprise-scale banking platform handling 100K+ daily transactions with real-time account management, payment processing, and comprehensive audit trails.",
    meta: [
      "Role: Sr. Software Engineer",
      "Tools: Java, Node.js, React.js, MySQL, microservices architecture",
    ],
  },
  {
    title: "Healthcare Management System",
    year: "2023",
    summary:
      "Comprehensive healthcare web application supporting clinical administration and operations for 50K+ active users with secure data exchange capabilities.",
    meta: [
      "Role: Software Engineer",
      "Tools: React.js, Node.js, Java, RESTful APIs, MySQL",
    ],
  },
  {
    title: "Cyberforce",
    year: "2024",
    summary:
      "Full-stack incident response simulator that blends machine learning analytics with operational security drills for renewable energy partners.",
    meta: [
      "Role: Lead Full-Stack Engineer",
      "Tools: React, Node.js, Azure, Hive, Kafka, Spark",
    ],
  },
  {
    title: "Campus Deployment Automation",
    year: "2023",
    summary:
      "CI/CD tooling that powers campus-wide silent installations, doubling performance while keeping release security checks automated.",
    meta: [
      "Role: Software Engineer",
      "Tools: Gradle, REST APIs, Kubernetes, Terraform",
    ],
  },
  {
    title: "STFC Inventory Platform",
    year: "2024",
    summary:
      "An Angular and Django service that streamlines bookstore operations and reduces load times for student technology services by 25%.",
    meta: [
      "Role: Coding Instructor & STFC Admin",
      "Tools: Angular, Django, PostgreSQL",
    ],
  },
]

const writings = [
  {
    title: "Prototypes build trust",
    href: "#",
    description: "2024 · Crafting the right fidelity to align cross-functional teams.",
  },
  {
    title: "Eight heuristics for accessible design",
    href: "#",
    description: "2023 · A framework I use when reviewing flows with product teams.",
  },
  {
    title: "Designing a discovery cadence",
    href: "#",
    description: "2022 · How we built a research habit inside a startup moving fast.",
  },
]

const NeuralField = ({ className = "background" }) => {
  const canvasRef = React.useRef(null)

  React.useEffect(() => {
    if (typeof window === "undefined") {
      return undefined
    }

    const canvas = canvasRef.current
    if (!canvas) {
      return undefined
    }

    const context = canvas.getContext("2d")
    if (!context) {
      return undefined
    }

    let animationFrame = 0
    const pointer = { x: 0, y: 0, active: false, lastActive: 0 }
    let nodes = []

    const setupCanvas = () => {
      const dpr = window.devicePixelRatio || 1
      const width = window.innerWidth
      const height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      const densityFactor = Math.min(220, Math.floor((width * height) / 5200))
      nodes = Array.from({ length: densityFactor }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        radius: Math.random() * 1.8 + 0.7,
      }))
    }

    const handlePointerMove = event => {
      pointer.active = true
      pointer.lastActive = performance.now()
      pointer.x = event.clientX
      pointer.y = event.clientY
    }

    const handleTouchMove = event => {
      if (!event.touches.length) {
        return
      }
      const touch = event.touches[0]
      pointer.active = true
      pointer.lastActive = performance.now()
      pointer.x = touch.clientX
      pointer.y = touch.clientY
    }

    const updateNodes = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      const maxSpeed = 2
      const stormBand = height * 0.4

      nodes.forEach(node => {
        const turbulence = node.y < stormBand ? 0.16 : 0.1
        node.vx += (Math.random() - 0.5) * turbulence
        node.vy += (Math.random() - 0.5) * turbulence

        node.x += node.vx
        node.y += node.vy

        if (node.x <= 0 || node.x >= width) {
          node.vx *= -1
        }
        if (node.y <= 0 || node.y >= height) {
          node.vy *= -1
        }

        if (pointer.active) {
          const dx = pointer.x - node.x
          const dy = pointer.y - node.y
          const distance = Math.sqrt(dx * dx + dy * dy) || 1
          const influenceRadius = 220

          if (distance < influenceRadius) {
            const strength = (1 - distance / influenceRadius) * (node.y < stormBand ? 0.28 : 0.2)
            node.vx += (dx / distance) * strength * 0.12
            node.vy += (dy / distance) * strength * 0.12
          }
        }

        node.vx = Math.max(Math.min(node.vx, maxSpeed), -maxSpeed)
        node.vy = Math.max(Math.min(node.vy, maxSpeed), -maxSpeed)
        node.vx *= 0.99
        node.vy *= 0.99
      })

      if (pointer.active && performance.now() - pointer.lastActive > 220) {
        pointer.active = false
      }
    }

    const draw = () => {
      context.clearRect(0, 0, canvas.width, canvas.height)

      const width = window.innerWidth
      const height = window.innerHeight

      context.lineWidth = 0.85

      for (let i = 0; i < nodes.length; i += 1) {
        const nodeA = nodes[i]

        for (let j = i + 1; j < nodes.length; j += 1) {
          const nodeB = nodes[j]
          const dx = nodeA.x - nodeB.x
          const dy = nodeA.y - nodeB.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          const maxDistance = 190

          if (distance < maxDistance) {
            const opacity = 1 - distance / maxDistance
            context.strokeStyle = `rgba(99, 210, 255, ${opacity * 0.42})`
            context.beginPath()
            context.moveTo(nodeA.x, nodeA.y)
            context.lineTo(nodeB.x, nodeB.y)
            context.stroke()
          }
        }
      }

      nodes.forEach(node => {
        context.fillStyle = "rgba(148, 221, 255, 0.6)"
        context.beginPath()
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        context.fill()
      })

      if (pointer.active) {
        const gradient = context.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          140
        )
        gradient.addColorStop(0, "rgba(79, 209, 255, 0.4)")
        gradient.addColorStop(0.4, "rgba(34, 197, 247, 0.3)")
        gradient.addColorStop(1, "rgba(14, 116, 144, 0)")
        context.fillStyle = gradient
        context.beginPath()
        context.arc(pointer.x, pointer.y, 140, 0, Math.PI * 2)
        context.fill()
      }

      context.fillStyle = "rgba(3, 7, 18, 0.16)"
      context.fillRect(0, 0, width, height)
    }

    const render = () => {
      updateNodes()
      draw()
      animationFrame = window.requestAnimationFrame(render)
    }

    const handleResize = () => {
      setupCanvas()
    }

    setupCanvas()
    render()

    window.addEventListener("resize", handleResize)
    window.addEventListener("mousemove", handlePointerMove)
    window.addEventListener("touchmove", handleTouchMove, { passive: true })

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handlePointerMove)
      window.removeEventListener("touchmove", handleTouchMove)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div className={className} aria-hidden="true">
      <canvas ref={canvasRef} className="background__canvas" />
    </div>
  )
}

const IndexPage = () => {
  const [activeSection, setActiveSection] = React.useState("home")
  const currentYear = React.useMemo(() => new Date().getFullYear(), [])
  const scrollIndicatorRef = React.useRef(null)
  const [scrollActive, setScrollActive] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined") {
      return undefined
    }

    const elements = document.querySelectorAll("[data-animate]")
    if (!elements.length) {
      return undefined
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    )

    elements.forEach(element => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (typeof window === "undefined") {
      return undefined
    }

    const sections = document.querySelectorAll("[data-section]")
    if (!sections.length) {
      return undefined
    }

    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-section")
            if (id) {
              setActiveSection(id)
            }
          }
        })
      },
      { threshold: 0.45, rootMargin: "-10% 0px -35% 0px" }
    )

    sections.forEach(section => sectionObserver.observe(section))

    return () => sectionObserver.disconnect()
  }, [])

  React.useEffect(() => {
    if (typeof window === "undefined") {
      return undefined
    }

    const handlePointerMove = event => {
      const indicator = scrollIndicatorRef.current
      if (!indicator) {
        return
      }

      const rect = indicator.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const dx = event.clientX - centerX
      const dy = event.clientY - centerY
      const distance = Math.sqrt(dx * dx + dy * dy)
      const activationRadius = Math.max(rect.width, rect.height) * 1.6

      setScrollActive(distance < activationRadius)
    }

    window.addEventListener("pointermove", handlePointerMove)
    return () => window.removeEventListener("pointermove", handlePointerMove)
  }, [])

  const formatIndex = React.useCallback(index => String(index + 1).padStart(2, "0"), [])

  return (
    <div className="page-wrapper">
      <NeuralField />
      <div className="page-shell">
        <main className="page-content">
          <section className="hero reveal" id="home" data-animate data-section="home">
            <div className="hero__identity">
              <span className="hero__name">Sayed Ali</span>
              <span className="hero__title">Software Engineer</span>
            </div>
            <div
              className={`hero__scroll-indicator ${scrollActive ? "hero__scroll-indicator--active" : ""}`}
              aria-hidden="true"
              ref={scrollIndicatorRef}
            >
              <span>Scroll down</span>
              <span className="hero__scroll-indicator-arrow">▼</span>
            </div>
          </section>

          <section
            className="section reveal"
            id="experience"
            data-animate
            data-section="experience"
          >
            <header className="section__header">
              <span className="section__eyebrow">Experience</span>
              <h2 className="section__title">Enterprise software engineering across Finance and Healthcare</h2>
              <p className="section__summary">
                I design and build scalable, high-performance systems that handle critical operations in banking and healthcare, with expertise in microservices, security, and enterprise integration.
              </p>
            </header>
            <div className="timeline">
              {experiences.map(experience => (
                <article className="timeline__item" key={experience.role}>
                  <header className="timeline__header">
                    <h3 className="timeline__role">{experience.role}</h3>
                    <span className="timeline__period">{experience.period}</span>
                  </header>
                  {experience.summary && (
                    <p className="timeline__summary">{experience.summary}</p>
                  )}
                  {experience.highlights?.length > 0 && (
                    <ul className="timeline__list">
                      {experience.highlights.map(highlight => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section
            className="section reveal"
            id="projects"
            data-animate
            data-section="projects"
          >
            <header className="section__header">
              <span className="section__eyebrow">Selected Projects</span>
              <h2 className="section__title">Building robust systems at scale</h2>
              <p className="section__summary">
                Key projects demonstrating full-stack engineering, cloud architecture, database optimization, and security implementation across major enterprises.
              </p>
            </header>
            <div className="project-grid">
              {projects.map(project => (
                <article className="project-card" key={project.title}>
                  <header>
                    <h3>{project.title}</h3>
                    <span>{project.year}</span>
                  </header>
                  <p>{project.summary}</p>
                  <div className="project-card__meta">
                    {project.meta.map(item => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            className="section reveal"
            id="writing"
            data-animate
            data-section="writing"
          >
            <header className="section__header">
              <span className="section__eyebrow">Writing</span>
              <h2 className="section__title">Notes from the field</h2>
              <p className="section__summary">
                Reflections on building trust with prototypes, running accessible critiques, and scaling research habits.
              </p>
            </header>
            <div className="writing-list">
              {writings.map(entry => (
                <article className="writing-item" key={entry.title}>
                  <h3>
                    <a href={entry.href} aria-label={`Read article "${entry.title}"`}>
                      {entry.title}
                    </a>
                  </h3>
                  <span>{entry.description}</span>
                </article>
              ))}
            </div>
          </section>

          <section
            className="section reveal"
            id="contact"
            data-animate
            data-section="contact"
          >
            <header className="section__header">
              <span className="section__eyebrow">Contact</span>
              <h2 className="section__title">Let’s build something transformative</h2>
              <p className="section__summary">
                Whether you need a design partner, an audit, or a prototyping sprint, I’d love to hear what you’re working on.
              </p>
            </header>
            <div className="contact__links">
              <a href="mailto:sayed.hudson@gmail.com">Email</a>
              <a href="https://www.linkedin.com/in/sayedli/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://github.com/Sayedli" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </section>

          <footer className="footer">
            <span>© {currentYear} Sayed Ali · Auburn, WA</span>
            <a href="mailto:sayed.hudson@gmail.com">sayed.hudson@gmail.com</a>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default IndexPage

export const Head = () => (
  <>
    <html lang="en" />
    <title>Sayed Ali – Software Engineer</title>
    <meta
      name="description"
      content="Sayed Ali's Portfolio – Software Engineer specializing in enterprise-scale financial and healthcare applications. Full-stack development with Java, Node.js, React, and cloud technologies."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="icon" type="image/png" href="/favicon.png" />
  </>
)
