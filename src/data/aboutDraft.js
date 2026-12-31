// Stand-in content for the About page until its new Contentful fields are filled in.
// Remove this file (and its use in src/app/about/page.js) once they are.

const alt =
  "Olivia's objects laid out on white: a phone showing her changing face and wearing black glasses, earphones and a beaded necklace, surrounded by a toolbox, markers, shoe sketches, scissors, a water bottle, a candle, a tape player and a pink synth.";

export const aboutDraft = {
  introHeading: "HI, I'M OLIVIA",
  textBox: `I'm an industrial designer in Seattle, curious about everything from technology 30 years out to the small, overlooked details that make something work today. I thrive on ambiguous questions: What will circularity look like a generation from now? Why are people drawn to souvenirs? What makes a click satisfying?

Objects can enable positive change, and I'm interested in not only products but the systems that form their context. When so much today feels ephemeral, I want to design for longevity. I believe emotional resonance is as essential to a design's durability and sustainability as repairability is: we take care of the things that mean something to us.`,
  imageIntro: "Here are some of the many objects I care about!",
  laptopImage: { src: "/img/about/about-laptop.webp", width: 2880, height: 1920, alt },
  phoneImage: { src: "/img/about/about-phone.webp", width: 1440, height: 2560, alt },
};
