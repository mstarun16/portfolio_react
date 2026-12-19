import { useCallback, useEffect, useRef, useState } from 'react'
import { DownloadOutlined, EyeOutlined, SendOutlined } from '@ant-design/icons'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import SocialLinks from '../components/SocialLinks'
import SkillCategoryCard from '../components/SkillCategoryCard'
import ProjectCard from '../components/ProjectCard'
import NotificationPopup from '../components/NotificationPopup'
import portfolioData from '../data/portfolioData.json'

const {
  personal,
  hero,
  about,
  socialLinks,
  resume,
  experiences,
  projects,
  education,
  skillCategories,
} = portfolioData

const resumeLink = resume.viewLink
const resumeDownloadLink = resume.downloadLink
const googleResumeDownloadLink = 'https://drive.google.com/uc?export=download&id=17nFKrwTQUF4XN5la3KZmRP2fYprya5cB'

function HighlightIcon({ type }) {
  if (type === 'frontend') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />
      </svg>
    )
  }

  if (type === 'testing') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="m7.5 12 2.2 2.2 6.8-6.8M12.5 18.5h5" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2ZM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14ZM5 13l.8 2.2L8 16l-2.2.8L5 19l-.8-2.2L2 16l2.2-.8L5 13Z" />
    </svg>
  )
}

