function Projects() {

  const projetos = [
    {
      nome: "Portfólio HTML",
      descricao: "Meu primeiro site",
      link: "https://diogolisboa14.github.io/Portfolio-diogosousalisboa/"
    }
  ];

  return (
    <div>
      <h2>Projetos</h2>

      {projetos.map((p, index) => (
        <div key={index}>
          <p>{p.nome}</p>
          <a href={p.link}>Ver</a>
        </div>
      ))}

    </div>
  );
}

export default Projects;