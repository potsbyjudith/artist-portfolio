const wallTileImages = [
  { alt: "grid 4 by 3", projects: ["walltile"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/fhSD6jeMsLcMjYjm_IMG_6843.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/E7Ffz-mUs8xAdLSN_walltile_045.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/nt6QAwSn6iyI7VGS_walltile_032.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/uiDb0OoXBZWKXPKQ_walltile_027.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/EOml7yBfbIqzdfVC_walltile_015.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/SqXE6SHUzO8Jr6f3_walltile_072.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/HKtQ3O6rCoUjXBPd_walltile_064.jpeg?auto=format,compress" },

  { alt: "grid 4 by 3 right side view", projects: ["walltile"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/Gwvp2gTTFKLt0kEH_63590398-541e-41f2-a54b-11fa90c90470.jpeg?auto=format,compress" },
  { alt: "grid 4 by 3 left side view", projects: ["walltile"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/wq6_GljtpR2r6t68_IMG_6846.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/HKtQ3O6rCoUjXBPd_walltile_064.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/4qiSEtHQ6jykdlv3_walltile_051.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/-5oapc-WHpxx4m1W_walltile_039.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/YOCNbTbzWlbSPu7D_walltile_081.jpeg?auto=format,compress" },
  { alt: "wall tile", projects: ["walltile"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/UdvCDOIjvDLzTrFz_walltile_048.jpeg?auto=format,compress" },
];

const slipCastImages = [
  { alt: "tumbler", projects: ["tumblers"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/QAZ6xQVVSB7ECgTq_IMG_5502.jpeg?auto=format,compress" },
  { alt: "tumbler", projects: ["tumblers"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/bYWN9OKua8t8QMrJ_IMG_5382.jpeg?auto=format,compress" },
  { alt: "tumbler1", projects: ["tumblers"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/JEHNjQf5scr7GSkI_IMG_5378.jpeg?auto=format,compress" },

  { alt: "tumbler1", projects: ["tumblers"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/wzKZUf3wLLg660RW_IMG_5408.jpeg?auto=format,compress" },
  { alt: "tumbler", projects: ["tumblers"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/vGtMHdNQEE3t8vDJ_IMG_5370.jpeg?auto=format,compress" },
  { alt: "tumbler", projects: ["tumblers"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/x_BMve1uIviXC3X4_IMG_5440.jpeg?auto=format,compress" },
];

const carvedPlateImages = [
  { alt: "plate", projects: ["carvedplates"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/aXzQ5gIvOtkhCIGN_IMG_2492.HEIC?auto=format,compress" },
  { alt: "plate", projects: ["carvedplates"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/aXzQ4gIvOtkhCIGJ_IMG_2501.HEIC?auto=format,compress" },
  { alt: "plate", projects: ["carvedplates"], isInColumnOne: true, src: "https://images.prismic.io/potsbyjudith/aXzQ5QIvOtkhCIGM_IMG_2490.HEIC?auto=format,compress" },

  { alt: "plate", projects: ["carvedplates"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/aXzQ4wIvOtkhCIGK_IMG_2503.HEIC?auto=format,compress" },
  { alt: "plate", projects: ["carvedplates"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/aXzQ5AIvOtkhCIGL_IMG_2508.HEIC?auto=format,compress" },
  { alt: "plate", projects: ["carvedplates"], isInColumnOne: false, src: "https://images.prismic.io/potsbyjudith/aXzQ4gIvOtkhCIGH_IMG_2495.HEIC?auto=format,compress" },
];

export const PROJECTS = ["walltile", "tumblers", "carvedplates"];

export const PORTFOLIO_DETAILS = [...wallTileImages, ...slipCastImages, ...carvedPlateImages];

export const PROJECT_DETAILS = {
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