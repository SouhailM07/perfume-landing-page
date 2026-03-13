import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Mic,
  Play,
  Heart,
  ShoppingCart,
  ArrowUpRight,
  Leaf,
  Star,
  Sparkles,
  Instagram,
  Twitter,
  Facebook,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

function App() {
  const [activeCategory, setActiveCategory] = useState("Vanilla");

  const categories = ["Jasmine", "Rose", "Vanilla", "Melon", "Amber"];

  const collection = [
    { name: "Pure Vanilla", image: "/main_bottle.png", type: "Eau De Parfum" },
    {
      name: "Midnight Rose",
      image: "/product_rose.png",
      type: "Intense Extract",
    },
    {
      name: "White Jasmine",
      image: "/product_jasmine.png",
      type: "Natural Extract",
    },
  ];

  // Stagger variants for the staggered entrance animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <div
      className="min-h-screen relative bg-[#1c261d]"
      style={{ width: "100%", overflowX: "hidden" }}
    >
      {/* SECTION 1: HERO */}
      <section
        className="relative w-full min-h-screen hero-section"
        style={{
          padding: "2rem 4rem",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* HEADER */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-between items-center z-20 relative border-b border-white/10 pb-6 hero-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            paddingBottom: "1.5rem",
            position: "relative",
            zIndex: 20,
          }}
        >
          {/* Logo */}
          <div
            style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                border: "1px solid white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                transform: "rotate(45deg)",
              }}
            >
              <span
                style={{
                  transform: "rotate(-45deg)",
                  fontSize: "1.2rem",
                  fontWeight: 600,
                }}
              >
                N
              </span>
            </div>
            <span style={{ fontSize: "1.5rem", fontWeight: 500 }}>Neroly</span>
          </div>

          {/* Center Nav */}
          <div
            className="hide-on-mobile"
            style={{ display: "flex", gap: "1rem" }}
          >
            <button
              style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.1)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
              }}
            >
              <Home size={20} />
              <span
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "12px",
                  width: "6px",
                  height: "6px",
                  backgroundColor: "#FF8A00",
                  borderRadius: "50%",
                }}
              ></span>
            </button>
            <button
              style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.05)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
              }}
            >
              <Mic size={20} />
            </button>
            <button
              style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.05)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
              }}
            >
              <Play size={20} />
            </button>
          </div>

          {/* Right Actions */}
          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.05)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
              }}
            >
              <Heart size={20} color="#FF8A00" fill="#FF8A00" />
            </button>
            <button
              style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.05)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
              }}
            >
              <ShoppingCart size={20} />
            </button>
          </div>
        </motion.header>

        {/* HERO MAIN CONTENT */}
        <div
          className="hero-content"
          style={{
            position: "relative",
            marginTop: "4rem",
            flex: 1,
            display: "flex",
          }}
        >
          {/* Background typographic styling */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="font-serif portrait:hidden"
            style={{
              position: "absolute",
              right: "-5%",
              top: "30%",
              fontSize: "18vw",
              lineHeight: 1,
              color: "rgba(255,255,255,0.9)",
              zIndex: 1,
              pointerEvents: "none",
              mixBlendMode: "overlay",
            }}
          >
            Perfume
          </motion.div>

          {/* Left Section (Categories & Hero Text) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="hero-left"
            style={{
              flex: 1,
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Categories */}
            <motion.div
              variants={itemVariants}
              className="cat-buttons"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
                maxWidth: "300px",
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "8px 20px",
                    borderRadius: "24px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    background:
                      activeCategory === cat
                        ? "#FF8A00"
                        : "rgba(255,255,255,0.05)",
                    color: "white",
                    fontWeight: 500,
                    transition: "all 0.3s ease",
                  }}
                >
                  {cat}
                </button>
              ))}
              <button
                style={{
                  padding: "8px 12px",
                  borderRadius: "24px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "transparent",
                  color: "white",
                }}
              >
                <ArrowUpRight size={18} />
              </button>
            </motion.div>

            {/* Hero Text */}
            <motion.div
              variants={itemVariants}
              style={{ marginBottom: "2rem" }}
            >
              <p
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 500,
                  marginBottom: "0.5rem",
                }}
              >
                Where Luxury Meets
              </p>
              <p
                className="font-serif hero-subtitle"
                style={{
                  fontSize: "1.5rem",
                  fontStyle: "italic",
                  color: "rgba(255,255,255,0.7)",
                  marginBottom: "4rem",
                }}
              >
                Everyday Elegance
              </p>
              <h1
                className="hero-title"
                style={{
                  fontSize: "clamp(4rem, 8vw, 8rem)",
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                Neroly
              </h1>
            </motion.div>
          </motion.div>

          {/* Center Section (Main Bottle) */}
          <div
            className="hero-center"
            style={{
              flex: 1,
              position: "relative",
              zIndex: 5,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {/* The main bottle image */}
              <img
                src="/hero.png"
                alt="Neroly Perfume Bottle"
                style={{
                  maxHeight: "90vh",
                  maxWidth: "140%",
                  objectFit: "contain",
                  transform: "rotate(15deg) scale(1.2)",
                  filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.5))",
                }}
              />
              {/* Floating leaf icon */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                  delay: 1,
                }}
                style={{
                  position: "absolute",
                  top: "10%",
                  right: "10%",
                  background: "#FF8A00",
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
                }}
              >
                <Leaf size={20} color="white" />
              </motion.div>
            </motion.div>
          </div>

          {/* Right Section (Product Card) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="hero-right"
            style={{
              flex: 1,
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              justifyContent: "space-between",
            }}
          >
            {/* Glass Card */}
            <div
              className="glass-panel"
              style={{
                padding: "1.5rem",
                borderRadius: "1.2rem",
                width: "320px",
                marginTop: "2rem",
              }}
            >
              <h3
                style={{
                  fontSize: "1.2rem",
                  marginBottom: "1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                Eau De{" "}
                <span className="font-serif italic text-white/80">Perfume</span>
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "200px",
                  borderRadius: "0.8rem",
                  overflow: "hidden",
                  marginBottom: "1rem",
                  background: "#3b2513",
                }}
              >
                <img
                  src="/small_bottle.png"
                  alt="Vanilla Bloom"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.8)" }}
                >
                  Natural Extract
                </span>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <span
                    style={{
                      background: "#FF8A00",
                      padding: "4px 12px",
                      borderRadius: "16px",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                    }}
                  >
                    Vanilla
                  </span>
                  <button
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      border: "1px solid rgba(255,255,255,0.2)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      color: "white",
                    }}
                  >
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="order-now-container"
              style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}
            >
              <button
                style={{
                  background: "#FF8A00",
                  color: "white",
                  padding: "1rem 2rem",
                  borderRadius: "30px",
                  fontWeight: 500,
                  fontSize: "1.1rem",
                  boxShadow: "0 10px 20px rgba(255, 138, 0, 0.3)",
                }}
              >
                Order Now
              </button>
              <button
                style={{
                  width: "54px",
                  height: "54px",
                  borderRadius: "50%",
                  background: "#FF8A00",
                  color: "white",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  boxShadow: "0 10px 20px rgba(255, 138, 0, 0.3)",
                }}
              >
                <ArrowUpRight size={24} />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: COMPOSITION & FEATURES */}
      <section
        className="comp-section"
        style={{
          padding: "8rem 4rem",
          display: "flex",
          alignItems: "center",
          gap: "4rem",
          minHeight: "80vh",
          position: "relative",
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ flex: 1 }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              borderRadius: "20px",
              border: "1px solid rgba(255,255,255,0.2)",
              marginBottom: "2rem",
            }}
          >
            <Sparkles size={16} color="#FF8A00" />
            <span
              style={{
                fontSize: "0.9rem",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              The Composition
            </span>
          </div>

          <h2
            className="font-serif comp-title"
            style={{ fontSize: "4rem", lineHeight: 1.1, marginBottom: "2rem" }}
          >
            A Symphony of <br />
            <span style={{ color: "#FF8A00", fontStyle: "italic" }}>
              Rare Notes
            </span>
          </h2>

          <p
            className="comp-desc"
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.8,
              marginBottom: "3rem",
              maxWidth: "500px",
            }}
          >
            Crafted by master perfumers using only the finest organic extracts.
            Our signature blend transitions from vibrant top notes to a deep,
            lingering base that endures from dawn until dusk.
          </p>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            {[
              { title: "Top Notes", desc: "Bergamot, Pink Pepper", pct: "20%" },
              {
                title: "Heart Notes",
                desc: "Jasmine, Turkish Rose",
                pct: "45%",
              },
              {
                title: "Base Notes",
                desc: "Madagascar Vanilla, Amber",
                pct: "35%",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  borderBottom: "1px solid rgba(255,255,255,0.1)",
                  paddingBottom: "1rem",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    color: "#FF8A00",
                    fontWeight: 600,
                    fontFamily: "serif",
                  }}
                >
                  0{i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: "1.2rem", marginBottom: "0.25rem" }}>
                    {item.title}
                  </h4>
                  <p
                    style={{
                      color: "rgba(255,255,255,0.5)",
                      fontSize: "0.9rem",
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
                <div
                  style={{
                    fontSize: "1.2rem",
                    color: "rgba(255,255,255,0.3)",
                    fontWeight: 300,
                  }}
                >
                  {item.pct}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="comp-image-container"
          style={{
            flex: 1,
            position: "relative",
            height: "600px",
            borderRadius: "30px",
            overflow: "hidden",
          }}
        >
          {/* Using the generated vanilla ingredient image here */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to right, #1c261d, transparent)",
              zIndex: 1,
            }}
          ></div>
          <img
            src="/ingredient_vanilla.png"
            alt="Vanilla Extract"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />

          <div
            className="glass-panel"
            style={{
              position: "absolute",
              bottom: "2rem",
              right: "2rem",
              zIndex: 2,
              padding: "1.5rem",
              borderRadius: "20px",
              maxWidth: "250px",
            }}
          >
            <Star
              color="#FF8A00"
              fill="#FF8A00"
              size={24}
              style={{ marginBottom: "1rem" }}
            />
            <p
              className="font-serif italic"
              style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}
            >
              "The finest vanilla I have ever experienced in a fragrance."
            </p>
            <p
              style={{
                fontSize: "0.8rem",
                color: "rgba(255,255,255,0.6)",
                textTransform: "uppercase",
              }}
            >
              — Vogue Beauty
            </p>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3: COLLECTION CAROUSEL */}
      <section
        className="collection-section"
        style={{ padding: "6rem 0", background: "rgba(0,0,0,0.2)" }}
      >
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-[100vw]"
        >
          <div
            className="collection-header"
            style={{
              padding: "0 4rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "4rem",
            }}
          >
            <div>
              <h2
                className="font-serif"
                style={{ fontSize: "3.5rem", marginBottom: "1rem" }}
              >
                The{" "}
                <span style={{ color: "#FF8A00", fontStyle: "italic" }}>
                  Collection
                </span>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.6)", maxWidth: "400px" }}>
                Discover our range of signature scents, each thoughtfully
                formulated to express a unique persona.
              </p>
            </div>
            <div style={{ display: "flex", gap: "1rem", position: "relative" }}>
              <CarouselPrevious
                style={{
                  position: "relative",
                  left: "auto",
                  right: "auto",
                  translate: "none",
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.2)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "white",
                  background: "transparent",
                }}
              />
              <CarouselNext
                style={{
                  position: "relative",
                  left: "auto",
                  right: "auto",
                  translate: "none",
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  background: "#FF8A00",
                  border: "none",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "white",
                }}
              />
            </div>
          </div>

          <CarouselContent
            className="collection-grid  py-[1rem]! "
            style={{
              paddingLeft: "7rem",
              paddingRight: "4rem",
            }}
          >
            {collection.map((item, index) => (
              <CarouselItem
                key={item.name}
                className="md:basis-1/2 mx-2! lg:basis-1/3"
                style={{ minWidth: "350px" }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="duration-200 collection-card hover:scale-105 hover:bg-[rgba(255,255,255,0.05)]"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    borderRadius: "24px",
                    padding: "2rem",
                    cursor: "pointer",
                    height: "100%",
                  }}
                >
                  <div
                    style={{
                      height: "300px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      marginBottom: "2rem",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="rounded-lg"
                      style={{
                        maxHeight: "100%",
                        maxWidth: "100%",
                        objectFit: "contain",
                        filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.4))",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                    }}
                  >
                    <div>
                      <p
                        style={{
                          color: "#FF8A00",
                          fontSize: "0.8rem",
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                          marginBottom: "0.5rem",
                        }}
                      >
                        {item.type}
                      </p>
                      <h3 className="font-serif" style={{ fontSize: "1.8rem" }}>
                        {item.name}
                      </h3>
                    </div>
                    <button
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        background: "rgba(255,255,255,0.1)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        color: "white",
                      }}
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      {/* SECTION 4: BRAND STORY BANNER */}
      <section
        className="brand-section"
        style={{
          position: "relative",
          height: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <img
          src="/brand_bg.png"
          alt="Brand Story Background"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.6,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, #1c261d, transparent, #1c261d)",
            opacity: 0.8,
          }}
        ></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="brand-content"
          style={{
            position: "relative",
            zIndex: 10,
            textAlign: "center",
            maxWidth: "800px",
            padding: "2rem",
          }}
        >
          <div
            style={{
              width: "60px",
              height: "60px",
              border: "1px solid #FF8A00",
              margin: "0 auto 2rem auto",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              transform: "rotate(45deg)",
            }}
          >
            <span
              style={{
                transform: "rotate(-45deg)",
                fontSize: "1.5rem",
                fontWeight: 600,
                color: "#FF8A00",
              }}
            >
              N
            </span>
          </div>
          <h2
            className="font-serif brand-title"
            style={{ fontSize: "3rem", marginBottom: "1.5rem" }}
          >
            Crafting Elegance Since 1994
          </h2>
          <p
            className="brand-subtitle"
            style={{
              fontSize: "1rem",
              color: "rgba(255,255,255,0.8)",
              lineHeight: 1.6,
              marginBottom: "2rem",
              padding: "0 1rem",
            }}
          >
            We believe that a scent is an invisible garment that defines your
            presence. Born in the heart of Grasse, our perfumes are a
            celebration of nature's finest elements, blended with century-old
            traditions.
          </p>
          <button
            style={{
              padding: "1rem 2.5rem",
              borderRadius: "30px",
              border: "1px solid white",
              background: "transparent",
              color: "white",
              fontWeight: 500,
              fontSize: "1rem",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Discover Our Heritage
          </button>
        </motion.div>
      </section>

      {/* SECTION 5: FOOTER */}
      <footer
        className="footer-container"
        style={{
          padding: "6rem 4rem 2rem 4rem",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          background: "#141c15",
        }}
      >
        <div
          className="footer-links"
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "4rem",
            marginBottom: "6rem",
          }}
        >
          <div style={{ flex: "1 1 300px" }}>
            <h2
              className="font-serif"
              style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}
            >
              Neroly
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.6,
                marginBottom: "2rem",
                maxWidth: "300px",
              }}
            >
              Elevating the everyday with masterful fragrance creation.
              Sustainable, cruelty-free, and distinctly you.
            </p>
            <div style={{ display: "flex", gap: "1rem" }}>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.05)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Instagram size={18} />
              </div>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.05)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Facebook size={18} />
              </div>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.05)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Twitter size={18} />
              </div>
            </div>
          </div>

          <div style={{ flex: "1 1 150px" }}>
            <h4
              style={{
                fontSize: "1.1rem",
                marginBottom: "1.5rem",
                color: "white",
              }}
            >
              Explore
            </h4>
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              <li>The Collection</li>
              <li>Our Story</li>
              <li>Sourcing</li>
              <li>Stores</li>
            </ul>
          </div>

          <div style={{ flex: "1 1 150px" }}>
            <h4
              style={{
                fontSize: "1.1rem",
                marginBottom: "1.5rem",
                color: "white",
              }}
            >
              Assistance
            </h4>
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              <li>Contact Us</li>
              <li>Shipping & Returns</li>
              <li>FAQ</li>
              <li>Track Order</li>
            </ul>
          </div>

          <div style={{ flex: "1 1 350px" }}>
            <h4
              style={{
                fontSize: "1.1rem",
                marginBottom: "1.5rem",
                color: "white",
              }}
            >
              Join The Club
            </h4>
            <p
              style={{ color: "rgba(255,255,255,0.6)", marginBottom: "1.5rem" }}
            >
              Subscribe to receive updates on new launches and exclusive access.
            </p>
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid rgba(255,255,255,0.3)",
                paddingBottom: "0.5rem",
              }}
            >
              <input
                type="email"
                placeholder="Email Address"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "white",
                  flex: 1,
                  outline: "none",
                }}
              />
              <button
                style={{
                  color: "#FF8A00",
                  fontWeight: 600,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  fontSize: "0.9rem",
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div
          className="footer-bottom"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.05)",
            paddingTop: "2rem",
            color: "rgba(255,255,255,0.4)",
            fontSize: "0.9rem",
          }}
        >
          <p>&copy; 2026 Neroly Parfums. All rights reserved.</p>
          <div style={{ display: "flex", gap: "2rem" }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
