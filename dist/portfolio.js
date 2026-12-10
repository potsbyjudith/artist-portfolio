// Add portfolio pieces here. `projects` accepts one or more project keys.
// Set `wide: true` to let an image span both columns on larger screens.
const wallTileImages = [
  { alt: "grid 4 by 3", projects: ["walltile"], src: "https://images.prismic.io/potsbyjudith/mVcwzu8GIcZoy2l2_walltile_007.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], src: "https://images.prismic.io/potsbyjudith/E7Ffz-mUs8xAdLSN_walltile_045.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], src: "https://images.prismic.io/potsbyjudith/nt6QAwSn6iyI7VGS_walltile_032.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], src: "https://images.prismic.io/potsbyjudith/uiDb0OoXBZWKXPKQ_walltile_027.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], src: "https://images.prismic.io/potsbyjudith/EOml7yBfbIqzdfVC_walltile_015.jpeg?auto=format,compress" },
  

  { alt: "grid 4 by 3 side. view", projects: ["walltile"], src: "https://images.prismic.io/potsbyjudith/dWzfRBJGNUX9jKOx_walltile_013.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], src: "https://images.prismic.io/potsbyjudith/SqXE6SHUzO8Jr6f3_walltile_072.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], src: "https://images.prismic.io/potsbyjudith/HKtQ3O6rCoUjXBPd_walltile_064.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], src: "https://images.prismic.io/potsbyjudith/4qiSEtHQ6jykdlv3_walltile_051.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], src: "https://images.prismic.io/potsbyjudith/YOCNbTbzWlbSPu7D_walltile_081.jpeg?auto=format,compress" },
];

const slipCastImages = [
  { alt: "tumbler", projects: ["tumblers"], src: "https://images.prismic.io/potsbyjudith/QAZ6xQVVSB7ECgTq_IMG_5502.jpeg?auto=format,compress" },
  { alt: "tumbler", projects: ["tumblers"], src: "https://images.prismic.io/potsbyjudith/bYWN9OKua8t8QMrJ_IMG_5382.jpeg?auto=format,compress" },
  { alt: "tumbler1", projects: ["tumblers"], src: "https://images.prismic.io/potsbyjudith/JEHNjQf5scr7GSkI_IMG_5378.jpeg?auto=format,compress" },

  { alt: "tumbler1", projects: ["tumblers"], src: "https://images.prismic.io/potsbyjudith/wzKZUf3wLLg660RW_IMG_5408.jpeg?auto=format,compress" },
  { alt: "tumbler", projects: ["tumblers"], src: "https://images.prismic.io/potsbyjudith/vGtMHdNQEE3t8vDJ_IMG_5370.jpeg?auto=format,compress" },
  { alt: "tumbler", projects: ["tumblers"], src: "https://images.prismic.io/potsbyjudith/x_BMve1uIviXC3X4_IMG_5440.jpeg?auto=format,compress" },
];

const carvedPlateImages = [
  { alt: "plate", projects: ["carvedplates"], src: "https://images.prismic.io/potsbyjudith/aXzQ5gIvOtkhCIGN_IMG_2492.HEIC?auto=format,compress" },
  { alt: "plate", projects: ["carvedplates"], src: "https://images.prismic.io/potsbyjudith/aXzQ4gIvOtkhCIGJ_IMG_2501.HEIC?auto=format,compress" },
  { alt: "plate", projects: ["carvedplates"], src: "https://images.prismic.io/potsbyjudith/aXzQ5QIvOtkhCIGM_IMG_2490.HEIC?auto=format,compress" },

  { alt: "plate", projects: ["carvedplates"], src: "https://images.prismic.io/potsbyjudith/aXzQ4wIvOtkhCIGK_IMG_2503.HEIC?auto=format,compress" },
  { alt: "plate", projects: ["carvedplates"], src: "https://images.prismic.io/potsbyjudith/aXzQ5AIvOtkhCIGL_IMG_2508.HEIC?auto=format,compress" },
  { alt: "plate", projects: ["carvedplates"], src: "https://images.prismic.io/potsbyjudith/aXzQ4gIvOtkhCIGH_IMG_2495.HEIC?auto=format,compress" },
];

const projects = ["walltile", "tumblers", "carvedplates"];

const portfolioImages = [...wallTileImages, ...slipCastImages, ...carvedPlateImages];

const projectDetails = {
  walltile: {
    name: "wall tiles",
    description: `
      Concave wall tiles soda fired and decorated with tape and vinyl resist and
      flashing slip. This work is an exploration of my
      controlled surface decoration in an uncontrollable environment.
    `
  },
  tumblers: {
    name: "stacking tumblers",
    description: `
      This was my first foray into slip casting. I designed these stacking tumblers 
      as I was wanting a simple and consistent canvas for my vinyl and tape decoration.
    `
  },
  carvedplates: {
    name: "carved plates",
    description: `
      During my residency at Chehalem Cultural Center, I was focused making plates
      with slip inlaid carved peonies, persimmons, and chrysanthemums.
    `
  },
};

const selectedProject = new URLSearchParams(window.location.search).get("project");
const project = projectDetails[selectedProject];
const gallery1 = document.querySelector("#portfolio-gallery");
const gallery2 =  document.querySelector("#portfolio-gallery-2");

if (!projects.includes(selectedProject)) {
    window.location.href = './past_work.html';
} else {
  document.querySelector("#project-name").textContent = project.name;
  document.querySelector("#project-description-copy").textContent = project.description;
  document.querySelector("#project-description").hidden = !project.description;
} 

const visibleImages = project
  ? portfolioImages.filter((image) => image.projects.includes(selectedProject))
  : portfolioImages;

const midwayIndex = Math.ceil(visibleImages.length / 2)

gallery1.innerHTML = [...visibleImages.slice(0, midwayIndex)].map((image) => {
  const tags = image.projects.join(" ");
  const galleryGroup = project ? `project-${selectedProject}` : "portfolio-all";
  return `
    <div class="p-1">
      <div class="overflow-hidden h-full w-full">
        <a href="${image.src}">
          <img data-projects="${tags}" alt="${image.alt}"
            class="block h-full w-full object-cover object-center opacity-0 animate-fade-in transition duration-500 transform scale-100 hover:scale-110"
            src="${image.src}" />
        </a>
      </div>
    </div>`;
}).join("");

gallery2.innerHTML = [...visibleImages.slice(midwayIndex)].map((image) => {
  const tags = image.projects.join(" ");
  const galleryGroup = project ? `project-${selectedProject}` : "portfolio-all";
  return `
    <div class="p-1">
      <div class="overflow-hidden h-full w-full">
        <a href="${image.src}">
          <img data-projects="${tags}" alt="${image.alt}"
            class="block h-full w-full object-cover object-center opacity-0 animate-fade-in transition duration-500 transform scale-100 hover:scale-110"
            src="${image.src}" />
        </a>
      </div>
    </div>`;
}).join("");

Fancybox.bind("[data-fancybox]", {});
