
"use client";

import { motion } from "framer-motion";

export default function Home() {
  const projects = [
    {
      title: "Blacktown Hospital Works Support",
      image: "https://fv.com.au/hubfs/Blacktown%20Hospital%20compressed.jpg",
      location: "Blacktown, NSW",
    },
    {
      title: "Sydney Uni Building G04 Bathroom Refurbishment",
      image: "https://www.sydney.edu.au/content/dam/campus-facilities-and-amenities/buildings/wilkinson-building.jpg",
      location: "Camperdown, NSW",
    },
    {
      title: "Bondi Pavilion Full Refurbishment",
      image: "https://media4.architecturemedia.net/site_media/media/cache/a6/26/a6264a2aaa10eeb4dca381f58c764529.jpg",
      location: "Bondi, NSW",
    },
    {
      title: "Villawood Detention Centre Stage 2",
      image: "https://lirp.cdn-website.com/83ecb7e2/dms3rep/multi/opt/img01-453x292-1920w.jpg",
      location: "Villawood, NSW",
    }
  ];

  return (
    <main>
      <section style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2200&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        color: "white",
        display: "flex",
        alignItems: "center",
        padding: "80px"
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            maxWidth: "900px",
            background: "rgba(0,0,0,0.55)",
            padding: "40px",
            borderRadius: "24px"
          }}
        >
          <h1 style={{ fontSize: "72px", lineHeight: 1.1 }}>
            Structural Engineering Solutions Designed Around Real Construction Outcomes
          </h1>

          <p style={{ fontSize: "22px", lineHeight: 1.7 }}>
            Residential Engineering & Construction Support Consultancy
          </p>
        </motion.div>
      </section>

      <section style={{ padding: "100px 60px", background: "#f1f5f9" }}>
        <h2 style={{ fontSize: "52px", marginBottom: "60px" }}>
          Projects
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
          gap: "40px"
        }}>
          {projects.map((project) => (
            <div key={project.title} style={{
              background: "white",
              borderRadius: "30px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
            }}>
              <img
                src={project.image}
                style={{
                  width: "100%",
                  height: "260px",
                  objectFit: "cover"
                }}
              />

              <div style={{ padding: "30px" }}>
                <p style={{ color: "#64748b" }}>{project.location}</p>
                <h3 style={{ fontSize: "28px" }}>{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "100px 60px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "50px",
          alignItems: "center"
        }}>
          <div>
            <h2 style={{ fontSize: "54px", marginBottom: "30px" }}>
              A Structured Approach To Project Delivery
            </h2>

            <p style={{ fontSize: "20px", lineHeight: 1.8 }}>
              Practical engineering support from design through construction.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1800&auto=format&fit=crop"
            style={{
              width: "100%",
              borderRadius: "30px",
              height: "320px",
              objectFit: "cover"
            }}
          />
        </div>
      </section>

      <section style={{ padding: "100px 60px", background: "#f8fafc" }}>
        <h2 style={{ fontSize: "50px", marginBottom: "30px" }}>Contact</h2>

        <p>0402766466</p>
        <p>office@ahcinterior.com.au</p>
        <p>Unit G01, 5 Money Close, Rouse Hill NSW 2155</p>
      </section>
    </main>
  );
}
