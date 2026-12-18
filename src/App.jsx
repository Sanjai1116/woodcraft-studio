
import { useEffect, useState } from "react";
import ChairScene from "./ChairScene";

const products = [
  { id: 1, name: "The Cove Chair", category: "Lounge Seating", price: "₹42,000", material: "Oak wood · Bouclé", color: "#b87950" },
  { id: 2, name: "The Forma Table", category: "Dining", price: "₹68,000", material: "Solid walnut", color: "#704832" },
  { id: 3, name: "The Haven Sofa", category: "Living Room", price: "₹86,000", material: "Linen · Natural oak", color: "#b9a58d" },
  { id: 4, name: "The Sol Bench", category: "Occasional Seating", price: "₹28,000", material: "Ash wood · Linen", color: "#a99a7e" },
  { id: 5, name: "The Arc Side Table", category: "Side Tables", price: "₹19,500", material: "Walnut · Matte finish", color: "#80583d" },
  { id: 6, name: "The Mila Lounge", category: "Lounge Seating", price: "₹52,000", material: "Oak · Soft fabric", color: "#c39b76" },
  { id: 7, name: "The Forma Stool", category: "Stools", price: "₹16,000", material: "Solid teak", color: "#9b6844" },
  { id: 8, name: "The Alba Cabinet", category: "Storage", price: "₹74,000", material: "Walnut veneer", color: "#694a36" },
  { id: 9, name: "The Nook Coffee Table", category: "Coffee Tables", price: "₹32,000", material: "Oak · Stone finish", color: "#b28a65" },
  { id: 10, name: "The Rowan Bed", category: "Bedroom", price: "₹92,000", material: "Oak · Upholstery", color: "#ad9278" },
];