function ProjectThumbnail({ type }) {
  if (type === 'expense') {
    return (
      <svg className="project-thumbnail-svg" viewBox="0 0 960 600" role="img" aria-label="Expense management dashboard preview">
        <rect width="960" height="600" fill="#1a1640" />
        <rect x="52" y="42" width="856" height="516" rx="24" fill="#fbfbff" />
        <rect x="52" y="42" width="856" height="74" rx="24" fill="#fff" />
        <circle cx="88" cy="79" r="14" fill="#7357d9" />
        <rect x="114" y="67" width="150" height="18" rx="9" fill="#25213f" />
        <rect x="84" y="140" width="792" height="104" rx="18" fill="#7559d9" />
        <text x="112" y="177" fill="#ddd8ff" fontFamily="Arial" fontSize="18">Available budget</text>
        <text x="112" y="218" fill="#fff" fontFamily="Arial" fontWeight="bold" fontSize="38">68,240</text>
        <rect x="84" y="268" width="508" height="250" rx="18" fill="#fff" stroke="#ebeaf3" />
        <rect x="116" y="430" width="38" height="68" rx="8" fill="#ded8f6" />
        <rect x="174" y="393" width="38" height="105" rx="8" fill="#b8aae9" />
        <rect x="232" y="412" width="38" height="86" rx="8" fill="#8d79df" />
        <rect x="290" y="363" width="38" height="135" rx="8" fill="#7559d9" />
        <rect x="348" y="386" width="38" height="112" rx="8" fill="#a18be6" />
        <rect x="406" y="350" width="38" height="148" rx="8" fill="#6044c5" />
        <rect x="616" y="268" width="260" height="250" rx="18" fill="#fff" stroke="#ebeaf3" />
        <circle cx="746" cy="402" r="66" fill="none" stroke="#eceaf5" strokeWidth="22" />
        <path d="M746 336a66 66 0 0 1 56 100" fill="none" stroke="#7559d9" strokeWidth="22" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg className="project-thumbnail-svg" viewBox="0 0 960 600" role="img" aria-label="Internet banking dashboard preview">
      <rect width="960" height="600" fill="#09182f" />
      <rect x="52" y="42" width="856" height="516" rx="24" fill="#f7f9fc" />
      <rect x="52" y="42" width="856" height="72" rx="24" fill="#fff" />
      <circle cx="88" cy="78" r="13" fill="#1d63e9" />
      <rect x="112" y="67" width="122" height="16" rx="8" fill="#17253d" />
      <rect x="84" y="138" width="190" height="390" rx="14" fill="#11284a" />
      <rect x="110" y="170" width="138" height="12" rx="6" fill="#78a7ff" />
      <rect x="302" y="138" width="574" height="390" rx="14" fill="#fff" />
      <rect x="330" y="198" width="235" height="112" rx="16" fill="#1d63e9" />
      <text x="354" y="232" fill="#fff" fontFamily="Arial" fontSize="18">Total balance</text>
      <text x="354" y="278" fill="#fff" fontFamily="Arial" fontWeight="bold" fontSize="38">2,48,560</text>
      <rect x="584" y="198" width="264" height="112" rx="16" fill="#edf3ff" />
      <rect x="330" y="334" width="518" height="54" rx="12" fill="#eef2f8" />
      <rect x="330" y="406" width="518" height="54" rx="12" fill="#eef2f8" />
      <circle cx="365" cy="361" r="18" fill="#78d0b1" />
      <circle cx="365" cy="433" r="18" fill="#f2b84b" />
    </svg>
  )
}

function Home() {
  const [openExperience, setOpenExperience] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)
  const [notification, setNotification] = useState(null)
  const [enquiryType, setEnquiryType] = useState('')
  const downloadInProgress = useRef(false)
  const pendingMail = useRef(null)
  const mailLaunched = useRef(false)
  const pageLostFocus = useRef(false)

  const showMailConfirmation = useCallback(() => {
    setNotification({
      type: 'mail',
      title: 'Did you send the email?',
      message: 'Confirm only if you sent the email from your mail application.',
      actions: [
        {
          label: 'Yes, I Sent',
          onClick: () => {
            sessionStorage.removeItem('portfolio-mail-launched')
            mailLaunched.current = false
            pageLostFocus.current = false
            setNotification({
              type: 'success',
              title: 'Message Sent Successfully!',
              message: 'Thank you for reaching out. Your message has been sent successfully.',
            })
          },
        },
        {
          label: 'Not yet',
          variant: 'secondary',
          onClick: () => setNotification(null),
        },
      ],
    })
  }, [])

  useEffect(() => {
    const awaitingConfirmation = sessionStorage.getItem('portfolio-mail-launched') === 'true'

    if (awaitingConfirmation) {
      mailLaunched.current = true
      showMailConfirmation()
    }

    const handleBlur = () => {
      if (mailLaunched.current) pageLostFocus.current = true
    }

    const handleFocus = () => {
      if (mailLaunched.current && pageLostFocus.current) {
        pageLostFocus.current = false
        showMailConfirmation()
      }
    }

    const handleVisibility = () => {
      if (document.hidden && mailLaunched.current) pageLostFocus.current = true
      if (!document.hidden && mailLaunched.current && pageLostFocus.current) {
        pageLostFocus.current = false
        showMailConfirmation()
      }
    }

    window.addEventListener('blur', handleBlur)
    window.addEventListener('focus', handleFocus)
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      window.removeEventListener('blur', handleBlur)
      window.removeEventListener('focus', handleFocus)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [showMailConfirmation])
  const updateGlow = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`)
  }

  const handleContactSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const subject = formData.get('subject')
    const message = formData.get('message')
    const countryCode = formData.get('countryCode')
    const contactNumber = formData.get('contactNumber')
    const preferredMethods = formData.getAll('preferredContact')
    const selectedEnquiry = formData.get('enquiryType')
    const otherEnquiry = formData.get('otherEnquiry')
    const enquiry = selectedEnquiry === 'Other' ? otherEnquiry : selectedEnquiry
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Contact Number: ${contactNumber ? `${countryCode} ${contactNumber}` : 'Not provided'}`,
      `Preferred Contact Method: ${preferredMethods.length ? preferredMethods.join(', ') : 'Not specified'}`,
      `Enquiry Type: ${enquiry}`,
      '',
      message,
    ].join('\n')
    pendingMail.current = {
      subject,
      body,
    }
    setNotification({
      type: 'mail',
      title: 'Navigating to Mail...',
      message: 'Your email details are ready. Continue to your default email app.',
      action: {
        label: 'OK',
        onClick: () => {
          if (!pendingMail.current) return
          mailLaunched.current = true
          pageLostFocus.current = false
          sessionStorage.setItem('portfolio-mail-launched', 'true')
          window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(pendingMail.current.subject)}&body=${encodeURIComponent(pendingMail.current.body)}`
          setNotification(null)
        },
      },
    })
  }

  const handleResumeDownload = async (event) => {
    event?.preventDefault()
    if (downloadInProgress.current) return

    downloadInProgress.current = true
    setNotification({
      type: 'loading',
      title: 'Downloading Resume...',
      message: 'Preparing your resume PDF.',
    })

    try {
      let response
      try {
        response = await fetch(googleResumeDownloadLink)
      } catch {
        response = null
      }

      const googleContentType = response?.headers.get('content-type') || ''
      if (!response?.ok || googleContentType.includes('text/html')) {
        response = await fetch(resumeDownloadLink)
      }
      if (!response.ok) throw new Error('Resume PDF request failed')

      const blob = await response.blob()
      if (!blob.size) throw new Error('Resume PDF is empty')

      const pdfBlob = new Blob([blob], { type: 'application/pdf' })
      const objectUrl = URL.createObjectURL(pdfBlob)
      const link = document.createElement('a')
      link.href = objectUrl
      link.download = 'M-S-Tarun-Resume.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500)

      downloadInProgress.current = false
      setNotification({
        type: 'success',
        title: 'Resume Downloaded Successfully!',
        message: 'Your resume has been downloaded successfully.',
      })
    } catch {
      downloadInProgress.current = false
      setNotification({
        type: 'error',
        title: 'Resume Download Failed',
        message: 'The resume could not be downloaded. Please try again.',
      })
    }
  }

  return (
    <div className="portfolio">
      <Header />

      <main>
        <section className="hero" id="home" onMouseMove={updateGlow}>
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>Hi, I'm <strong>{personal.name}</strong></h1>
              <p className="hero-headline">{hero.headline}</p>
              <p className="intro">{hero.introduction}</p>

              <div className="company">
                <span>Currently at</span>
                <div className="company-logos">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" alt="IBM" />
                  <span className="company-client">Client</span>
                  <img className="att-logo" src="https://cdn.simpleicons.org/atandt/009FDB" alt="AT&T" />
                </div>
              </div>

              <div className="hero-actions">
                <Button href="#experience"><EyeOutlined />View My Experience</Button>
                <Button variant="secondary" onClick={handleResumeDownload}><DownloadOutlined />Download Resume</Button>
              </div>

              <SocialLinks links={socialLinks} />
            </div>
            <div className="hero-profile">
              <img src="/tarun-profile-new.png" alt="M S Tarun" />
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-heading">
            <p className="eyebrow">About me</p>
            <h2>Technology enthusiast & quality-driven builder.</h2>
          </div>
          <div className="about-copy">
            {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          <div className="highlight-grid">
            {about.highlights.map((highlight) => (
              <article className="highlight-card" key={highlight.title}>
                <div className="highlight-icon"><HighlightIcon type={highlight.type} /></div>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="experience" id="experience">
          <div className="experience-heading">
            <p className="eyebrow">Professional experience</p>
            <h2>My career journey</h2>
            <p>Building digital experiences and ensuring software quality across client engagements.</p>
          </div>

          <div className="timeline">
            {experiences.map((experience, index) => {
              const isOpen = openExperience === experience.id
              return (
                <article className={`timeline-entry ${isOpen ? 'open' : ''}`} key={experience.id}>
                  <div className="timeline-marker">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="experience-card">
                    <div className="experience-card-top">
                      <div className="experience-brand-logos">
                        <div className="experience-logo">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" alt="IBM" />
                        </div>
                        <div className="experience-att">
                          <img src="https://cdn.simpleicons.org/atandt/009FDB" alt="AT&T" />
                          <span>AT&amp;T</span>
                        </div>
                      </div>
                      <div className="experience-title">
                        <p className="experience-date">{experience.date}</p>
                        <h3>{experience.role}</h3>
                        <p>{experience.company}</p>
                      </div>
                      {experience.current && <span className="current-pill">Current</span>}
                    </div>

                    <div className="project-info">
                      <span>Project</span>
                      <strong>{experience.project}</strong>
                    </div>

                    <button
                      className="responsibility-toggle"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${experience.id}-responsibilities`}
                      onClick={() => setOpenExperience(isOpen ? '' : experience.id)}
                    >
                      <span>{isOpen ? 'Hide responsibilities' : 'View responsibilities'}</span>
                      <b aria-hidden="true">{isOpen ? '−' : '+'}</b>
                    </button>

                    <div className="responsibilities" id={`${experience.id}-responsibilities`} hidden={!isOpen}>
                      <ul>
                        {experience.responsibilities.map((responsibility) => (
                          <li key={responsibility}>{responsibility}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="technology-list" aria-label="Technologies">
                      {experience.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="work" id="projects">
          <SectionHeading eyebrow="Featured portfolio" title="Mini Projects" />
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                thumbnail={<ProjectThumbnail type={project.thumbnail} />}
                onView={setSelectedProject}
              />
            ))}
          </div>
        </section>

        {selectedProject && (
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={() => setSelectedProject(null)}>
            <div className="project-modal-content" onClick={(event) => event.stopPropagation()}>
              <button className="project-modal-close" type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)}>×</button>
              <ProjectThumbnail type={selectedProject.thumbnail} />
              <div>
                <p className="eyebrow">Project overview</p>
                <h2 id="project-modal-title">{selectedProject.title}</h2>
                <p>{selectedProject.description}</p>
                <div className="project-technologies">
                  {selectedProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>
            </div>
          </div>
        )}

        <section className="technical-skills" id="skills">
          <div className="skills-heading">
            <p className="eyebrow">Technical expertise</p>
            <h2>Skills Dashboard</h2>
            <p>A focused toolkit across development, quality engineering, developer productivity, and AI-assisted work.</p>
          </div>

          <div className="skill-category-grid">
            {skillCategories.map((category) => (
              <SkillCategoryCard category={category} key={category.title} />
            ))}
          </div>
        </section>

        <section className="education-section" id="education">
          <div className="education-heading">
            <p className="eyebrow">Academic background</p>
            <h2>Education</h2>
          </div>
          <div className="education-grid">
            {education.map((item) => (
              <article className="education-item" key={`${item.degree}-${item.period}`}>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
                <span>{item.result} · {item.period}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="resume" id="resume">
          <div className="resume-heading">
            <p className="eyebrow">Resume</p>
            <h2>My Professional Resume</h2>
            <p>Explore my professional journey, technical expertise, project experience, and career achievements.</p>
          </div>

          <a
            className="resume-preview"
            href={resumeLink}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${personal.name} professional resume`}
          >
            <div className="resume-preview-top">
              <span>Professional resume</span>
              <b>PDF ↗</b>
            </div>
            <div className="resume-preview-person">
              <strong>{personal.name}</strong>
              <p>{personal.title}</p>
            </div>
            <div className="resume-preview-lines" aria-hidden="true">
              <i /><i /><i /><i />
            </div>
          </a>

          <div className="resume-actions">
            <Button href={resumeLink} target="_blank" rel="noreferrer"><EyeOutlined />View Resume</Button>
            <Button variant="secondary" onClick={handleResumeDownload}><DownloadOutlined />Download Resume</Button>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-heading">
            <p className="eyebrow">Get in touch</p>
            <h2>Let's Connect</h2>
            <p>
              I'm always interested in connecting with professionals, exploring new opportunities,
              and discussing technology, development, and software testing.
            </p>
          </div>

          <div className="contact-layout">
            <div className="contact-details">
              <div className="contact-detail">
                <span>Email</span>
                <a href={`mailto:${personal.email}`}>{personal.email}</a>
              </div>
              <div className="contact-detail">
                <span>Phone / Whatsapp</span>
                <a href={personal.phoneHref}>{personal.phone}</a>
              </div>

              <SocialLinks links={socialLinks} className="contact-socials" />
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-row">
                <label>
                  Name
                  <input type="text" name="name" required placeholder="Your name" />
                </label>
                <label>
                  Email
                  <input type="email" name="email" required placeholder="your@email.com" />
                </label>
              </div>
              <div className="form-row contact-number-row">
                <label>
                  Contact Number (Optional)
                  <div className="phone-input">
                    <select name="countryCode" aria-label="Country code">
                      <option value="+91">+91</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                      <option value="+61">+61</option>
                      <option value="+971">+971</option>
                    </select>
                    <input type="tel" name="contactNumber" inputMode="tel" placeholder="Phone number" />
                  </div>
                </label>
                <fieldset className="preferred-contact">
                  <legend>Preferred Contact Method</legend>
                  <label><input type="checkbox" name="preferredContact" value="Email" /> Email</label>
                  <label><input type="checkbox" name="preferredContact" value="Phone" /> Phone</label>
                  <label><input type="checkbox" name="preferredContact" value="WhatsApp" /> WhatsApp</label>
                </fieldset>
              </div>
              <label>
                Enquiry Type
                <select
                  name="enquiryType"
                  required
                  value={enquiryType}
                  onChange={(event) => setEnquiryType(event.target.value)}
                >
                  <option value="" disabled>Select Enquiry Type</option>
                  <option value="Job Opportunity">Job Opportunity</option>
                  <option value="Freelance Project">Freelance Project</option>
                  <option value="Website Development">Website Development</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Other">Other</option>
                </select>
              </label>
              {enquiryType === 'Other' && (
                <label>
                  Other Enquiry
                  <input type="text" name="otherEnquiry" required placeholder="Please specify your enquiry type" />
                </label>
              )}
              <label>
                Subject
                <input type="text" name="subject" required placeholder="How can I help?" />
              </label>
              <label>
                Message
                <textarea name="message" required rows="5" placeholder="Write your message..." />
              </label>
              <Button type="submit"><SendOutlined />Send Message</Button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
      <NotificationPopup notification={notification} onClose={() => setNotification(null)} />
    </div>
  )
}

export default Home
