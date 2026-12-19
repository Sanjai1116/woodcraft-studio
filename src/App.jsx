import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  X,
  Armchair,
  Sofa,
  Lamp,
  BedDouble,
  Coffee,
  Layers3,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 1,
    name: "The Cove Chair",
    category: "Lounge seating",
    price: "₹42,000",
    material: "Solid oak · Textured bouclé",
    detail: "A quiet place to pause. The Cove pairs a generous seat with a warm, sculpted timber frame.",
    image: "https://images.unsplash.com/photo-1678341611606-21225ddbc59f?auto=format&fit=crop&w=1400&q=85",
    alt: "Sculptural lounge chair in a warm contemporary interior",
    icon: Armchair,
    variant: 0,
  },
  {
    id: 2,
    name: "The Forma Table",
    category: "Dining",
    price: "₹68,000",
    material: "Solid walnut · Hand-finished",
    detail: "A generous gathering point, shaped with a calm silhouette and a considered edge.",
    image: "https://images.unsplash.com/photo-1796773201448-6cdab111ad4e?auto=format&fit=crop&w=1400&q=85",
    alt: "Natural wood dining table in a minimal interior",
    icon: Coffee,
    variant: 1,
  },
  {
    id: 3,
    name: "The Haven Sofa",
    category: "Living room",
    price: "₹86,000",
    material: "Linen blend · Natural oak",
    detail: "Soft proportions and a grounded frame make room for the everyday, and everything around it.",
    image: "https://images.unsplash.com/photo-1776482128012-a47f853abd57?auto=format&fit=crop&w=1400&q=85",
    alt: "Bright contemporary living room with a sofa",
    icon: Sofa,
    variant: 2,
  },
  {
    id: 4,
    name: "The Sol Bench",
    category: "Occasional seating",
    price: "₹28,000",
    material: "Ash wood · Natural linen",
    detail: "An easy, versatile form for the spaces between rooms and the moments between plans.",
    image: "https://images.unsplash.com/photo-1793613345096-b32e36f6c921?auto=format&fit=crop&w=1400&q=85",
    alt: "Wooden bench and dining furniture in a warm interior",
    icon: Armchair,
    variant: 3,
  },
  {
    id: 5,
    name: "The Arc Side Table",
    category: "Side tables",
    price: "₹19,500",
    material: "Walnut · Matte oil finish",
    detail: "A small companion with a strong point of view. Useful, tactile and quietly expressive.",
    image: "https://images.unsplash.com/photo-1567899483143-1dfc0f23c373?auto=format&fit=crop&w=1400&q=85",
    alt: "Wooden side table in a bedroom interior",
    icon: Lamp,
    variant: 4,
  },
  {
    id: 6,
    name: "The Mila Lounge",
    category: "Lounge seating",
    price: "₹52,000",
    material: "Oak · Soft woven fabric",
    detail: "Low, relaxed and inviting, with a familiar shape reworked for modern living.",
    image: "https://images.unsplash.com/photo-1755288556428-f13446a6461f?auto=format&fit=crop&w=1400&q=85",
    alt: "Warm living room with wooden accents and a lounge chair",
    icon: Armchair,
    variant: 5,
  },
  {
    id: 7,
    name: "The Forma Stool",
    category: "Stools",
    price: "₹16,000",
    material: "Solid teak · Hand-rubbed finish",
    detail: "A simple, adaptable seat with a little more character in every curve.",
    image: "https://images.unsplash.com/photo-1793613345096-b32e36f6c921?auto=format&fit=crop&w=1400&q=85",
    alt: "Wooden furniture with upholstered seating",
    icon: Armchair,
    variant: 6,
  },
  {
    id: 8,
    name: "The Alba Cabinet",
    category: "Storage",
    price: "₹74,000",
    material: "Walnut veneer · Solid timber details",
    detail: "Thoughtful storage with a composed front, tactile details and a useful sense of order.",
    image: "https://images.unsplash.com/photo-1784653549444-b5d61634d05a?auto=format&fit=crop&w=1400&q=85",
    alt: "Modern bedroom with light wooden storage",
    icon: Layers3,
    variant: 7,
  },
  {
    id: 9,
    name: "The Nook Coffee Table",
    category: "Coffee tables",
    price: "₹32,000",
    material: "Oak · Stone-look surface",
    detail: "A grounded centrepiece designed to make everyday rituals feel considered.",
    image: "https://images.unsplash.com/photo-1560184897-ad57012c0981?auto=format&fit=crop&w=1400&q=85",
    alt: "Wooden coffee table in a contemporary living room",
    icon: Coffee,
    variant: 8,
  },
  {
    id: 10,
    name: "The Rowan Bed",
    category: "Bedroom",
    price: "₹92,000",
    material: "Oak · Upholstered headboard",
    detail: "A restful, architectural frame that brings softness and structure into balance.",
    image: "https://images.unsplash.com/photo-1784653549444-b5d61634d05a?auto=format&fit=crop&w=1400&q=85",
    alt: "Calm bedroom with a wooden bed and natural textures",
    icon: BedDouble,
    variant: 9,
  },
];

