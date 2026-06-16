function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* =========================
          NAVBAR SECTION START
      ========================= */}
      <nav className="fixed top-0 w-full bg-slate-950/90 backdrop-blur border-b border-slate-800 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-400">ROMAN</h1>

          <div className="hidden md:flex gap-6 text-sm text-slate-300">
            <a href="#home" className="hover:text-cyan-400">Home</a>
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#projects" className="hover:text-cyan-400">Projects</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </div>
        </div>
      </nav>
      {/* =========================
          NAVBAR SECTION END
      ========================= */}


{/* =========================
    HERO SECTION START
========================= */}

<section id="home" className="pt-32 pb-24 px-6 bg-slate-950">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

    <div>
      <p className="text-cyan-400 font-semibold mb-4">
        Graphic Designer • Digital Marketer • Web Developer
      </p>

      <h1 className="text-4xl md:text-6xl font-bold leading-tight">
        Hi, I’m <span className="text-cyan-400">Roman</span>
      </h1>

      <h2 className="text-2xl md:text-4xl font-bold mt-4">
        I create designs, websites & digital growth solutions.
      </h2>

      <p className="text-slate-400 mt-6 leading-8 max-w-xl">
        I help businesses build professional brand identity, engaging social
        media content, high-converting marketing campaigns, and modern websites.
      </p>

      <div className="flex gap-4 mt-8 flex-wrap">
        <a href="#projects" className="bg-cyan-400 text-slate-950 px-6 py-3 rounded-lg font-bold">
          View Projects
        </a>

        <a href="/cv.pdf" download className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-lg font-bold">
          Download CV
        </a>

        <a href="https://www.fiverr.com/sellers/roman_graphic_s/" target="_blank" rel="noreferrer" className="bg-green-500 px-6 py-3 rounded-lg font-bold">
          Hire Me
        </a>
      </div>
    </div>

    <div className="flex justify-center">
      <div className="relative">
        <div className="absolute -inset-4 bg-cyan-400/20 rounded-3xl blur-2xl"></div>

        <img
          src="/roman.png"
          alt="Md Abdullah Al Roman"
          className="relative w-80 h-[420px] object-cover rounded-3xl border border-slate-700 shadow-2xl"
        />
      </div>
    </div>

  </div>
</section>

{/* =========================
    HERO SECTION END
========================= */}


      {/* =========================
STATS SECTION START
========================= */}

<section className="max-w-6xl mx-auto px-6 py-10">
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

{/* Experience */}
<div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
  <h3 className="text-3xl font-bold text-cyan-400">5+</h3>
  <p className="text-slate-400 mt-2">Years Experience</p>
</div>

{/* Design Works */}
<div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
  <h3 className="text-3xl font-bold text-cyan-400">100+</h3>
  <p className="text-slate-400 mt-2">Design Projects</p>
</div>

{/* Web Projects */}
<div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
  <h3 className="text-3xl font-bold text-cyan-400">10+</h3>
  <p className="text-slate-400 mt-2">Web Projects</p>
</div>

{/* Live Websites */}
<div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
  <h3 className="text-3xl font-bold text-cyan-400">7+</h3>
  <p className="text-slate-400 mt-2">Live Websites</p>
</div>


  </div>
</section>

{/* =========================
STATS SECTION END
========================= */}

{/* =========================
ABOUT SECTION START
========================= */}

<section id="about" className="max-w-6xl mx-auto px-6 py-20">

  <h2 className="text-4xl font-bold text-cyan-400 mb-8">
    About Me
  </h2>

  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">


<p className="text-slate-300 leading-8">
  Hello, I'm Md Abdullah Al Roman. I am a passionate Graphic Designer,
  Digital Marketer, and Web Developer with a strong background in
  technology, branding, business growth, and creative problem solving.
</p>

<p className="text-slate-300 leading-8 mt-6">
  I have professional experience working with Bancoff Limited,
  Cartify BD, FiroTech, Fiverr clients, and multiple international
  businesses. My expertise includes digital marketing, graphic design,
  branding, social media management, website development, and client
  communication.
</p>

<p className="text-slate-300 leading-8 mt-6">
  My goal is to help businesses grow through creative design,
  technology, and modern digital solutions while continuously
  improving my skills and knowledge.
