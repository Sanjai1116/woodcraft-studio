
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Armchair,
  Sofa,
  Lamp,
  BedDouble,
  Coffee,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const products = [
  { id: 1, name: "The Cove Chair", category: "Lounge Seating", price: "₹42,000", material: "Oak wood · Bouclé", image: "https://images.unsplash.com/photo-1678341611606-21225ddbc59f?auto=format&fit=crop&w=1500&q=85", alt: "Contemporary chairs and table in a warm living room", icon: Armchair },
  { id: 2, name: "The Forma Table", category: "Dining", price: "₹68,000", material: "Solid walnut", image: "https://images.unsplash.com/photo-1796773201448-6cdab111ad4e?auto=format&fit=crop&w=1500&q=85", alt: "Natural wood dining furniture in a minimal interior", icon: Coffee },
  { id: 3, name: "The Haven Sofa", category: "Living Room", price: "₹86,000", material: "Linen · Natural oak", image: "https://images.unsplash.com/photo-1776482128012-a47f853abd57?auto=format&fit=crop&w=1500&q=85", alt: "Bright contemporary living room with sofa and armchair", icon: Sofa },
  { id: 4, name: "The Sol Bench", category: "Occasional Seating", price: "₹28,000", material: "Ash wood · Linen", image: "https://images.unsplash.com/photo-1793613345096-b32e36f6c921?auto=format&fit=crop&w=1500&q=85", alt: "Upholstered seating around a wooden dining table", icon: Armchair },
  { id: 5, name: "The Arc Side Table", category: "Side Tables", price: "₹19,500", material: "Walnut · Matte finish", image: "https://images.unsplash.com/photo-1567899483143-1dfc0f23c373?auto=format&fit=crop&w=1500&q=85", alt: "Wooden side table in a bedroom interior", icon: Lamp },
  { id: 6, name: "The Mila Lounge", category: "Lounge Seating", price: "₹52,000", material: "Oak · Soft fabric", image: "https://images.unsplash.com/photo-1755288556428-f13446a6461f?auto=format&fit=crop&w=1500&q=85", alt: "Warm living room with wooden accents and lounge chair", icon: Armchair },
  { id: 7, name: "The Forma Stool", category: "Stools", price: "₹16,000", material: "Solid teak", image: "https://images.unsplash.com/photo-1793613345096-b32e36f6c921?auto=format&fit=crop&w=1500&q=85", alt: "Wooden dining furniture with upholstered seating", icon: Armchair },
  { id: 8, name: "The Alba Cabinet", category: "Storage", price: "₹74,000", material: "Walnut veneer", image: "https://images.unsplash.com/photo-1784653549444-b5d61634d05a?auto=format&fit=crop&w=1500&q=85", alt: "Modern bedroom with light wooden wardrobes", icon: BedDouble },
  { id: 9, name: "The Nook Coffee Table", category: "Coffee Tables", price: "₹32,000", material: "Oak · Stone finish", image: "https://images.unsplash.com/photo-1560184897-ad57012c0981?auto=format&fit=crop&w=1500&q=85", alt: "Wooden coffee table in a contemporary living room", icon: Coffee },
  { id: 10, name: "The Rowan Bed", category: "Bedroom", price: "₹92,000", material: "Oak · Upholstery", image: "https://images.unsplash.com/photo-1784653549444-b5d61634d05a?auto=format&fit=crop&w=1500&q=85", alt: "Modern bedroom with a large bed and wooden wardrobes", icon: BedDouble },
];

const storyImages = {
  hero: {
    image: "https://images.unsplash.com/photo-1755288556428-f13446a6461f?auto=format&fit=crop&w=2400&q=90",
    alt: "Warm contemporary living room with natural wooden furniture",
  },
  portal: {
    image: "https://images.unsplash.com/photo-1776482128012-a47f853abd57?auto=format&fit=crop&w=2200&q=90",
    alt: "Bright modern living room with a sofa and armchair",
  },
  craft: {
    image: "https://images.unsplash.com/photo-1796773201448-6cdab111ad4e?auto=format&fit=crop&w=2200&q=90",
    alt: "Natural wooden furniture in a thoughtfully styled interior",
  },
};