function App() {
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll reveal repeats whenever elements enter the viewport.
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { threshold: 0.18 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [showAll]);

  // Custom cursor: precise centre dot + smooth outer ring.
  useEffect(() => {
    const ring = document.querySelector(".cursor-ring");
    const dot = document.querySelector(".cursor-dot");

    if (!ring || !dot || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let frame;

    const move = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      dot.style.transform =
        `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      ring.style.transform =
        `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      frame = requestAnimationFrame(animate);
    };

    const hoverIn = (event) => {
      if (event.target.closest("a, button, .orbit-card, .product-card")) {
        ring.classList.add("cursor-hover");
      }
    };

    const hoverOut = (event) => {
      if (event.target.closest("a, button, .orbit-card, .product-card")) {
        ring.classList.remove("cursor-hover");
      }
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("pointerover", hoverIn);
    document.addEventListener("pointerout", hoverOut);
    animate();

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("pointerover", hoverIn);
      document.removeEventListener("pointerout", hoverOut);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Rotate the five-product circle continuously.
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % 5);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const goTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const chooseProduct = (index) => {
    setActive(index);
  };

  const handleEnquiry = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Furniture Enquiry - WOODCRAFT Studio");
    const body = encodeURIComponent(
      `Hello WOODCRAFT Studio,\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\n\nMessage:\n${data.get("message")}`
    );

    window.location.href =
      `mailto:hello@woodcraft.studio?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <div className="cursor-ring" />
      <div className="cursor-dot" />

      <header className="site-header">
        <a className="brand" href="#home">
          <span className="brand-mark">W.</span>
          <span className="brand-name">
            WOODCRAFT
            <small>STUDIO</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>

        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#collection" onClick={() => setMenuOpen(false)}>Collection</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <a className="header-cta" href="#contact">
          Let's talk <span>↗</span>
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy" data-reveal="left">
            <p className="eyebrow"><span /> DESIGNED TO LIVE WITH</p>
            <h1>
              Furniture with
              <br />
              <em>a sense of</em> purpose.
            </h1>
            <p className="hero-description">
              Thoughtful forms. Honest materials. Furniture designed to make
              everyday living feel a little more meaningful.
            </p>
            <div className="hero-actions">
              <a href="#collection" className="button-primary">
                Explore collection <span>↗</span>
              </a>
              <a href="#about" className="text-link">
                Discover our story <span>→</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>MADE WITH INTENTION · BUILT TO LAST</span>
            </div>
          </div>

          <div className="hero-3d" data-reveal="right">
            <div className="hero-3d-top">
              <span>WOODCRAFT OBJECT</span>
              <span><i /> 3D EXPERIENCE</span>
            </div>
            <div className="hero-model">
              <ChairScene
                variant={products[active].id - 1}
                color={products[active].color}
              />
            </div>
            <div className="hero-3d-bottom">
              <div>
                <span>NOW EXPLORING</span>
                <strong>{products[active].name}</strong>
              </div>
              <span>DRAG TO ROTATE ↗</span>
            </div>
          </div>
        </section>

        <section className="intro-section" id="about">
          <div className="section-kicker" data-reveal="left">OUR PHILOSOPHY</div>
          <div className="intro-content" data-reveal="right">
            <h2>
              Less, but better.
              <br />
              <span>Made to feel like home.</span>
            </h2>
            <div className="intro-bottom">
              <p>
                We believe good furniture does more than fill a room. It
                creates a feeling, brings people together and becomes part of
                the stories we live.
              </p>
              <a href="#collection" className="text-link">
                Explore our collection <span>→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="collection-section" id="collection">
          <div className="collection-heading" data-reveal="left">
            <div>
              <p className="eyebrow"><span /> THE COLLECTION</p>
              <h2>Five pieces.<br /><em>One considered collection.</em></h2>
            </div>
            <div className="collection-heading-right">
              <p>
                Explore our furniture in three dimensions.
                <br />
                Move your cursor, drag and discover every angle.
              </p>
              <span className="collection-count">05 FEATURED OBJECTS</span>
            </div>
          </div>

          <div className="orbit-section" data-reveal="up">
            <div
              className="orbit-stage"
              style={{ "--orbit-rotation": `${-active * 72}deg` }}
            >
              <div className="orbit-ring">
                {products.slice(0, 5).map((product, index) => (
                  <article
                    key={product.id}
                    className={`orbit-card ${active === index ? "orbit-active" : ""}`}
                    style={{ "--card-angle": `${index * 72}deg` }}
                    onClick={() => chooseProduct(index)}
                  >
                    <div className="orbit-card-visual">
                      <ChairScene
                        variant={product.id - 1}
                        color={product.color}
                        compact
                      />
                      <span className="orbit-hint">DRAG TO ROTATE</span>
                    </div>
                    <div className="orbit-card-info">
                      <span>{product.category}</span>
                      <h3>{product.name}</h3>
                      <p>{product.price}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="orbit-controls">
              <button
                className="orbit-arrow"
                aria-label="Previous product"
                onClick={() => setActive((active + 4) % 5)}
              >
                ←
              </button>
              <div className="orbit-indicators">
                {products.slice(0, 5).map((product, index) => (
                  <button
                    key={product.id}
                    className={active === index ? "indicator active" : "indicator"}
                    aria-label={`Show ${product.name}`}
                    onClick={() => setActive(index)}
                  />
                ))}
              </div>
              <button
                className="orbit-arrow"
                aria-label="Next product"
                onClick={() => setActive((active + 1) % 5)}
              >
                →
              </button>
            </div>
            <p className="orbit-caption">A CLOSER LOOK AT EVERY ANGLE</p>
          </div>

          <div className="view-all-wrap" data-reveal="up">
            <button
              className="view-all-button"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Hide additional products" : "View all products"}
              <span>{showAll ? "↑" : "↗"}</span>
            </button>
            <p>
              {showAll
                ? "Explore the rest of our collection below."
                : "Discover more pieces from WOODCRAFT Studio."}
            </p>
          </div>

          {showAll && (
            <div className="additional-products">
              {products.slice(5).map((product, index) => (
                <article className="product-card" key={product.id}>
                  <div className="product-card-visual">
                    <ChairScene
                      variant={product.id - 1}
                      color={product.color}
                      compact
                    />
                  </div>
                  <div className="product-card-info">
                    <div>
                      <span className="product-category">{product.category}</span>
                      <h3>{product.name}</h3>
                      <p>{product.material}</p>
                    </div>
                    <span className="product-price">{product.price}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="craft-section">
          <div className="craft-inner" data-reveal="left">
            <p className="eyebrow"><span /> THE DETAILS MATTER</p>
            <h2>Designed with care.<br /><em>Made to belong.</em></h2>
            <p>
              From the first sketch to the final finish, every detail has a
              reason. Our approach is simple: thoughtful design, lasting
              materials and pieces that feel right at home.
            </p>
            <a href="#contact" className="button-light">
              Start a conversation <span>↗</span>
            </a>
          </div>
          <div className="craft-decoration">W.</div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-heading" data-reveal="left">
            <p className="eyebrow"><span /> GET IN TOUCH</p>
            <h2>Let's make room<br /><em>for something good.</em></h2>
            <p>
              Have a project in mind or simply want to know more?
              We'd love to hear from you.
            </p>
            <a className="contact-email" href="mailto:hello@woodcraft.studio">
              hello@woodcraft.studio <span>↗</span>
            </a>
          </div>

          <form className="contact-form" onSubmit={handleEnquiry} data-reveal="right">
            <label>
              YOUR NAME
              <input name="name" type="text" placeholder="Enter your name" required />
            </label>
            <label>
              EMAIL ADDRESS
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              HOW CAN WE HELP?
              <textarea name="message" rows="4" placeholder="Tell us a little about your idea..." required />
            </label>
            <button type="submit" className="button-primary">
              Send an enquiry <span>↗</span>
            </button>
            <p className="form-note">
              Your email app will open with your enquiry ready to send.
            </p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">W.</span>
          <span className="brand-name">
            WOODCRAFT
            <small>STUDIO</small>
          </span>
        </a>
        <p>Thoughtful furniture. Meaningful spaces.</p>
        <span>© 2026 WOODCRAFT STUDIO</span>
      </footer>
    </>
  );
}

export default App;