</p>


  </div>

</section>

{/* =========================
ABOUT SECTION END
========================= */}
{/* =========================
    SERVICES SECTION START
========================= */}
<section className="max-w-6xl mx-auto px-6 py-20">
  <h2 className="text-4xl font-bold text-cyan-400 mb-3">
    What I Do
  </h2>

  <p className="text-slate-400 mb-10">
    I provide creative, marketing, and technical solutions for modern businesses.
  </p>

  <div className="grid md:grid-cols-3 gap-6">
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-3xl p-8 hover:-translate-y-2 transition">
      <h3 className="text-2xl font-bold mb-4">🎨 Graphic Design</h3>
      <p className="text-slate-400">
        Branding, posters, social media creatives, banners, thumbnails, and marketing visuals.
      </p>
    </div>

    <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-3xl p-8 hover:-translate-y-2 transition">
      <h3 className="text-2xl font-bold mb-4">📈 Digital Marketing</h3>
      <p className="text-slate-400">
        Social media marketing, lead generation, campaign planning, and online growth strategy.
      </p>
    </div>

    <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-3xl p-8 hover:-translate-y-2 transition">
      <h3 className="text-2xl font-bold mb-4">💻 Web Development</h3>
      <p className="text-slate-400">
        Business websites, landing pages, portfolio sites, and modern web solutions.
      </p>
    </div>
  </div>
</section>
{/* =========================
    SERVICES SECTION END
========================= */}
{/* =========================
SKILLS SECTION START
========================= */}

<section id="skills" className="max-w-6xl mx-auto px-6 py-20">

  <h2 className="text-4xl font-bold text-cyan-400 mb-8">
    Skills & Tools
  </h2>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">


{/* Graphic Design Skills */}

<div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
  <h3 className="text-2xl font-bold mb-4">Graphic Design</h3>
  <div className="flex flex-wrap gap-3">
    <span className="bg-slate-800 px-4 py-2 rounded-full">Adobe Photoshop</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Adobe Illustrator</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Canva</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Branding</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Poster Design</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Social Media Design</span>
  </div>
</div>