function App() {
  const rootRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const cursorFrame = useRef(null);

  const mousePosition = useRef({ x: -100, y: -100 });
  const cursorPosition = useRef({ x: -100, y: -100 });

  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [cursorActive, setCursorActive] = useState(false);

  const selectedProduct = products[active];

  const goTo = (section) => {
    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setMenuOpen(false);
  };

  // Smooth scroll animations.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const context = gsap.context(() => {
      if (!reducedMotion) {
        gsap.timeline({ defaults: { ease: "power3.out" } })
          .from(".site-header", {
            y: -18,
            opacity: 0,
            duration: 0.65,
          })
          .from(
            ".hero-eyebrow",
            { y: 14, opacity: 0, duration: 0.45 },
            "-=0.25"
          )
          .from(
            ".hero-heading .heading-line",
            {
              y: 35,
              opacity: 0,
              duration: 0.7,
              stagger: 0.12,
            },
            "-=0.2"
          )
          .from(
            ".hero-visual",
            { y: 24, opacity: 0, duration: 0.75 },
            "-=0.3"
          );

        root.querySelectorAll("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: element,
                start: "top 92%",
                once: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // W-shaped opening expands to reveal the complete Collection.
        const portal = root.querySelector(".letter-portal");
        const portalContent = root.querySelector(".portal-content");
        const wCutout = root.querySelector("#portalWCutout");

        if (portal && portalContent && wCutout) {
          gsap.set(wCutout, {
            attr: { "stroke-width": 125 },
          });

          gsap.timeline({
            scrollTrigger: {
              trigger: portal,
              start: "top top",
              end: "+=100%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })
            .to(
              wCutout,
              {
                attr: { "stroke-width": 1400 },
                ease: "none",
              },
              0
            )
            .to(
              portalContent,
              {
                opacity: 0,
                ease: "none",
              },
              0.7
            )
            .to(
              portal,
              {
                opacity: 0,
                ease: "none",
              },
              0.94
            );
        }

        const heroImage = root.querySelector(".hero-photo img");

        if (heroImage) {
          gsap.to(heroImage, {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-section",
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        }

        // Existing parallax animations.
        root.querySelectorAll("[data-parallax]").forEach((element) => {
          gsap.to(element, {
            yPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        });

        // Hero and craftsmanship images zoom out while scrolling.
        root.querySelectorAll(
          ".hero-photo img, .craft-photo img"
        ).forEach((element) => {
          gsap.fromTo(
            element,
            { scale: 1.16 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: element.closest(
                  ".hero-visual, .craft-section"
                ),
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        });

        // Product images gently zoom out as they enter the viewport.
        root.querySelectorAll(
          ".product-card-visual img, .featured-product-image img"
        ).forEach((element) => {
          gsap.fromTo(
            element,
            { scale: 1.12 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: "top 90%",
                end: "center 45%",
                scrub: 1,
              },
            }
          );
        });
      }

      ScrollTrigger.refresh();
    }, root);

    const refresh = () => ScrollTrigger.refresh();

    window.addEventListener("load", refresh);
    const refreshTimer = window.setTimeout(refresh, 350);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(refreshTimer);
      context.revert();
    };
  }, []);

  // Scroll progress indicator.
  useEffect(() => {
    const progress = rootRef.current?.querySelector(".scroll-progress");

    const update = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      if (progress) {
        progress.style.width = `${
          max > 0 ? (window.scrollY / max) * 100 : 0
        }%`;
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Custom cursor only on fine-pointer devices.
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    document.body.classList.add("has-custom-cursor");

    const move = (event) => {
      mousePosition.current = {
        x: event.clientX,
        y: event.clientY,
      };
    };

    const animate = () => {
      const current = cursorPosition.current;
      const target = mousePosition.current;

      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;

      if (cursorRef.current) {
        cursorRef.current.style.transform =
          `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform =
          `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }

      cursorFrame.current = requestAnimationFrame(animate);
    };

    const over = (event) => {
      setCursorActive(
        Boolean(
          event.target.closest(
            "a, button, input, textarea, select, [role='button']"
          )
        )
      );
    };

    const leave = () => setCursorActive(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", leave);

    cursorFrame.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", leave);

      if (cursorFrame.current) {
        cancelAnimationFrame(cursorFrame.current);
      }

      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  // Close mobile navigation with Escape.
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Enquiry form.
  const handleEnquiry = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");

    const subject = encodeURIComponent(
      `Furniture enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    setFormStatus("Opening your email application...");

    window.location.href =
      `mailto:hello@woodcraft.studio?subject=${subject}&body=${body}`;
  };

  const nextProduct = () => {
    setActive((current) => (current + 1) % products.length);
  };

  const previousProduct = () => {
    setActive(
      (current) => (current - 1 + products.length) % products.length
    );
  };

  return (
    <div className="site-shell" ref={rootRef}>
      <div className="scroll-progress" />

      <div
        ref={cursorRef}
        className={`custom-cursor ${cursorActive ? "cursor-hover" : ""}`}
        aria-hidden="true"
      />

      <div
        ref={cursorDotRef}
        className="custom-cursor-dot"
        aria-hidden="true"
      />

      <header className="site-header">
        <a
          href="#home"
          className="brand-mark"
          onClick={(event) => {
            event.preventDefault();
            goTo("home");
          }}
          aria-label="Woodcraft Studio home"
        >
          <span className="brand-symbol">W.</span>
          <span className="brand-name">
            WOODCRAFT
            <small>STUDIO</small>
          </span>
        </a>

        <nav
          className={`main-nav ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#collection" onClick={() => setMenuOpen(false)}>Collection</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#craft" onClick={() => setMenuOpen(false)}>Craftsmanship</a>
        </nav>

        <div className="header-actions">
          <button
            className="header-contact"
            onClick={() => goTo("contact")}
          >
            Let's talk <ArrowUpRight size={15} strokeWidth={1.5} />
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-topline">
            <span>INDEPENDENT FURNITURE DESIGN STUDIO</span>
            <span>EST. 2025 · INDIA</span>
          </div>

          <div className="hero-heading-wrap">
            <div className="hero-heading-copy">
              <p className="hero-eyebrow">
                MADE WITH INTENTION. BUILT TO BELONG.
              </p>

              <h1 className="hero-heading">
                <span className="heading-line">Objects</span>
                <span className="heading-line">for living.</span>
              </h1>
            </div>

            <div className="hero-side-note">
              <span className="side-note-line" />
              <p>
                Thoughtful forms.
                <br />
                Honest materials.
                <br />
                Everyday rituals.
              </p>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo">
              <img
                src={storyImages.hero.image}
                alt={storyImages.hero.alt}
                fetchPriority="high"
              />
              <div className="hero-photo-shade" />
            </div>

            <div className="hero-image-label">
              <span>WOODCRAFT / THE ART OF LIVING</span>
              <span>DESIGNED FOR THE EVERYDAY</span>
            </div>

            <div className="hero-bottom-caption">
              <span>FORM FOLLOWS FEELING.</span>
              <button onClick={() => goTo("story")}>
                SCROLL TO EXPLORE <ArrowDown size={14} />
              </button>
            </div>
          </div>

          <div className="hero-footer">
            <p>
              Furniture that makes
              <br />
              space for living.
            </p>

            <button
              className="text-link"
              onClick={() => goTo("collection")}
            >
              Explore the collection <ArrowUpRight size={17} />
            </button>
          </div>
        </section>

        <section className="intro-section" id="story">
          <div className="section-index" data-reveal>
            <span>THE PHILOSOPHY</span>
            <span>LESS, BUT BETTER.</span>
          </div>

          <div className="intro-content" data-reveal>
            <p className="intro-small">
              A DIFFERENT WAY TO THINK ABOUT FURNITURE
            </p>

            <h2>
              Not just made
              <br />
              to <em>fill a room.</em>
              <br />
              Made to become
              <br />
              part of your story.
            </h2>

            <div className="intro-bottom">
              <span className="intro-decoration">W</span>
              <p>
                We believe the best objects are the ones that quietly become
                part of everyday life. Designed with purpose, shaped by
                material, and made to stay.
              </p>
            </div>
          </div>
        </section>

        {/* W-shaped reveal portal */}
        <section
          className="letter-portal"
          aria-label="Woodcraft visual story"
        >
          <svg
            className="portal-image"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <mask
                id="portalWMask"
                maskUnits="userSpaceOnUse"
                maskContentUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="1000"
                height="1000"
              >
                <rect
                  x="0"
                  y="0"
                  width="1000"
                  height="1000"
                  fill="white"
                />

                <path
                  id="portalWCutout"
                  d="M 105 110 L 300 880 L 500 360 L 700 880 L 895 110"
                  fill="none"
                  stroke="black"
                  strokeWidth="125"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
              </mask>
            </defs>

            <image
              href={storyImages.portal.image}
              x="0"
              y="0"
              width="1000"
              height="1000"
              preserveAspectRatio="xMidYMid slice"
              mask="url(#portalWMask)"
            />

            <rect
              x="0"
              y="0"
              width="1000"
              height="1000"
              fill="#292722"
              opacity=".28"
              mask="url(#portalWMask)"
            />
          </svg>

          <div className="portal-content">
            <p className="portal-caption">
              FORM · MATERIAL · LIVING
            </p>

            <div className="portal-bottom">
              <span>WOODCRAFT STUDIO</span>
              <span>DESIGNED FOR EVERYDAY LIVING</span>
            </div>
          </div>
        </section>

        <section className="collection-section" id="collection">
          <div className="section-index" data-reveal>
            <span>THE COLLECTION</span>
            <span>FURNITURE FOR EVERYDAY LIVING</span>
          </div>

          <div className="collection-heading" data-reveal>
            <div>
              <p className="section-kicker">
                A STUDY IN FORM & FUNCTION
              </p>

              <h2>
                Considered
                <br />
                <em>compositions.</em>
              </h2>
            </div>

            <p className="collection-description">
              A collection of enduring pieces, each designed to bring a
              little more intention to the everyday.
            </p>
          </div>

          <div className="featured-product" data-reveal>
            <div className="featured-product-image">
              <img
                key={selectedProduct.id}
                src={selectedProduct.image}
                alt={selectedProduct.alt}
              />

              <span className="featured-image-category">
                {selectedProduct.category.toUpperCase()}
              </span>
            </div>

            <div className="featured-product-details">
              <div className="featured-product-topline">
                <span>SELECTED OBJECT</span>
                <span>WOODCRAFT COLLECTION</span>
              </div>

              <div className="featured-product-main">
                <div>
                  <span className="product-category">
                    {selectedProduct.category}
                  </span>

                  <h3>{selectedProduct.name}</h3>
                  <p>{selectedProduct.material}</p>
                </div>

                <div className="showcase-price">
                  <span>STARTING FROM</span>
                  <strong>{selectedProduct.price}</strong>
                </div>
              </div>

              <div className="featured-product-controls">
                <div className="product-arrows">
                  <button
                    onClick={previousProduct}
                    aria-label="Previous product"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <button
                    onClick={nextProduct}
                    aria-label="Next product"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="collection-list-heading" data-reveal>
            <div>
              <span className="section-kicker">THE COMPLETE EDIT</span>
              <h3>Explore every piece.</h3>
            </div>

            <span className="collection-count">
              10 FURNITURE PIECES
            </span>
          </div>

          <div className="product-grid">
            {products.map((product, index) => {
              const ProductIcon = product.icon;

              return (
                <button
                  className={`product-card ${
                    active === index ? "product-card-active" : ""
                  }`}
                  key={product.id}
                  onClick={() => {
                    setActive(index);
                    document
                      .querySelector(".featured-product")
                      ?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                  }}
                  data-reveal
                  aria-pressed={active === index}
                  aria-label={`View ${product.name}`}
                >
                  <div className="product-card-visual">
                    <img
                      src={product.image}
                      alt={product.alt}
                      loading="lazy"
                    />

                    <span className="product-card-icon">
                      <ProductIcon size={20} strokeWidth={1.3} />
                    </span>

                    <span className="product-card-arrow">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>

                  <div className="product-card-details">
                    <div>
                      <span>{product.category}</span>
                      <h4>{product.name}</h4>
                    </div>

                    <strong>{product.price}</strong>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="image-disclaimer">
            Editorial furniture photography used as visual references.
            Product images are not verified photographs of Woodcraft's own
            pieces.
          </p>
        </section>

        <section className="craft-section" id="craft">
          <div className="craft-photo">
            <img
              src={storyImages.craft.image}
              alt={storyImages.craft.alt}
              loading="lazy"
              data-parallax
            />
            <div className="craft-photo-overlay" />
          </div>

          <div className="craft-background-letter" aria-hidden="true">
            W
          </div>

          <div className="craft-content" data-reveal>
            <span className="section-kicker">THE ART OF MAKING</span>

            <h2>
              Beauty in
              <br />
              the <em>details.</em>
            </h2>

            <p>
              Good design begins long before the final form. It starts with
              understanding the material, respecting its character, and
              giving every detail a reason to exist.
            </p>

            <button
              className="craft-link"
              onClick={() => goTo("contact")}
            >
              Discover our approach <ArrowUpRight size={17} />
            </button>
          </div>

          <div className="craft-bottom">
            <span>MATERIAL / FORM / FUNCTION</span>
            <span>MADE TO LAST. MADE TO LIVE.</span>
          </div>
        </section>

        <section className="values-section">
          <div className="section-index" data-reveal>
            <span>WHAT MATTERS</span>
            <span>OUR DESIGN LANGUAGE</span>
          </div>

          <div className="values-grid">
            <article className="value-item" data-reveal>
              <span className="value-symbol">✳</span>
              <h3>Honest materials.</h3>
              <p>
                We let the natural character of materials guide the design,
                rather than hide it.
              </p>
            </article>

            <article className="value-item" data-reveal>
              <span className="value-symbol">⌁</span>
              <h3>Purposeful forms.</h3>
              <p>
                Every line, curve and proportion has a purpose. Nothing is
                there just for decoration.
              </p>
            </article>

            <article className="value-item" data-reveal>
              <span className="value-symbol">◌</span>
              <h3>Everyday living.</h3>
              <p>
                Designed around real spaces, familiar rituals and the
                moments that make a home.
              </p>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-index" data-reveal>
            <span>BEGIN A CONVERSATION</span>
            <span>WE'D LOVE TO HEAR FROM YOU</span>
          </div>

          <div className="contact-layout">
            <div className="contact-heading" data-reveal>
              <span className="section-kicker">
                HAVE SOMETHING IN MIND?
              </span>

              <h2>
                Let's make
                <br />
                <em>space for it.</em>
              </h2>

              <p>
                Tell us what you're looking for. Whether it's a particular
                piece or an idea taking shape, let's start a conversation.
              </p>

              <a
                className="contact-email"
                href="mailto:hello@woodcraft.studio"
              >
                hello@woodcraft.studio <ArrowUpRight size={17} />
              </a>
            </div>

            <form
              className="contact-form"
              onSubmit={handleEnquiry}
              data-reveal
            >
              <label htmlFor="contact-name">YOUR NAME</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="How should we call you?"
                required
              />

              <label htmlFor="contact-email">EMAIL ADDRESS</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />

              <label htmlFor="contact-message">
                TELL US A LITTLE MORE
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                placeholder="What do you have in mind?"
                required
              />

              <button className="submit-button" type="submit">
                SEND ENQUIRY <ArrowUpRight size={17} />
              </button>

              <p className="form-status" aria-live="polite">
                {formStatus}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a
            href="#home"
            className="footer-brand"
            onClick={(event) => {
              event.preventDefault();
              goTo("home");
            }}
          >
            <span>W.</span>
            <strong>WOODCRAFT STUDIO</strong>
          </a>

          <p>
            Objects for living.
            <br />
            Made with intention.
          </p>

          <button
            onClick={() => goTo("home")}
            className="back-to-top"
          >
            BACK TO TOP ↑
          </button>
        </div>

        <div className="footer-bottom">
          <span>© 2026 WOODCRAFT STUDIO</span>
          <span>DESIGNED WITH INTENTION.</span>
          <a href="mailto:hello@woodcraft.studio">
            GET IN TOUCH ↗
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
