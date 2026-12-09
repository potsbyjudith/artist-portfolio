// Add portfolio pieces here. `projects` accepts one or more project keys.
// Set `wide: true` to let an image span both columns on larger screens.
const wallTileImages = [
  { alt: "Baseball cups", projects: ["walltile"], wide: true, src: "https://images.prismic.io/danielmoderart/2YrGiOecyu6fRHXA_baseball-2.jpeg?auto=format,compress" },
  { alt: "Baseball tea set", projects: ["walltile"], wide: true, src: "https://images.prismic.io/danielmoderart/MDhmA6TtPAsp0mgk_baseball-3.jpeg?auto=format,compress" },
  { alt: "Bottle spectrum", projects: ["walltile"], wide: true, src: "https://images.prismic.io/danielmoderart/sdq20IIEYexKXQtW_bottle_spectrum.jpg?auto=format,compress" },
  { alt: "Cast bottles", projects: ["walltile"], src: "https://images.prismic.io/danielmoderart/k9LJ-GWK3FGiI9e-_Bottles.jpg?auto=format,compress" },
  { alt: "Bottle circle", projects: ["walltile"], src: "https://images.prismic.io/danielmoderart/nDdlLWCujHBu1WQI_bottle_cirlce.jpg?auto=format,compress" },
];

const thrownWorkImages = [
   { alt: "Wallpaper mugs", projects: ["thrownwork"], wide: true, src: "https://images.prismic.io/danielmoderart/uFK8mDePfIZs2TYK_Mugs.jpg?auto=format,compress" },
  { alt: "Cow head", projects: ["thrownwork"], src: "https://images.prismic.io/danielmoderart/QntXeKS_XeI9_-9C_Cow.jpg?auto=format,compress" },
  { alt: "Balloon light", projects: ["thrownwork"], src: "https://images.prismic.io/danielmoderart/tSOYmpark-nioZD7_Balloon-light.jpg?auto=format,compress" },
  { alt: "Balloons in tree", projects: ["thrownwork"], wide: true, src: "https://images.prismic.io/danielmoderart/JHT15YjNtilcRTSB_Balloons.jpg?auto=format,compress" },
];

const slipCastImages = [
  { alt: "Baseball cups", projects: ["tumblers"], wide: true, src: "https://images.prismic.io/danielmoderart/2YrGiOecyu6fRHXA_baseball-2.jpeg?auto=format,compress" },
  { alt: "Baseball tea set", projects: ["tumblers"], wide: true, src: "https://images.prismic.io/danielmoderart/MDhmA6TtPAsp0mgk_baseball-3.jpeg?auto=format,compress" },
  { alt: "Bottle spectrum", projects: ["tumblers"], wide: true, src: "https://images.prismic.io/danielmoderart/sdq20IIEYexKXQtW_bottle_spectrum.jpg?auto=format,compress" },
  { alt: "Cast bottles", projects: ["tumblers"], src: "https://images.prismic.io/danielmoderart/k9LJ-GWK3FGiI9e-_Bottles.jpg?auto=format,compress" },
  { alt: "Bottle circle", projects: ["tumblers"], src: "https://images.prismic.io/danielmoderart/nDdlLWCujHBu1WQI_bottle_cirlce.jpg?auto=format,compress" },
];


const portfolioImages = [...wallTileImages, ...thrownWorkImages, ...slipCastImages];

const projectDetails = {
  walltile: {
    name: "wall tiles",
    description: "A selection of ceramic works, including sculptural vessels, bottles, mugs, and other forms."
  },
  thrownwork: {
    name: "thrown work",
    description: "Clay pieces that explore fiber-inspired forms and details, including crochet, macramé, and stitched surfaces."
  },
  tumblers: {
    name: "slip cast tumblers",
    description: "Despite knowing exactly how these pieces came to be, I still see each of them as a little magic trick. A significant amount of original research went into developing the techniques used in these pieces; I am grateful to Ken Turner, Vicente Garcia, and Marcia Selsor for passing on their own knowledge, on which mine is based."
  },
};

const selectedProject = new URLSearchParams(window.location.search).get("project");
const project = projectDetails[selectedProject];
const gallery = document.querySelector("#portfolio-gallery");

if (project) {
  document.querySelector("h1").textContent = project.name;
  document.querySelector("#project-description-copy").textContent = project.description;
  document.querySelector("#project-description").hidden = false;
}

const visibleImages = project
  ? portfolioImages.filter((image) => image.projects.includes(selectedProject))
  : portfolioImages;

gallery.innerHTML = visibleImages.map((image) => {
  const tags = image.projects.join(" ");
  const widthClass = image.wide ? "md:col-span-2" : "";
  const galleryGroup = project ? `project-${selectedProject}` : "portfolio-all";
  return `
    <div class="p-1 ${widthClass}">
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
