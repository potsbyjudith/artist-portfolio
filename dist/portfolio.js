// Add portfolio pieces here. `projects` accepts one or more project keys.
// Set `wide: true` to let an image span both columns on larger screens.
const wallTileImages = [
  { alt: "grid 4 by 3", projects: ["walltile"], wide: false, src: "https://images.prismic.io/potsbyjudith/mVcwzu8GIcZoy2l2_walltile_007.jpeg?auto=format,compress" },
  { alt: "wall tile 1", projects: ["walltile"], wide: true, src: "https://images.prismic.io/potsbyjudith/E7Ffz-mUs8xAdLSN_walltile_045.jpeg?auto=format,compress" },
  { alt: "wall tile 1", projects: ["walltile"], wide: true, src: "https://images.prismic.io/potsbyjudith/nt6QAwSn6iyI7VGS_walltile_032.jpeg?auto=format,compress" },
  { alt: "wall tile 1", projects: ["walltile"], wide: true, src: "https://images.prismic.io/potsbyjudith/uiDb0OoXBZWKXPKQ_walltile_027.jpeg?auto=format,compress" },
  { alt: "wall tile 1", projects: ["walltile"], wide: true, src: "https://images.prismic.io/potsbyjudith/EOml7yBfbIqzdfVC_walltile_015.jpeg?auto=format,compress" },
  

  { alt: "grid 4 by 3 side. view", projects: ["walltile"], wide: false, src: "https://images.prismic.io/potsbyjudith/dWzfRBJGNUX9jKOx_walltile_013.jpeg?auto=format,compress" },
  { alt: "wall tile 1", projects: ["walltile"], wide: true, src: "https://images.prismic.io/potsbyjudith/SqXE6SHUzO8Jr6f3_walltile_072.jpeg?auto=format,compress" },
  { alt: "wall tile 1", projects: ["walltile"], wide: true, src: "https://images.prismic.io/potsbyjudith/HKtQ3O6rCoUjXBPd_walltile_064.jpeg?auto=format,compress" },
  { alt: "wall tile 1", projects: ["walltile"], wide: true, src: "https://images.prismic.io/potsbyjudith/4qiSEtHQ6jykdlv3_walltile_051.jpeg?auto=format,compress" },
  { alt: "wall tile 1", projects: ["walltile"], wide: true, src: "https://images.prismic.io/potsbyjudith/YOCNbTbzWlbSPu7D_walltile_081.jpeg?auto=format,compress" },
];

const slipCastImages = [
  { alt: "Baseball cups", projects: ["tumblers"], wide: true, src: "https://images.prismic.io/danielmoderart/2YrGiOecyu6fRHXA_baseball-2.jpeg?auto=format,compress" },
  { alt: "Baseball tea set", projects: ["tumblers"], wide: true, src: "https://images.prismic.io/danielmoderart/MDhmA6TtPAsp0mgk_baseball-3.jpeg?auto=format,compress" },
  { alt: "Bottle spectrum", projects: ["tumblers"], wide: true, src: "https://images.prismic.io/danielmoderart/sdq20IIEYexKXQtW_bottle_spectrum.jpg?auto=format,compress" },
  { alt: "Cast bottles", projects: ["tumblers"], src: "https://images.prismic.io/danielmoderart/k9LJ-GWK3FGiI9e-_Bottles.jpg?auto=format,compress" },
  { alt: "Bottle circle", projects: ["tumblers"], src: "https://images.prismic.io/danielmoderart/nDdlLWCujHBu1WQI_bottle_cirlce.jpg?auto=format,compress" },
];

const projects = ["walltile"];

const portfolioImages = [...wallTileImages, ...slipCastImages];

const projectDetails = {
  walltile: {
    name: "wall tiles",
    description: ""
  },
  tumblers: {
    name: "slip cast tumblers",
    description: ""
  },
};

const selectedProject = new URLSearchParams(window.location.search).get("project");
const project = projectDetails[selectedProject];
const gallery1 = document.querySelector("#portfolio-gallery");
const gallery2 =  document.querySelector("#portfolio-gallery-2");

if (!projects.includes(selectedProject)) {
    window.location.href = './past_work.html';
} else {
  document.querySelector("h1").textContent = project.name;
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
        <a href="${image.src}" data-fancybox="${galleryGroup}">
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
        <a href="${image.src}" data-fancybox="${galleryGroup}">
          <img data-projects="${tags}" alt="${image.alt}"
            class="block h-full w-full object-cover object-center opacity-0 animate-fade-in transition duration-500 transform scale-100 hover:scale-110"
            src="${image.src}" />
        </a>
      </div>
    </div>`;
}).join("");

Fancybox.bind("[data-fancybox]", {});
