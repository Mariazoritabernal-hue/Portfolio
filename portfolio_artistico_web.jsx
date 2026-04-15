import React, { useState } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: "ballroom",
    title: "La cultura del Ballroom",
    description:
      "Una narrativa pictórica de resistencia, identidad y expresión a través de medios mixtos.",
    images: [
      "https://via.placeholder.com/800x600?text=Ballroom+1",
      "https://via.placeholder.com/800x600?text=Ballroom+2",
      "https://via.placeholder.com/800x600?text=Ballroom+3",
    ],
  },
  {
    id: "nostalgia",
    title: "Nostalgia y memoria",
    description:
      "Exploración del paso del tiempo y los recuerdos a través de la pintura.",
    images: [
      "https://via.placeholder.com/800x600?text=Nostalgia+1",
      "https://via.placeholder.com/800x600?text=Nostalgia+2",
    ],
  },
  {
    id: "tiempo",
    title: "El paso de mi tiempo",
    description:
      "Proyecto escultórico y performativo dividido en tres capítulos: pureza, conflicto y nostalgia.",
    images: [
      "https://via.placeholder.com/800x600?text=Tiempo+1",
      "https://via.placeholder.com/800x600?text=Tiempo+2",
    ],
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="bg-black text-white min-h-screen">
      {/* HOME */}
      {!selectedProject && (
        <div>
          <section className="h-screen flex flex-col justify-center items-center text-center px-6">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl font-bold mb-6"
            >
              María Zorita Bernal
            </motion.h1>
            <p className="opacity-70 max-w-xl">
              Reconectar con lo esencial a través de la pintura, la memoria y el paso del tiempo.
            </p>
          </section>

          {/* PROJECT LIST */}
          <section className="px-6 pb-20">
            <h2 className="text-3xl text-center mb-12">Proyectos</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="bg-zinc-900 p-6 rounded-2xl">
                    <h3 className="text-xl mb-2">{project.title}</h3>
                    <p className="opacity-70 text-sm">
                      {project.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* PROJECT VIEW */}
      {selectedProject && !selectedImage && (
        <div className="px-6 py-20">
          <button
            onClick={() => setSelectedProject(null)}
            className="mb-10 opacity-70"
          >
            ← Volver
          </button>

          <h2 className="text-4xl mb-6">{selectedProject.title}</h2>
          <p className="max-w-2xl opacity-70 mb-10">
            {selectedProject.description}
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {selectedProject.images.map((img, i) => (
              <motion.img
                key={i}
                src={img}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer rounded-xl"
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>
      )}

      {/* IMAGE MODAL */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            className="max-h-[90%] max-w-[90%] rounded-xl"
          />
        </div>
      )}
    </div>
  );
}
