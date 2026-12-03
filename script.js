const projects = [
  {
    image: 'WhatsApp Image 2026-11-26 at 15.23.57.jpeg',
    kicker: '01 / Retrato',
    title: 'Presença & Identidade',
    description: 'Registro autoral usado como ponto de partida visual para um portfólio que une profissionalismo e personalidade.'
  },
  {
    image: 'WhatsApp Image 2026-11-26 at 15.23.58.jpeg',
    kicker: '02 / Ilustração',
    title: 'Universo Visual',
    description: 'Uma narrativa visual construída a partir de atmosfera, composição e pesquisa estética.'
  },
  {
    image: 'WhatsApp Image 2026-11-26 at 15.23.58 (1).jpeg',
    kicker: '03 / Processo',
    title: 'Som & Direção',
    description: 'Registro do ambiente criativo voltado à produção musical, voz e construção sonora.'
  }
];

const projectImage = document.querySelector('#project-image');
const projectKicker = document.querySelector('#project-kicker');
const projectTitle = document.querySelector('#project-title');
const projectDescription = document.querySelector('#project-description');

const projectFocus = ['portrait', 'illustration', 'studio'];

function selectProject(index) {
  const project = projects[index];
  document.querySelectorAll('.project-row').forEach((row) => row.classList.remove('active'));
  document.querySelector(`[data-project="${index}"]`).classList.add('active');
  projectImage.style.opacity = '0';
  setTimeout(() => {
    projectImage.src = project.image;
    projectImage.dataset.focus = projectFocus[index];
    projectKicker.textContent = project.kicker;
    projectTitle.textContent = project.title;
    projectDescription.textContent = project.description;
    projectImage.style.opacity = '1';
  }, 180);
}

projectImage.style.transition = 'opacity .18s ease';
document.querySelectorAll('.project-row').forEach((row) => {
  row.addEventListener('click', () => selectProject(Number(row.dataset.project)));
});

document.querySelector('#year').textContent = new Date().getFullYear();