{/* Digital Marketing Skills */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
  <h3 className="text-2xl font-bold mb-4">Digital Marketing</h3>
  <div className="flex flex-wrap gap-3">
    <span className="bg-slate-800 px-4 py-2 rounded-full">Social Media Marketing</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Lead Generation</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Campaign Management</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Content Creation</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Client Communication</span>
  </div>
</div>

{/* Web Development Skills */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
  <h3 className="text-2xl font-bold mb-4">Web Development</h3>
  <div className="flex flex-wrap gap-3">
    <span className="bg-slate-800 px-4 py-2 rounded-full">HTML5</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">CSS3</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">JavaScript</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">React</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">ASP.NET Core</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Django</span>
  </div>
</div>

{/* UI UX Tools */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
  <h3 className="text-2xl font-bold mb-4">UI/UX Tools</h3>
  <div className="flex flex-wrap gap-3">
    <span className="bg-slate-800 px-4 py-2 rounded-full">Figma</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Adobe XD</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Sketch</span>
  </div>
</div>

{/* Programming Languages */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
  <h3 className="text-2xl font-bold mb-4">Programming</h3>
  <div className="flex flex-wrap gap-3">
    <span className="bg-slate-800 px-4 py-2 rounded-full">C</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">C++</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">C#</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">PHP</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Python</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Java</span>
  </div>
</div>

{/* Professional Soft Skills */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
  <h3 className="text-2xl font-bold mb-4">Soft Skills</h3>
  <div className="flex flex-wrap gap-3">
    <span className="bg-slate-800 px-4 py-2 rounded-full">Problem Solving</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Teamwork</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Project Management</span>
    <span className="bg-slate-800 px-4 py-2 rounded-full">Work Under Pressure</span>
  </div>
</div>

  </div>

</section>

{/* =========================
SKILLS SECTION END
========================= */}
{/* =========================
    WHY CHOOSE ME SECTION START
========================= */}

<section className="max-w-6xl mx-auto px-6 py-20">
  <h2 className="text-4xl font-bold text-cyan-400 mb-8">
    Why Choose Me
  </h2>

  <div className="grid md:grid-cols-3 gap-6">
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400 transition">
      <h3 className="text-2xl font-bold mb-4">Creative Design</h3>
      <p className="text-slate-400">
        I create clean, modern, and business-focused visual designs.
      </p>
    </div>

    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400 transition">
      <h3 className="text-2xl font-bold mb-4">Marketing Mindset</h3>
      <p className="text-slate-400">
        I design with audience, branding, and conversion in mind.
      </p>
    </div>

    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400 transition">
      <h3 className="text-2xl font-bold mb-4">Fast Delivery</h3>
      <p className="text-slate-400">
        I focus on quality work, clear communication, and timely delivery.
      </p>
    </div>
  </div>
</section>

{/* =========================
    WHY CHOOSE ME SECTION END
========================= */}
{/* =========================
PROJECTS SECTION START
========================= */}

<section id="projects" className="max-w-6xl mx-auto px-6 py-20">

  <h2 className="text-4xl font-bold text-cyan-400 mb-8">
    Featured Projects
  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">


{/* Bancoff */}
<a
  href="https://bancoff.com/"
  target="_blank"
  rel="noreferrer"
  className="bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:border-cyan-500 transition"
>
  <h3 className="text-2xl font-bold">Bancoff</h3>
  <p className="text-slate-400 mt-3">
    Executive Graphic Design & Digital Marketing Project.
  </p>
  <p className="text-cyan-400 mt-4">
    View Website →
  </p>
</a>

{/* Cartify BD */}
<a
  href="https://cartify.com.bd/"
  target="_blank"
  rel="noreferrer"
  className="bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:border-cyan-500 transition"
>
  <h3 className="text-2xl font-bold">Cartify BD</h3>
  <p className="text-slate-400 mt-3">
    E-commerce Platform & Digital Marketing.
  </p>
  <p className="text-cyan-400 mt-4">
    View Website →
  </p>
</a>

{/* 365 Shopping BD */}
<a
  href="https://www.365shoppingbd.com/"
  target="_blank"
  rel="noreferrer"
  className="bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:border-cyan-500 transition"
>
  <h3 className="text-2xl font-bold">365 Shopping BD</h3>
  <p className="text-slate-400 mt-3">
    Online Shopping & Retail Website.
  </p>
  <p className="text-cyan-400 mt-4">
    View Website →
  </p>
</a>

{/* Envisio Partners */}
<a
  href="https://envisiopartners.com/landing/"
  target="_blank"
  rel="noreferrer"
  className="bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:border-cyan-500 transition"
>
  <h3 className="text-2xl font-bold">Envisio Partners</h3>
  <p className="text-slate-400 mt-3">
    Professional Business Landing Page.
  </p>
  <p className="text-cyan-400 mt-4">
    View Website →
  </p>
</a>

{/* Acquira Ventures */}
<a
  href="https://acquiraventures.com/"
  target="_blank"
  rel="noreferrer"
  className="bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:border-cyan-500 transition"
>
  <h3 className="text-2xl font-bold">Acquira Ventures</h3>
  <p className="text-slate-400 mt-3">
    Corporate Business Website.
  </p>
  <p className="text-cyan-400 mt-4">
    View Website →
  </p>
</a>

{/* Blazin Amazin Kids */}
<a
  href="https://blazinamazinkids.com/"
  target="_blank"
  rel="noreferrer"
  className="bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:border-cyan-500 transition"
>
  <h3 className="text-2xl font-bold">Blazin Amazin Kids</h3>
  <p className="text-slate-400 mt-3">
    Kids Brand & Product Website.
  </p>
  <p className="text-cyan-400 mt-4">
    View Website →
  </p>
</a>

  </div>

</section>

{/* =========================
PROJECTS SECTION END
========================= */}
{/* =========================
EXPERIENCE SECTION START
========================= */}

<section id="experience" className="max-w-6xl mx-auto px-6 py-20">

  <h2 className="text-4xl font-bold text-cyan-400 mb-8">
    Work Experience
  </h2>

  <div className="space-y-6">


{/* Bancoff Limited */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
  <div className="flex flex-col md:flex-row md:justify-between">
    <div>
      <h3 className="text-2xl font-bold">
        Executive Graphic Design & Digital Marketing
      </h3>
      <p className="text-cyan-400 mt-2">
        Bancoff Limited
      </p>
    </div>

    <div className="text-slate-400 mt-3 md:mt-0">
      June 2025 - Present
    </div>
  </div>

  <p className="text-slate-300 mt-5 leading-8">
    Managing lead generation, digital marketing campaigns,
    creative content creation, client communication,
    promotional activities, and branding strategies.
  </p>
</div>

{/* FiroTech */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
  <div className="flex flex-col md:flex-row md:justify-between">
    <div>
      <h3 className="text-2xl font-bold">
        Software Developer Intern
      </h3>
      <p className="text-cyan-400 mt-2">
        FiroTech
      </p>
    </div>

    <div className="text-slate-400 mt-3 md:mt-0">
      Jan 2025 - May 2025
    </div>
  </div>

  <p className="text-slate-300 mt-5 leading-8">
    Worked on Billing Software and Inventory Management
    System using ASP.NET Core and related technologies.
  </p>
</div>

{/* Cartify BD */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
  <div className="flex flex-col md:flex-row md:justify-between">
    <div>
      <h3 className="text-2xl font-bold">
        Graphic Designer & Social Media Manager
      </h3>
      <p className="text-cyan-400 mt-2">
        Cartify BD
      </p>
    </div>

    <div className="text-slate-400 mt-3 md:mt-0">
      Dec 2023 - Jan 2025
    </div>
  </div>

  <p className="text-slate-300 mt-5 leading-8">
    Managed social media content, advertising campaigns,
    client communication, visual branding, and marketing
    activities.
  </p>
</div>

{/* Fiverr */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
  <div className="flex flex-col md:flex-row md:justify-between">
    <div>
      <h3 className="text-2xl font-bold">
        Graphic Designer & Web Developer
      </h3>
      <p className="text-cyan-400 mt-2">
        Fiverr Freelancer
      </p>
    </div>

    <div className="text-slate-400 mt-3 md:mt-0">
      Jan 2021 - Present
    </div>
  </div>

  <p className="text-slate-300 mt-5 leading-8">
    Providing Graphic Design, Website Development,
    Branding, and Digital Marketing services for
    international clients.
  </p>
</div>


  </div>

</section>

{/* =========================
EXPERIENCE SECTION END
========================= */}
{/* =========================
EDUCATION SECTION START
========================= */}

<section id="education" className="max-w-6xl mx-auto px-6 py-20">

  <h2 className="text-4xl font-bold text-cyan-400 mb-8">
    Education
  </h2>

  <div className="space-y-6">


{/* Bachelor Degree */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
  <h3 className="text-2xl font-bold">
    B.Sc. in Computer Science & Engineering
  </h3>

  <p className="text-cyan-400 mt-2">
    IUBAT - International University of Business Agriculture and Technology
  </p>

  <p className="text-slate-400 mt-3">
    2021 - 2025 | CGPA: 3.22
  </p>
</div>

{/* HSC */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
  <h3 className="text-2xl font-bold">
    Higher Secondary Certificate (HSC)
  </h3>

  <p className="text-cyan-400 mt-2">
    Dinajpur Government College
  </p>

  <p className="text-slate-400 mt-3">
    GPA: 5.00
  </p>
</div>

{/* SSC */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
  <h3 className="text-2xl font-bold">
    Secondary School Certificate (SSC)
  </h3>

  <p className="text-cyan-400 mt-2">
    R.B. Government High School, Joypurhat
  </p>

  <p className="text-slate-400 mt-3">
    GPA: 5.00
  </p>
</div>


  </div>

</section>

{/* =========================
EDUCATION SECTION END
========================= */}

{/* =========================
CERTIFICATION SECTION START
========================= */}

<section id="certification" className="max-w-6xl mx-auto px-6 py-20">

  <h2 className="text-4xl font-bold text-cyan-400 mb-8">
    Certifications & Expertise
  </h2>

  <div className="grid md:grid-cols-3 gap-6">


{/* Certification 1 */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
  <h3 className="text-xl font-bold">
    Graphic Design
  </h3>

  <p className="text-slate-400 mt-4">
    Professional experience in branding,
    social media design, marketing creatives,
    and visual communication.
  </p>
</div>

{/* Certification 2 */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
  <h3 className="text-xl font-bold">
    Digital Marketing
  </h3>

  <p className="text-slate-400 mt-4">
    Lead generation, campaign management,
    content strategy, and online growth.
  </p>
</div>

{/* Certification 3 */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
  <h3 className="text-xl font-bold">
    Web Development
  </h3>

  <p className="text-slate-400 mt-4">
    Website development using modern tools,
    frameworks, and business-focused solutions.
  </p>
</div>


  </div>

</section>

{/* =========================
CERTIFICATION SECTION END
========================= */}
{/* =========================
CONTACT SECTION START
========================= */}

<section id="contact" className="max-w-6xl mx-auto px-6 py-20">

  <h2 className="text-4xl font-bold text-cyan-400 mb-8">
    Contact Me
  </h2>

  <div className="grid md:grid-cols-2 gap-8">


{/* Contact Information */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

  <h3 className="text-2xl font-bold mb-6">
    Let's Work Together
  </h3>

  <div className="space-y-4 text-slate-300">

    <p>
      📧 Email: abdullahalroman003@gmail.com
    </p>

    <p>
      📱 WhatsApp: +880 1732808547
    </p>

    <p>
      💻 GitHub: Abdullah-Al-Roman
    </p>

    <p>
      💼 LinkedIn: Md Abdullah Al Roman
    </p>

  </div>

  {/* Social Buttons */}
  <div className="flex flex-wrap gap-3 mt-8">

    <a
      href="https://wa.me/8801732808547"
      target="_blank"
      rel="noreferrer"
      className="bg-green-500 px-5 py-3 rounded-xl font-bold"
    >
      WhatsApp
    </a>

    <a
      href="https://www.facebook.com/md.abdullah.al.roman.O3/"
      target="_blank"
      rel="noreferrer"
      className="bg-blue-600 px-5 py-3 rounded-xl font-bold"
    >
      Facebook
    </a>

    <a
      href="https://www.linkedin.com/in/md-abdullah-al-roman-593a68210/"
      target="_blank"
      rel="noreferrer"
      className="bg-sky-600 px-5 py-3 rounded-xl font-bold"
    >
      LinkedIn
    </a>

    <a
      href="https://www.fiverr.com/sellers/roman_graphic_s/"
      target="_blank"
      rel="noreferrer"
      className="bg-emerald-600 px-5 py-3 rounded-xl font-bold"
    >
      Fiverr
    </a>

  </div>

</div>

{/* Contact Form */}
<div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

  <h3 className="text-2xl font-bold mb-6">
    Send a Message
  </h3>

  <form className="space-y-4">

    <input
      type="text"
      placeholder="Your Name"
      className="w-full p-4 rounded-xl bg-slate-800 outline-none"
    />

    <input
      type="email"
      placeholder="Your Email"
      className="w-full p-4 rounded-xl bg-slate-800 outline-none"
    />

    <textarea
      placeholder="Your Message"
      rows="5"
      className="w-full p-4 rounded-xl bg-slate-800 outline-none"
    ></textarea>

    <button
      type="button"
      className="bg-cyan-500 text-slate-950 px-6 py-3 rounded-xl font-bold"
    >
      Send Message
    </button>

  </form>

</div>


  </div>

</section>

{/* =========================
CONTACT SECTION END
========================= */}

{/* =========================
FOOTER SECTION START
========================= */}

<footer className="border-t border-slate-800 mt-20">

  <div className="max-w-6xl mx-auto px-6 py-8 text-center">


<h3 className="text-xl font-bold text-cyan-400">
  Md Abdullah Al Roman
</h3>

<p className="text-slate-400 mt-3">
  Executive Graphic Designer | Digital Marketer | Web Developer
</p>

<p className="text-slate-500 mt-6">
  © 2025 Md Abdullah Al Roman. All Rights Reserved.
</p>


  </div>

</footer>

{/* =========================
FOOTER SECTION END
========================= */}

    </div>
  );
  
}

export default App;