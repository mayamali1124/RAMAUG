
import React, { useState } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import { products } from './data/products.js';

const SITE = {
  phone: (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <a href="tel:+917691020666">+91 76910 20666</a>
      <a href="tel:+917691020777">+91 76910 20777</a>
      <a href="tel:+917691020888">+91 76910 20888</a>
    </div>
  ),

  phoneDigits: "917691020666",

  email: (
    <a href="mailto:ramaugllp8@gmail.com">
      ramaugllp8@gmail.com
    </a>
  ),

  emailAddress: "ramaugllp8@gmail.com",

  location: "Nimbahera, Rajasthan, India",

  mapUrl:
    "https://www.google.com/maps/place/Monkey+Gold+spices+And+Sheth+Shree+Trading+company/@24.5991127,74.6582779,1025m/data=!3m2!1e3!4b1!4m6!3m5!1s0x396617efb68fbd2d:0x47facd598d1810cb!8m2!3d24.5991078!4d74.6608528!16s%2Fg%2F11_0g7fflh?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",

  whatsappDigits: "917691020666",
};

const process = [
  ['🌾', 'Sourcing', 'Selected raw materials'],
  ['🧹', 'Cleaning', 'Sorting and cleaning'],
  ['⚙️', 'Processing', 'Careful, hygienic handling'],
  ['🔬', 'Quality Checks', 'Product-focused inspection'],
  ['📦', 'Packing', 'Protected and ready to supply']
];

