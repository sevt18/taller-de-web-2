
function desestructuracion(curso) {
    const { titulo, duracion, temas } = curso;
    const [tem1, tema2, tema3] = temas;
    console.log(titulo);    
    console.log(duracion);
    console.log(tem1);      
}
 const curso = {
    titulo: "JavaScript",
    duracion: 40,
    temas: ["Funciones", "Objetos", "Asincronía"]
  };


desestructuracion(curso);