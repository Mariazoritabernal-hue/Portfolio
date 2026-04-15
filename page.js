'use client'
import React, { useState } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: "ballroom",
    title: "La cultura del Ballroom",
    description: "Narrativa pictórica de resistencia e identidad.",
    images: ["/imagenes/ballroom1.jpg"]
  },
  {
    id: "nostalgia",
    title: "Nostalgia y memoria",
    description: "Exploración del paso del tiempo.",
    images: ["/imagenes/nostalgia1.jpg"]
  }
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div style={{background:"black", color:"white", minHeight:"100vh"}}>
      {!selectedProject && (
        <div style={{padding:"40px", textAlign:"center"}}>
          <h1 style={{fontSize:"48px"}}>María Zorita Bernal</h1>
          <p>Portfolio artístico</p>

          <div style={{marginTop:"40px"}}>
            {projects.map((p) => (
              <div key={p.id} onClick={()=>setSelectedProject(p)} style={{cursor:"pointer", margin:"20px"}}>
                <h2>{p.title}</h2>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedProject && !selectedImage && (
        <div style={{padding:"40px"}}>
          <button onClick={()=>setSelectedProject(null)}>← Volver</button>
          <h2>{selectedProject.title}</h2>
          <p>{selectedProject.description}</p>

          {selectedProject.images.map((img, i)=>(
            <img key={i} src={img} style={{width:"300px", cursor:"pointer"}} onClick={()=>setSelectedImage(img)} />
          ))}
        </div>
      )}

      {selectedImage && (
        <div onClick={()=>setSelectedImage(null)} style={{position:"fixed", inset:0, background:"black"}}>
          <img src={selectedImage} style={{maxWidth:"90%", maxHeight:"90%"}} />
        </div>
      )}
    </div>
  );
}