function Photo({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div className={`photo-placeholder ${className}`}>
      <span>📷</span>
      <b>{alt}</b>
      <small>Add photo: {src.replace('/images/', '')}</small>
    </div>
  ) : (
    <img
      className={className}
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <Link className="brand" to="/">
        <img
          src="/images/logo.png"
          alt="RAMAYUG BHARAT LLP"
          className="site-logo"
        />
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        ☰
      </button>

      <nav
        className={open ? 'nav open' : 'nav'}
        onClick={() => setOpen(false)}
      >
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/process">Our Process</NavLink>
        <NavLink to="/quality">Quality</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <Link className="header-cta" to="/contact">
        ✉ Enquiry
      </Link>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
        <Link className="brand footer-brand" to="/">
    <img
      src="/images/logo.png"
      alt="RAMAYUG BHARAT LLP"
      className="site-logo"
    />
  </Link>

      <p>Quality spices. Trusted partnerships. A taste of India.</p>

      <div className="footer-links">
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
        <Link to="/quality">Quality</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="footer-contact">
        <a href={`tel:${SITE.phoneDigits}`}>☎ {SITE.phone}</a>
        <a href={`mailto:${SITE.email}`}>✉ {SITE.email}</a>

        <a
          href={SITE.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          📍 {SITE.location} — Google Maps
        </a>
      </div>

      <small>
        © {new Date().getFullYear()} RAMAYUG BHARAT LLP.
        All rights reserved.
      </small>
    </footer>
  );
}

function ProductCard({ p }) {
  return (
    <article className="product-card" id={p.id}>
      <Link to={`/products#${p.id}`} className="product-image">
        <Photo src={p.image} alt={p.name} />
      </Link>

      <div className="product-info">
        <small>{p.category}</small>
        <h3>{p.name}</h3>
        <p>{p.desc}</p>
        <Link className="text-link" to="/contact">
          Ask about this product →
        </Link>
      </div>
    </article>
  );
}

function ProductSlider({ items }) {
  const [index, setIndex] = useState(0);

  const visible = items.length ? items[index % items.length] : null;

  if (!visible) return null;

  const previous = () =>
    setIndex((index - 1 + items.length) % items.length);

  const next = () => setIndex((index + 1) % items.length);

  return (
    <div className="product-slider">
      <button
        className="slider-arrow"
        onClick={previous}
        aria-label="Previous product"
      >
        ‹
      </button>

      <div className="slider-current">
        <ProductCard p={visible} />

        <div className="slider-dots">
          {items.map((p, i) => (
            <button
              key={p.id}
              className={i === index ? 'active' : ''}
              onClick={() => setIndex(i)}
              aria-label={`Show ${p.name}`}
            />
          ))}
        </div>
      </div>

      <button
        className="slider-arrow"
        onClick={next}
        aria-label="Next product"
      >
        ›
      </button>
    </div>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <Photo
          src="/images/hero-spices.jpg"
          alt="Indian spices hero banner"
          className="hero-photo"
        />

        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">
            THE TASTE OF INDIA · QUALITY-FOCUSED SUPPLY
          </p>

          <h1>
            Pure & Natural
            <br />
            <span>Indian Spices</span>
          </h1>

          <h3>Farm Fresh · Carefully Processed · Premium Taste</h3>

          <p>
            Bringing authentic flavour and dependable product quality
            to homes, retailers and business partners.
          </p>

          <div className="hero-actions">
            <Link className="btn btn-gold" to="/products">
              Explore Products →
            </Link>

            <Link className="btn btn-outline" to="/contact">
              Business Enquiry
            </Link>
          </div>
        </div>
      </section>

      <section className="promise-strip">
        <div>🌱 <b>Thoughtful<br />Sourcing</b></div>
        <div>🛡️ <b>Careful Processing<br />& Handling</b></div>
        <div>🏭 <b>Manufacturing<br />Expertise</b></div>
        <div>📦 <b>Retail & Bulk<br />Supply</b></div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">OUR PRODUCT RANGE</p>
          <h2>Flavour for Every <span>Kitchen</span></h2>
          <p>Spices and a growing range of food and FMCG products.</p>
        </div>

        <div className="product-grid desktop-featured">
          {products.filter(p => p.featured).slice(0, 3).map(p => (
            <ProductCard p={p} key={p.id} />
          ))}
        </div>

        <div className="mobile-featured">
          <ProductSlider items={products.filter(p => p.featured)} />
        </div>

        <div className="center">
          <Link className="btn btn-green" to="/products">
            View All Products →
          </Link>
        </div>
      </section>

      <section className="home-about">
        <Photo
          src="/images/company.png"
          alt="Company or manufacturing facility"
        />

        <div>
          <p className="eyebrow">ABOUT RAMAYUG</p>

          <h2>
            Good ingredients.
            <br />
            <span>Great relationships.</span>
          </h2>

          <p>
            We focus on spices and food products with an emphasis
            on thoughtful sourcing, careful processing and dependable
            business supply.
          </p>

          <Link className="btn btn-green" to="/about">
            Know More →
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">FROM SOURCE TO SUPPLY</p>
          <h2>Our <span>Process</span></h2>
        </div>

        <div className="process-grid">
          {process.map(([icon, title, desc]) => (
            <div className="process-step" key={title}>
              <div className="process-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>

        <div className="center">
          <Link className="text-link" to="/process">
            Explore our process →
          </Link>
        </div>
      </section>

      <ContactCta />
    </>
  );
}


function PageHero({ kicker, title, subtitle, image }) {
  return (
    <section className="hero page-banner">
      <Photo
        src={image}
        alt={title}
        className="hero-photo"
      />

      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="eyebrow">{kicker}</p>

        <h1>{title}</h1>

        <h3>{subtitle}</h3>
      </div>
    </section>
  );
}


function About() {
  return (
    <>
      <PageHero
        kicker="WHO WE ARE"
        title="About RAMAYUG"
        subtitle="Building dependable product supply and long-term retail partnerships."
        image="/images/about-banner.jpg"
      />

      <section className="section split home-about">
        <Photo
          src="/images/company.png"
          alt="Company building or facility"
        />

        <div>
          <p className="eyebrow">OUR COMPANY</p>

          <h2>
            Building Strong Businesses.
            <br />
            <span>Creating Lasting Partnerships.</span>
          </h2>
           
          <p>
         <b>RAMAUG BHARAT LLP</b> is an FMCG business focused on building strong, reliable, and long-term partnerships with established MARTs and Supermarkets.

We understand that every successful retail business is built on years of hard work, customer relationships, and trust. Our approach is to support this foundation through a wide range of FMCG products, a commitment to quality, and a business model focused on mutual growth.

At RAMAUG, we believe that a strong partnership goes beyond product supply. It is about understanding our partners' business needs, supporting their market presence, and working together towards sustainable success.

We aim to create a business network where our partners can strengthen their identity, serve their customers better, and grow with confidence in an evolving retail market.
          </p>
         
         <h3>OUR MISSION</h3>
         <h4>Strengthening Retail Through Reliable Partnerships</h4>
          <p>
            Our mission is to support established retail businesses with quality-focused FMCG products, dependable business relationships, and a collaborative approach that encourages long-term growth.
          </p>
            
             
         <h3>OUR VISION</h3>
         <h4>Growing Together. Building a Stronger Retail Future.</h4>
          <p>
           Our vision is to develop a strong and trusted FMCG network where our partners can build their businesses with confidence, maintain their customer relationships, and establish a stronger position in the competitive retail market.
          </p>


           <h3>WHY RAMAUG</h3>
           <ul className="company-points">
  <li>A wide and expanding range of FMCG products</li>
  <li>A business approach focused on established MARTs and Supermarkets</li>
  <li>Commitment to product quality and reliability</li>
  <li>Long-term partnership-oriented business philosophy</li>
  <li>Focus on mutual growth and sustainable business relationships</li>
</ul>

  <h3>RAMAUG</h3>
  <h4>Your Business. Your Identity. Our Partnership.</h4>
<i className="footer-tagline">
  Together, We Grow. Together, We Build the Future.
</i>

          <Link className="btn btn-green" to="/contact">
            Partner With Us →
          </Link>
        </div>
      </section>

      <section className="section values">
        <div>
          <span>🌿</span>
          <h3>Product Focus</h3>
          <p>Careful attention to product and ingredients.</p>
        </div>

        <div>
          <span>🤝</span>
          <h3>Partner First</h3>
          <p>Building relationships through dependable communication.</p>
        </div>

        <div>
          <span>📈</span>
          <h3>Grow Together</h3>
          <p>Working toward sustainable long-term business.</p>
        </div>
      </section>

      <ContactCta />
    </>
  );
}

function Products() {
  return (
    <>
      <PageHero
        kicker="EXPLORE OUR RANGE"
        title="Our Products"
        subtitle="Indian spices, masalas and selected FMCG categories."
        image="/images/products-banner.jpg"
      />

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">PRODUCT CATEGORIES</p>
          <h2>Made for flavour. <span>Made for business.</span></h2>
          <p>Contact us for product details, availability and pack options.</p>
        </div>

        <div className="product-grid">
          {products.map(p => <ProductCard p={p} key={p.id} />)}
        </div>
{/* 
        <div className="gallery-note">
          <h3>Product Photo Gallery</h3>
          <p>
            All product photos are loaded from the editable
            <code> src/data/products.js </code>
            catalogue and <code>public/images/</code> folder.
            Add as many products as you need by copying a product entry.
          </p>
        </div> */}
      </section>

      <ContactCta />
    </>
  );
}

function ProcessPage() {
  const processDetails = [
    {
      heading: "Carefully Selected Raw Materials",
      intro:
        "We focus on sourcing raw materials from suitable suppliers and reliable supply channels. Our sourcing approach considers product quality, freshness, appearance and suitability for further processing.",
      points: [
        "Selection of suitable raw materials",
        "Supplier evaluation and sourcing discipline",
        "Attention to freshness and product characteristics",
        "Consistency in raw material quality",
      ],
    },
    {
      heading: "Cleanliness Before Processing",
      intro:
        "Raw materials undergo appropriate cleaning and preparation to remove unwanted impurities and foreign matter before further processing.",
      points: [
        "Removal of unwanted impurities",
        "Proper material preparation",
        "Maintaining hygienic handling practices",
        "Preparing materials for the next stage of processing",
      ],
    },
    {
      heading: "Careful Processing for Consistent Quality",
      intro:
        "We follow appropriate processing methods to transform selected raw materials into finished products while focusing on product consistency, quality and suitability for their intended use.",
      points: [
        "Appropriate processing methods",
        "Attention to product characteristics",
        "Consistency in texture and appearance",
        "Careful handling throughout processing",
      ],
    },
    {
      heading: "Quality Is Our Priority",
      intro:
        "Quality inspection is an important part of our product journey. We focus on checking product characteristics and identifying quality concerns at relevant stages before the products move towards packaging.",
      points: [
        "Inspection of raw materials and finished products",
        "Attention to colour, texture and appearance",
        "Checks for visible impurities and product consistency",
        "Maintaining quality and hygiene standards",
      ],
    },
    {
      heading: "Protected, Secure & Shelf-Ready",
      intro:
        "Packaging is the final step in protecting the product and presenting it to customers. We focus on suitable packaging that helps preserve product quality, maintain hygiene and provide a professional appearance.",
      points: [
        "Appropriate packaging material",
        "Hygienic packing practices",
        "Secure sealing and product protection",
        "Clear product identification and labelling",
        "Ready for retail shelf presentation",
      ],
    },
  ];

  return (
    <>
      <PageHero
        kicker="OUR WORKFLOW"
        title="Our Process"
        subtitle="Attention to detail at each stage, from sourcing to supply."
        image="/images/process-banner.jpg"
      />

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">HOW WE WORK</p>
          <h2>From source to <span>finished product</span></h2>
          <p>
            Quality begins at the source. Trust continues to the shelf.
            We believe product quality is the result of careful sourcing,
            responsible cleaning, controlled processing, quality inspection
            and secure packaging.
          </p>
        </div>

        <div className="process-list">
          {process.map(([icon, title], i) => (
            <div className="process-row" key={title}>
              <Photo
                src={`/images/process-${i + 1}.jpg`}
                alt={`${title} process photo`}
              />

              <div>
                <small>STEP 0{i + 1}</small>
                <h3>{icon} {title}</h3>
                <h4>{processDetails[i].heading}</h4>
                <p>{processDetails[i].intro}</p>
                <strong>Our Focus:</strong>
                <ul className="company-points">
                  {processDetails[i].points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="section-heading">
          <h2>RAMAUG</h2>
          <h3>Quality in Every Step. Trust in Every Product.</h3>
          <p>
            From sourcing to packaging, we believe every stage matters
            in building a product that earns customer confidence.
          </p>
        </div> */}
      </section>

      <ContactCta />
    </>
  );
}


function Quality() {
  return (
    <>
      <PageHero
        kicker="OUR COMMITMENT"
        title="Quality & Care"
        subtitle="A thoughtful approach to sourcing, processing, packing and partner service."
        image="/images/quality-banner.jpg"
      />

      <section className="section split">
        <div>
          <p className="eyebrow">QUALITY IS OUR APPROACH</p>

          <h2>
            Care at every <span>stage</span>
          </h2>

          <p>
            We focus on responsible sourcing, clean handling,
            careful packaging and clear communication with our
            business partners.
          </p>

          <ul className="checks">
            <li>Careful raw material selection</li>
            <li>Hygiene-conscious processing</li>
            <li>Product and packaging attention</li>
            <li>Partner-focused supply service</li>
          </ul>
        </div>

        <Photo
          src="/images/quality-check.jpg"
          alt="Quality checking photo"
        />
      </section>

      <section className="section values">
        <div>
          <span>✓</span>
          <h3>Selection</h3>
          <p>Thoughtful product sourcing and selection.</p>
        </div>

        <div>
          <span>✓</span>
          <h3>Handling</h3>
          <p>Careful handling during processing.</p>
        </div>

        <div>
          <span>✓</span>
          <h3>Packaging</h3>
          <p>Packaging with product protection in mind.</p>
        </div>
      </section>

      <ContactCta />
    </>
  );
}

function ContactCta() {
  return (
    <section className="contact-cta">
      <div>
        <p className="eyebrow">LET’S WORK TOGETHER</p>
        <h2>Have a Business <span>Enquiry?</span></h2>
        <p>
          Ask about products, retail supply, bulk requirements
          or business collaboration.
        </p>
      </div>

      <Link className="btn btn-gold" to="/contact">
        Contact Our Team →
      </Link>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    message: ''
  });

  const update = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const sendWhatsApp = e => {
    e.preventDefault();

    const msg = `Business enquiry from ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Business: ${form.company}
Message: ${form.message}`;

    window.open(
      `https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  };

  return (
    <>
      <PageHero
        kicker="GET IN TOUCH"
        title="Contact Us"
        subtitle="We’d be happy to discuss your product and business supply requirements."
        image="/images/contact-banner.jpg"
      />

      <section className="contact-section">
        <div className="contact-intro">
          <p className="eyebrow">CONNECT WITH RAMAYUG</p>

          <h2>
            Let’s start a <span>conversation.</span>
          </h2>

          <p>
            Use the form to prepare a WhatsApp enquiry,
            or contact us directly using the links below.
          </p>

          <div className="contact-details">
            <p>
              📍
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {SITE.location} — View on Google Maps
              </a>
            </p>

            <p>
              ☎ <a href={`tel:${SITE.phoneDigits}`}>{SITE.phone}</a>
            </p>

            <p>
              ✉ <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>

            <p>
              🟢
              <a
                href={`https://wa.me/${SITE.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </p>
          </div>
        </div>

        <form className="enquiry-form" onSubmit={sendWhatsApp}>
          <h3>Business Enquiry</h3>

          <p className="form-note">
            Submit opens WhatsApp with your message ready to send.
            No backend or database used.
          </p>

          <div className="form-row">
            <label>
              Your Name
              <input
                name="name"
                value={form.name}
                onChange={update}
                required
                placeholder="Full name"
              />
            </label>

            <label>
              Mobile Number
              <input
                name="phone"
                value={form.phone}
                onChange={update}
                required
                placeholder="+91"
              />
            </label>
          </div>

          <div className="form-row">
            <label>
              Email Address
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={update}
                placeholder="name@example.com"
              />
            </label>

            <label>
              Business / MART
              <input
                name="company"
                value={form.company}
                onChange={update}
                placeholder="Company name"
              />
            </label>
          </div>

          <label>
            How can we help?
            <textarea
              name="message"
              value={form.message}
              onChange={update}
              required
              rows="4"
              placeholder="Tell us about your product or supply requirement..."
            />
          </label>

          <button className="btn btn-green" type="submit">
            Send Enquiry on WhatsApp →
          </button>
        </form>
      </section>
    </>
  );
}

export default function App() {
  return (
    <>
      <Header />
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />

      <a
        className="whatsapp"
        href={`https://wa.me/${SITE.whatsappDigits}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        ◉
      </a>
    </>
  );
}