const storyImages = {
  hero: {
    image: "https://images.unsplash.com/photo-1755288556428-f13446a6461f?auto=format&fit=crop&w=2200&q=90",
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

const upholsteryColors = [
  { name: "Oat", value: "#c5aa8d" },
  { name: "Moss", value: "#78806a" },
  { name: "Clay", value: "#a96e54" },
  { name: "Ink", value: "#4c4b49" },
  { name: "Ocean", value: "#557b8b" },
  { name: "Marigold", value: "#d2a94f" },
];

const wallColors = [
  { name: "Warm White", value: "#eee8dd" },
  { name: "Sand", value: "#d9c8b3" },
  { name: "Sage", value: "#b8c2b0" },
  { name: "Clay", value: "#c9957d" },
  { name: "Misty Blue", value: "#b9c8cc" },
  { name: "Soft Rose", value: "#d8bdb5" },
];

const materialFinishes = [
  { name: "Natural", value: "#c9a879" },
  { name: "Smoked", value: "#79583f" },
  { name: "Charcoal", value: "#424a45" },
];

function App() {
  const rootRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const [active, setActive] = useState(0);
  const [upholstery, setUpholstery] = useState("#c5aa8d");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [heroProductIndex, setHeroProductIndex] = useState(0);
  const [heroColorIndex, setHeroColorIndex] = useState(0);
  const [productColorSelections, setProductColorSelections] = useState({});
  const [showAllProducts, setShowAllProducts] = useState(true);
  const [selectedWallColor, setSelectedWallColor] = useState(wallColors[0]);
  const shouldScrollToProductOptions = useRef(false);
  const [selectedMaterialFinish, setSelectedMaterialFinish] = useState("Natural");
  const [activeValue, setActiveValue] = useState(null);

  const selectedProduct = products[active];
  const heroProduct = products[heroProductIndex];
  const heroColor = upholsteryColors[heroColorIndex];
  const visibleProducts = showAllProducts ? products : products.slice(0, 6);

  // Each product uses one transparent cut-out image. The selected finish is
  // applied to that image only, never to the scene/background.
  const getProductImage = (product) =>
    product.cutoutImage || `/furniture/products/${product.id}.png`;

  const getFurnitureFilter = (colorValue) => {
    const filters = {
      "#c5aa8d": "sepia(.22) saturate(.72) brightness(1.04)",
      "#78806a": "sepia(.55) saturate(1.15) hue-rotate(25deg) brightness(.82)",
      "#a96e54": "sepia(.62) saturate(1.35) hue-rotate(335deg) brightness(.9)",
      "#4c4b49": "grayscale(.72) brightness(.58) contrast(1.12)",
      "#557b8b": "sepia(.35) saturate(1.25) hue-rotate(155deg) brightness(.88)",
      "#d2a94f": "sepia(.72) saturate(1.5) hue-rotate(2deg) brightness(1.02)",
    };
    return filters[colorValue] || "none";
  };

  const chooseProductColor = (productId, colorValue) => {
    setProductColorSelections((current) => ({ ...current, [productId]: colorValue }));
    if (products[heroProductIndex]?.id === productId) {
      const matchingColor = upholsteryColors.findIndex((item) => item.value === colorValue);
      if (matchingColor >= 0) setHeroColorIndex(matchingColor);
      setUpholstery(colorValue);
    }
  };

  const goTo = (section) => {
    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setMenuOpen(false);
  };

  useEffect(() => {
    const rotation = window.setInterval(() => {
      setHeroProductIndex((current) => (current + 1) % products.length);
    }, 4800);

    return () => window.clearInterval(rotation);
  }, []);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    if (!shouldScrollToProductOptions.current) return;
    shouldScrollToProductOptions.current = false;
    window.requestAnimationFrame(() => {
      document.getElementById(`product-options-${products[active].id}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  }, [active]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const context = gsap.context(() => {
      if (!reducedMotion) {
        gsap.timeline({ defaults: { ease: "power3.out" } })
          .from(".site-header", { y: -24, opacity: 0, duration: 0.7 })
          .from(".hero-kicker", { y: 18, opacity: 0, duration: 0.45 }, "-=0.3")
          .from(
            ".hero-title .hero-title-line",
            { yPercent: 115, opacity: 0, duration: 0.85, stagger: 0.12 },
            "-=0.2"
          )
          .from(".hero-scene-frame", { y: 35, opacity: 0, duration: 0.9 }, "-=0.45");

        root.querySelectorAll("[data-reveal]").forEach((element, index) => {
          const direction = element.dataset.reveal || ["left", "right", "up"][index % 3];
          const from = direction === "left" ? { x: -54, y: 0 } : direction === "right" ? { x: 54, y: 0 } : { x: 0, y: 42 };
          gsap.fromTo(
            element,
            { ...from, opacity: 0, filter: "blur(7px)" },
            {
              x: 0,
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                toggleActions: "play none none reverse",
                invalidateOnRefresh: true,
              },
            }
          );
        });

        const portal = root.querySelector(".letter-portal");
        const portalLetter = root.querySelector(".portal-letter");
        const portalDialogue = root.querySelector(".portal-dialogue");
        const portalNextImage = root.querySelector(".portal-next-image");
        const portalMeta = root.querySelectorAll(".portal-meta");
        const portalDialogueCopy = root.querySelectorAll(".portal-dialogue-copy");
        const portalStage = root.querySelector(".portal-stage");

        if (portal && portalLetter && portalDialogue && portalNextImage && portalStage) {
          const stageBounds = portalStage.getBoundingClientRect();
          const letterBounds = portalLetter.getBoundingClientRect();
          const revealX = ((letterBounds.left + letterBounds.width / 2 - stageBounds.left) / stageBounds.width) * 100;
          const revealY = ((letterBounds.top + letterBounds.height / 2 - stageBounds.top) / stageBounds.height) * 100;
          const revealOrigin = `${revealX}% ${revealY}%`;

          gsap.set(portalNextImage, {
            clipPath: `circle(0vmax at ${revealOrigin})`,
          });

          gsap.timeline({
            scrollTrigger: {
              trigger: portal,
              start: "top top",
              end: "+=185%",
              pin: true,
              scrub: 1.1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
            // Hide the surrounding sentence first so it never ghosts behind the opening.
            .to(portalDialogueCopy, { opacity: 0, ease: "none" }, 0)
            .to(portalMeta, { opacity: 0, ease: "none" }, 0.02)
            // The black lowercase o enlarges while the next scene opens beneath it.
            .to(portalLetter, { fontSize: "70em", opacity: 0, ease: "none", force3D: false }, 0.02)
            .to(portalNextImage, { clipPath: `circle(150vmax at ${revealOrigin})`, ease: "none" }, 0.04);
        }

        root.querySelectorAll("[data-float]").forEach((element) => {
          gsap.to(element, {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        });

        root.querySelectorAll("[data-image-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { scale: 1.12 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: "top bottom",
                end: "bottom top",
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
    const refreshTimer = window.setTimeout(refresh, 450);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(refreshTimer);
      context.revert();
    };
  }, []);

  useEffect(() => {
    const progress = rootRef.current?.querySelector(".scroll-progress");
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) {
        progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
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

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion || !cursorRef.current || !cursorDotRef.current) return undefined;

    document.body.classList.add("has-custom-cursor");
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let frame = 0;

    const move = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursorDotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
    };
    const animate = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(animate);
    };
    const hoverIn = (event) => {
      if (event.target.closest("a, button, input, textarea, select, [role='button']")) cursorRef.current?.classList.add("cursor-hover");
    };
    const hoverOut = (event) => {
      if (event.target.closest("a, button, input, textarea, select, [role='button']")) cursorRef.current?.classList.remove("cursor-hover");
    };

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("pointerover", hoverIn);
    document.addEventListener("pointerout", hoverOut);
    frame = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("pointerover", hoverIn);
      document.removeEventListener("pointerout", hoverOut);
      cancelAnimationFrame(frame);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleEnquiry = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");

    const subject = encodeURIComponent(`Furniture enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    setFormStatus("Opening your email application...");
    window.location.href =
      `mailto:hello@woodcraft.studio?subject=${subject}&body=${body}`;
  };

  const chooseUpholstery = (value) => {
    setUpholstery(value);
    setProductColorSelections((current) => ({ ...current, [selectedProduct.id]: value }));
    if (heroProduct.id === selectedProduct.id) {
      const matchingColor = upholsteryColors.findIndex((item) => item.value === value);
      if (matchingColor >= 0) setHeroColorIndex(matchingColor);
    }
  };

  const chooseProduct = (index) => {
    const product = products[index];
    const savedColor = productColorSelections[product.id] || upholsteryColors[0].value;
    const savedColorIndex = Math.max(0, upholsteryColors.findIndex((item) => item.value === savedColor));
    setActive(index);
    setHeroProductIndex(index);
    setHeroColorIndex(savedColorIndex);
    setUpholstery(savedColor);
    setSelectedMaterialFinish("Natural");
  };

  const nextProduct = () => {
    const next = (active + 1) % products.length;
    const currentColor = heroColor.value;
    setActive(next);
    setHeroProductIndex(next);
    setUpholstery(currentColor);
    setProductColorSelections((current) => ({ ...current, [products[next].id]: currentColor }));
  };

  const previousProduct = () => {
    const previous = (active - 1 + products.length) % products.length;
    const currentColor = heroColor.value;
    setActive(previous);
    setHeroProductIndex(previous);
    setUpholstery(currentColor);
    setProductColorSelections((current) => ({ ...current, [products[previous].id]: currentColor }));
  };

  return (
    <div className="site-shell" ref={rootRef}>
      <div className="intro-loader" aria-hidden="true">
        <span className="intro-loader-mark">W.</span>
        <span className="intro-loader-name">WOODCRAFT STUDIO</span>
        <span className="intro-loader-line" />
      </div>
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
      <div ref={cursorDotRef} className="custom-cursor-dot" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />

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
            <small>STUDIO / INDIA</small>
          </span>
        </a>

        <nav
          className={`main-nav ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#collection" onClick={() => setMenuOpen(false)}>Collection</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#craft" onClick={() => setMenuOpen(false)}>Craft</a>
        </nav>

        <div className="header-actions">
          <button className="header-contact" onClick={() => goTo("contact")}>
            Start a project <ArrowUpRight size={16} strokeWidth={1.6} />
          </button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-meta">
            <span>INDEPENDENT FURNITURE STUDIO</span>
            <span>EST. 2025&nbsp; / &nbsp;INDIA</span>
          </div>

          <div className="hero-layout">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span className="kicker-line" />
                MADE WITH INTENTION. BUILT TO BELONG.
              </p>

              <h1 className="hero-title">
                <span className="hero-title-line">Objects</span>
                <span className="hero-title-line hero-title-accent">with a</span>
                <span className="hero-title-line">point of view<span className="hero-period">.</span></span>
              </h1>

              <div className="hero-copy-bottom">
                <p>
                  Furniture shaped by material, guided by purpose and made for
                  the rhythm of everyday life.
                </p>
                <button className="round-link" onClick={() => goTo("collection")} aria-label="Explore the collection">
                  <ArrowDownRight size={23} />
                </button>
              </div>
            </div>

            <div className="hero-visual-column">
              <div className="hero-scene-frame hero-product-frame" style={{ background: selectedWallColor.value }}>
                <div
                  className="hero-chair-scene real-furniture-preview"
                    aria-label={`${heroProduct.name} in ${heroColor.name} upholstery`}
                >
                  <img
                    key={`hero-${heroProduct.id}`}
                    className="real-furniture-image"
                    src={getProductImage(heroProduct)}
                    alt={`${heroProduct.name}, ${heroColor.name} colour variant`}
                    loading="eager"
                    style={{ filter: getFurnitureFilter(heroColor.value) }}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = heroProduct.image;
                      event.currentTarget.style.filter = "none";
                    }}
                  />
                </div>
                <div className="scene-topline">
                  <span>OBJECT STUDY</span>
                  <span>THE WOODCRAFT COLLECTION</span>
                </div>
                <div className="hero-colour-panel" aria-label="Furniture and wall colour options">
                  <div className="hero-colour-group">
                    <span>FURNITURE COLOUR</span>
                    <div className="hero-colour-swatches">
                      {upholsteryColors.map((finish, index) => (
                        <button
                          key={finish.value}
                          type="button"
                          className={`hero-colour-swatch ${heroColorIndex === index ? "is-active" : ""}`}
                          style={{ "--swatch": finish.value }}
                          onClick={() => {
                            setHeroColorIndex(index);
                            setUpholstery(finish.value);
                            setProductColorSelections((current) => ({
                              ...current,
                              ...Object.fromEntries(products.map((product) => [product.id, finish.value])),
                            }));
                          }}
                          aria-label={`Preview furniture in ${finish.name}`}
                          aria-pressed={heroColorIndex === index}
                        />
                      ))}
                    </div>
                    <small>{heroColor.name}</small>
                  </div>
                  <div className="hero-colour-group wall-colour-group">
                    <span>WALL COLOUR</span>
                    <div className="hero-colour-swatches wall-colour-swatches">
                      {wallColors.map((finish) => (
                        <button
                          key={finish.value}
                          type="button"
                          className={`hero-colour-swatch wall-colour-swatch ${selectedWallColor.value === finish.value ? "is-active" : ""}`}
                          style={{ "--swatch": finish.value }}
                          onClick={() => setSelectedWallColor(finish)}
                          aria-label={`Preview ${finish.name} wall colour`}
                          aria-pressed={selectedWallColor.value === finish.value}
                        />
                      ))}
                    </div>
                    <small>{selectedWallColor.name}</small>
                  </div>
                </div>
                <div className="scene-bottomline">
                  <span>{heroProduct.name.toUpperCase()}</span>
                  <span>{heroProduct.price}</span>
                </div>
              </div>
              <div className="hero-caption">
                <span>DESIGNED TO BE LIVED WITH.</span>
                <span>NOT JUST LOOKED AT.</span>
              </div>
            </div>
          </div>

          <div className="hero-footer">
            <span>THOUGHTFUL FORMS</span>
            <span className="hero-footer-center">HONEST MATERIALS&nbsp; · &nbsp;EVERYDAY RITUALS</span>
            <button onClick={() => goTo("story")}>DISCOVER THE STUDIO <ArrowDownRight size={15} /></button>
          </div>
        </section>

        <div className="ticker-band" aria-label="Woodcraft design principles">
          <div className="ticker-track" aria-hidden="true">
            {Array.from({ length: 2 }).map((_, index) => (
              <span className="ticker-group" key={index}>
                <strong>FORM THAT FEELS RIGHT</strong><i>✳</i>
                <strong>MADE TO LIVE WITH</strong><i>✳</i>
                <strong>HONEST BY NATURE</strong><i>✳</i>
                <strong>BUILT TO BELONG</strong><i>✳</i>
              </span>
            ))}
          </div>
        </div>

        <section className="intro-section" id="story">
          <div className="intro-index" data-reveal>
            <span>THE PHILOSOPHY</span>
            <span>LESS, BUT BETTER.</span>
          </div>
          <div className="intro-content" data-reveal>
            <p className="section-kicker">A DIFFERENT WAY TO THINK ABOUT FURNITURE</p>
            <h2>
              A room is never
              <br />
              just a room. It is
              <br />
              <em>how life happens.</em>
            </h2>
            <div className="intro-bottom">
              <span className="intro-mark">W<span>.</span></span>
              <p>
                We believe the best objects do more than occupy a space. They
                become part of its memories, its quiet mornings and its
                everyday rituals. That is where thoughtful design begins.
              </p>
            </div>
          </div>
          <div className="intro-side-note" data-float>
            <span>FORM FOLLOWS FEELING</span>
            <span>↘</span>
          </div>
        </section>

        <section className="letter-portal" aria-label="A letter opens into the collection">
          <div className="portal-stage">
            <img
              className="portal-next-image"
              src={storyImages.portal.image}
              alt="A thoughtfully furnished living room opening into the collection"
              loading="lazy"
            />
            <div className="portal-meta">
              <span>A NEW PERSPECTIVE</span>
              <span>SCROLL TO DISCOVER</span>
            </div>
            <p className="portal-dialogue">
              <span className="portal-dialogue-copy">We make r</span><span className="portal-letter" aria-label="o">o</span><span className="portal-dialogue-copy">om for living.</span>
            </p>
            <div className="portal-footer portal-meta">
              <span>WOODCRAFT STUDIO</span>
              <span>FORM / MATERIAL / LIVING</span>
            </div>
          </div>
        </section>

        <section className="collection-section" id="collection">
          <div className="section-heading-row" data-reveal>
            <div>
              <p className="section-kicker">THE COLLECTION</p>
              <h2>Made for the way<br /><em>you live.</em></h2>
            </div>
            <p className="section-intro-copy">
              Considered pieces. Natural textures. Forms that feel at home,
              wherever home happens to be.
            </p>
          </div>

          <div className="product-showcase" data-reveal>
            <div
              className="showcase-scene real-showcase-scene"
              style={{ background: selectedWallColor.value }}
            >
              <div className="showcase-scene-top">
                <span>FURNITURE IN CONTEXT</span>
                <span>SELECTED OBJECT</span>
              </div>
              <div className="showcase-furniture-image-wrap">
                <img
                  key={selectedProduct.id}
                  className="showcase-furniture-image"
                  src={getProductImage(selectedProduct)}
                  alt={selectedProduct.alt}
                  loading="lazy"
                  style={{ filter: getFurnitureFilter(upholstery) }}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = selectedProduct.image;
                    event.currentTarget.style.filter = "none";
                  }}
                />
              </div>
              <div className="showcase-scene-foot">
                <span>WOODCRAFT / OBJECT STUDY</span>
                <span>INTERIOR VIEW</span>
              </div>
            </div>

            <div className="showcase-details">
              <div className="showcase-details-top">
                <span>FEATURED OBJECT</span>
                <span>THE SELECTED PIECE</span>
              </div>
              <div className="showcase-main">
                <p className="product-category">{selectedProduct.category}</p>
                <h3>{selectedProduct.name}</h3>
                <p className="showcase-material">{selectedProduct.material}</p>
                <p className="showcase-description">{selectedProduct.detail}</p>
                <div className="showcase-price">
                  <span>STARTING FROM</span>
                  <strong>{selectedProduct.price}</strong>
                </div>
              </div>

              <div className="finish-picker">
                <div className="finish-picker-label">
                  <span>UPHOLSTERY FINISH</span>
                  <span>{upholsteryColors.find((item) => item.value === upholstery)?.name}</span>
                </div>
                <div className="finish-swatches">
                  {upholsteryColors.map((finish) => (
                    <button
                      key={finish.value}
                      className={`finish-swatch ${upholstery === finish.value ? "is-selected" : ""}`}
                      style={{ "--swatch": finish.value }}
                      onClick={() => chooseUpholstery(finish.value)}
                      aria-label={`Select ${finish.name} upholstery`}
                      aria-pressed={upholstery === finish.value}
                    >
                      {upholstery === finish.value && <Check size={13} />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="showcase-controls">
                <span>EXPLORE THE OBJECTS</span>
                <div className="product-arrows">
                  <button onClick={previousProduct} aria-label="Previous product"><ArrowLeft size={19} /></button>
                  <button onClick={nextProduct} aria-label="Next product"><ArrowRight size={19} /></button>
                </div>
              </div>
            </div>
          </div>

          <div className="collection-grid-heading" data-reveal>
            <div>
              <p className="section-kicker">THE COMPLETE EDIT</p>
              <h3>Find your form.</h3>
            </div>
            <button
              className="view-all-button"
              type="button"
              onClick={() => setShowAllProducts((current) => !current)}
              aria-expanded={showAllProducts}
            >
              {showAllProducts ? "SHOW FEWER" : "VIEW ALL FURNITURE"} <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="product-grid" aria-live="polite">
            {visibleProducts.map((product, index) => {
              const ProductIcon = product.icon;
              const selectedColorValue = productColorSelections[product.id] || upholsteryColors[0].value;
              const selectedColor = upholsteryColors.find((item) => item.value === selectedColorValue) || upholsteryColors[0];
              const isExpanded = active === index;
              return (
                <article className={`product-card-wrap ${isExpanded ? "is-expanded" : ""}`} key={product.id}>
                  <button
                    className={`product-card ${isExpanded ? "product-card-active" : ""}`}
                    type="button"
                    onClick={() => {
                      shouldScrollToProductOptions.current = true;
                      chooseProduct(index);
                      if (active === index) {
                        window.requestAnimationFrame(() => {
                          document.getElementById(`product-options-${product.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
                        });
                      }
                    }}
                    aria-expanded={isExpanded}
                    aria-label={`View ${product.name} colour options`}
                  >
                    <div
                      className="product-card-visual"
                      style={isExpanded ? { background: selectedWallColor.value } : undefined}
                    >
                      <img
                        src={getProductImage(product)}
                        alt={`${product.name}, ${selectedColor.name} colour variant`}
                        loading="lazy"
                        style={{ filter: getFurnitureFilter(selectedColorValue) }}
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = product.image;
                          event.currentTarget.style.filter = "none";
                        }}
                      />
                      <span className="product-card-icon"><ProductIcon size={19} strokeWidth={1.5} /></span>
                      <span className="product-card-open"><ArrowUpRight size={19} /></span>
                    </div>
                    <div className="product-card-details">
                      <div>
                        <span>{product.category}</span>
                        <h4>{product.name}</h4>
                      </div>
                      <strong>{product.price}</strong>
                    </div>
                  </button>
                  {isExpanded && (
                    <div id={`product-options-${product.id}`} className="product-inline-options" aria-label={`${product.name} colour variants`}>
                      <div className="product-inline-heading">
                        <span>CHOOSE YOUR COLOUR</span>
                        <strong>{selectedColor.name}</strong>
                      </div>
                      <div className="product-inline-swatches">
                        {upholsteryColors.map((finish) => (
                          <button
                            key={finish.value}
                            type="button"
                            className={`product-inline-swatch ${selectedColorValue === finish.value ? "is-selected" : ""}`}
                            style={{ "--swatch": finish.value }}
                            onClick={() => chooseProductColor(product.id, finish.value)}
                            aria-label={`Show ${product.name} in ${finish.name}`}
                            aria-pressed={selectedColorValue === finish.value}
                          />
                        ))}
                      </div>
                      <div className="product-inline-wall-group">
                        <div className="product-inline-heading product-inline-wall-heading">
                          <span>WALL COLOUR</span>
                          <strong>{selectedWallColor.name}</strong>
                        </div>
                        <div className="product-inline-swatches product-inline-wall-swatches">
                          {wallColors.map((finish) => (
                            <button
                              key={finish.value}
                              type="button"
                              className={`product-inline-swatch ${selectedWallColor.value === finish.value ? "is-selected" : ""}`}
                              style={{ "--swatch": finish.value }}
                              onClick={() => setSelectedWallColor(finish)}
                              aria-label={`Preview ${product.name} with ${finish.name} wall colour`}
                              aria-pressed={selectedWallColor.value === finish.value}
                            />
                          ))}
                        </div>
                      </div>
                      <p>{product.detail}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
          <p className="collection-note">
            Select any furniture piece to open its colour options directly below it.
          </p>
        </section>

        <section className="craft-section" id="craft">
          <div className="craft-image">
            <img src={storyImages.craft.image} alt={storyImages.craft.alt} loading="lazy" data-image-reveal />
            <div className="craft-image-shade" />
          </div>
          <div className="craft-watermark" aria-hidden="true">CRAFT</div>
          <div className="craft-content" data-reveal>
            <p className="section-kicker">THE ART OF MAKING</p>
            <h2>Beauty lives<br />in the <em>details.</em></h2>
            <p className="craft-description">
              A beautiful object begins with a good decision: the right
              material, the right proportion, the right reason for every line.
              We keep the process thoughtful, and let the material speak.
            </p>
            <button className="light-link" onClick={() => goTo("values")}>
              WHAT WE BELIEVE <ArrowUpRight size={17} />
            </button>
          </div>
          <div className="craft-footer">
            <span>MATERIAL / FORM / FUNCTION</span>
            <span>MADE TO LIVE WITH.</span>
          </div>
        </section>

        <section className="values-section" id="values">
          <div className="values-header" data-reveal>
            <p className="section-kicker">OUR DESIGN LANGUAGE</p>
            <h2>Good things<br /><em>feel right.</em></h2>
          </div>
          <div className="values-grid">
            <button
              type="button"
              className={`value-card ${activeValue === 0 ? "is-active" : ""}`}
              data-reveal
              onClick={() => setActiveValue(activeValue === 0 ? null : 0)}
              aria-expanded={activeValue === 0}
            >
              <span className="value-symbol">◌</span>
              <h3>Material honesty.</h3>
              <p>Natural textures, thoughtful finishes and materials chosen to age with grace.</p>
              <span className="value-card-action">EXPLORE THE MATERIAL <ArrowUpRight size={15} /></span>
            </button>
            <button
              type="button"
              className={`value-card ${activeValue === 1 ? "is-active" : ""}`}
              data-reveal
              onClick={() => setActiveValue(activeValue === 1 ? null : 1)}
              aria-expanded={activeValue === 1}
            >
              <span className="value-symbol">⌁</span>
              <h3>Purposeful forms.</h3>
              <p>Every curve and proportion has a reason. Nothing is there just to fill a space.</p>
              <span className="value-card-action">EXPLORE THE FORM <ArrowUpRight size={15} /></span>
            </button>
            <button
              type="button"
              className={`value-card ${activeValue === 2 ? "is-active" : ""}`}
              data-reveal
              onClick={() => setActiveValue(activeValue === 2 ? null : 2)}
              aria-expanded={activeValue === 2}
            >
              <span className="value-symbol">✳</span>
              <h3>Everyday living.</h3>
              <p>Objects designed around real rooms, familiar rituals and the people who use them.</p>
              <span className="value-card-action">SEE IT IN A ROOM <ArrowUpRight size={15} /></span>
            </button>
          </div>
          {activeValue !== null && (() => {
            const examples = [
              { productIndex: 1, title: "Honest materials, made visible.", copy: "The Forma Table lets the warmth and grain of natural timber remain part of the design.", image: products[1].image, alt: products[1].alt },
              { productIndex: 0, title: "A shape with a reason.", copy: "The Cove Chair balances a sculpted frame with a generous, welcoming seat.", image: products[0].image, alt: products[0].alt },
              { productIndex: 2, title: "Designed around real rooms.", copy: "The Haven Sofa brings a relaxed, useful centre to the everyday living space.", image: products[2].image, alt: products[2].alt },
            ];
            const example = examples[activeValue];
            return (
              <div className="value-example" key={activeValue}>
                <div className="value-example-image"><img src={example.image} alt={example.alt} loading="lazy" /></div>
                <div className="value-example-copy">
                  <span>DESIGN IN PRACTICE</span>
                  <h3>{example.title}</h3>
                  <p>{example.copy}</p>
                  <button type="button" onClick={() => { chooseProduct(example.productIndex); goTo("collection"); }}>
                    EXPLORE THIS PIECE <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            );
          })()}
        </section>

        <section className="closing-statement" aria-label="Woodcraft closing statement">
          <p className="section-kicker">A THOUGHT TO TAKE WITH YOU</p>
          <h2>Make space for<br /><em>what matters.</em></h2>
          <span className="closing-mark" aria-hidden="true">W.</span>
          <p className="closing-caption">GOOD DESIGN IS FELT, LONG AFTER IT IS SEEN.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-topline" data-reveal>
            <span>BEGIN A CONVERSATION</span>
            <span>GOOD DESIGN STARTS WITH A QUESTION.</span>
          </div>
          <div className="contact-layout">
            <div className="contact-copy" data-reveal>
              <p className="section-kicker">HAVE SOMETHING IN MIND?</p>
              <h2>Let's make<br /><em>room for it.</em></h2>
              <p className="contact-description">
                Tell us what you're looking for. A particular piece, a space
                that needs a little thought, or an idea taking shape — we'd
                love to hear about it.
              </p>
              <a className="contact-email" href="mailto:hello@woodcraft.studio">
                hello@woodcraft.studio <ArrowUpRight size={18} />
              </a>
            </div>

            <form className="contact-form" onSubmit={handleEnquiry} data-reveal>
              <label htmlFor="contact-name">YOUR NAME</label>
              <input id="contact-name" name="name" type="text" placeholder="Your name" required />

              <label htmlFor="contact-email">EMAIL ADDRESS</label>
              <input id="contact-email" name="email" type="email" placeholder="you@example.com" required />

              <label htmlFor="contact-message">TELL US A LITTLE MORE</label>
              <textarea id="contact-message" name="message" rows="4" placeholder="What do you have in mind?" required />

              <button className="submit-button" type="submit">
                SEND ENQUIRY <ArrowUpRight size={18} />
              </button>
              <p className="form-status" aria-live="polite">{formStatus}</p>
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
            <span className="footer-brand-symbol">W.</span>
            <span><strong>WOODCRAFT STUDIO</strong><small>OBJECTS FOR LIVING.</small></span>
          </a>
          <p>Made with intention.<br />Designed to belong.</p>
          <button className="back-to-top" onClick={() => goTo("home")}>
            BACK TO TOP <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="footer-bottom">
          <span>© 2026 WOODCRAFT STUDIO</span>
          <span>FORM / MATERIAL / LIVING</span>
          <a href="mailto:hello@woodcraft.studio">GET IN TOUCH ↗</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
