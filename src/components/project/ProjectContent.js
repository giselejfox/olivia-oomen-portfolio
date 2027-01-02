import { Fragment } from 'react';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';

// import ProjectHeading from './ProjectHeading';
import ProjectText from '../content-blocks/ProjectText';
import TwoColumnImageLayout from '../content-blocks/TwoColumnImageLayout';
import SectionHeading from '../content-blocks/SectionHeading';
import Video from '../content-blocks/Video';
import CustomCropImage from '../content-blocks/CustomCropImage';
import BeamDetails from './beam/Details';
import BeamRenders from './beam/FinalRenders';
import BeamHowItWorks from './beam/HowItWorks';
import BeamMoodBoard from './beam/MoodBoard';
import BeamResearch from './beam/Research';
import CampWalk from './thermoball/CampWalk';
import EnchantmentsTrail from './thermoball/EnchantmentsTrail';
import { IdeationSketches, VizcomGrid, ConceptOne, ConceptTwo } from './thermoball/Ideation';
import MoodBoard from './thermoball/MoodBoard';
import PackingInteractive from './thermoball/PackingInteractive';
import PackabilityInteractive from './thermoball/PackabilityInteractive';
import { LineArtPhone, MaterialsPhone } from './thermoball/Solution';
import { InitialIdeation, OnsightMoodBoard, Prototyping, RefinedConcepts } from './onsight/Boards';
import CarryModes from './onsight/CarryModes';
import CompetitiveAudit from './onsight/CompetitiveAudit';
import GearAndErgonomics from './onsight/GearAndErgonomics';
import HarnessResearch from './onsight/HarnessResearch';
import InUse from './onsight/InUse';
import PackFeatures from './onsight/PackFeatures';
import PhotographerTimeline from './onsight/PhotographerTimeline';
import TechPack from './onsight/TechPack';

// Custom graphics shown in place of a static Contentful image, by block ID.
// The image stays in Contentful, so removing a line here brings it back.
const customBlocks = {
  '7HqUnuvWTBW2HSLGiR751H': EnchantmentsTrail, // Thermoball "Hiking trail diagram"
  '3trFY73v7eBu6giEYSvv6P': PackingInteractive, // Thermoball "Packing Diagram"
  '4iyRkBHAJLN7scBwXXVpVh': PackabilityInteractive, // Thermoball "Modes of packability"
  '1sNYkCL7OKRNZ5NCSUmy59': MoodBoard, // Thermoball "Color and material photo"
  '5j2QrYRar0Gt574xQgDbsr': IdeationSketches, // Thermoball "ideation sketching"
  '6EuV7E7hjRexRzWavaXFC6': VizcomGrid, // Thermoball "Vizcom"
  '14PFrFbUf89Ufx1hKnTBE9': ConceptOne, // Thermoball "Ideation Concept 1"
  'PNsGAj7fkZFDOu2bJWx6X': ConceptTwo, // Thermoball "Ideation concept 2"
  // Onsight's research runs in a new order: timeline, gear and ergonomics, harnesses, audit.
  // So the gear section sits in the old audit image's place, and the audit in the collage's.
  'jl7uCs7C1uXmSBVMQDLJV': PhotographerTimeline, // Onsight "Onsight Research Timeline"
  '3OeWteFmpDUaM7aJSNe5Kv': GearAndErgonomics, // Onsight "Onsight Competitive Online Audit"
  '6fhFH0JxOvDsI2J1U0O7fn': HarnessResearch, // Onsight "Onsight - Harness Research"
  '5KqDqcY9COd6exVzljuhq2': CompetitiveAudit, // Onsight "Onsight materials and prototypes"
  '7yAdkXOAyFuxD1oP70eTof': OnsightMoodBoard, // Onsight mood board
  '1J05uLOKYt89InsmdofPFK': InitialIdeation, // Onsight ideation sketches
  // These two swap places, so all the sketching comes before the building
  '3kFXl3gLqKca2puYiLoNSG': RefinedConcepts, // Onsight prototyping photos
  '262UuVTE1cQHm3ztd2ipIP': Prototyping, // Onsight refined concepts
  '6XbgkgpJcTvnIWaWfJheXL': TechPack, // Onsight first pair of tech pack sheets
  'WJguPP3EZjcoIeu1v6YEs': PackFeatures, // Onsight camera bag features collage
  '59O9EXiGFKUQ3ztmzWiw2Q': CarryModes, // Onsight backpack features collage
  '3cNEBMtN8PDQGruSwRaxXa': InUse, // Onsight first photo pair at the end of the page
  '5wtvza2GApDZz5oMtpaney': BeamResearch, // Beam "Research text", with the icons and photos around it
  '5oJ75li4RXuR2Dz6LihLRR': BeamMoodBoard, // Beam "Inspiration Collage"
  '4Lu3LqN9TVapO8mbKnHDPh': BeamHowItWorks, // Beam "Beam as smart technology"
  '5MVAneaucHpOFoKsmOICol': BeamDetails, // Beam "Beam Design Callouts"
  '1LbPkzoeRcja24zEVsttU8': BeamRenders, // Beam first photo pair at the end of the page
};

// Headings worded differently from Contentful, by block ID
const newHeadings = {
  '5Vv1c6y9unHlAuuEn60Uir': 'Final Prototype', // Onsight "Prototype"
};

// Contentful blocks left off the page, by block ID
const hiddenBlocks = new Set([
  '1D91OElvo8XklIl6kHgmsp', // Onsight "Research" heading, since each research section has its own
  '2I2p4c5PIvHM7TpapBiFNq', // Onsight "Sketching and Prototyping" heading, since each stage has its own
  '2ToSu2WTCWKDzL32x7bPAA', // Onsight second pair of tech pack sheets, shown in TechPack
  // Onsight photo pairs at the end of the page, replaced by the captioned photos in InUse
  '2gVJ6gXDtzSZcFj16DYzSK',
  '2CjgRciTnbHK8VCUcXNqnN',
  // Beam blocks shown inside the new research, mood board, how it works and render sections
  '42IvFAhHMCqb3vO3hbvrdg', // icons
  '4DrbGlXHzHpn8isqhF5FH6', // first pair of research photos
  '6f0GZjsHP943bgTvMkWzfN', // second pair of research photos
  '7sN5YMPJMEYfxKPwGX7fed', // "Sustainable, Minimal, Elegant, Convertible"
  'EdPWMQwF8IpmrZmcJykXL', // dark living room
  '3SohAz2B3Pai6MivONIcL6', // space under the dark living room
  '2AsQ2J5tbmQ9TUTmnDNnbV', // full video
  '6Cq0lFRCoMImluptjSegmW', // "Beam offers users ideas"
  '3yry0ICDLXYWCIvjzYe8bP', // second photo pair at the end
  '28Mh4XU7Rum5bKHkFUHJMn', // third photo pair at the end
]);

// Phone versions of full-width images whose labels are too small to read, by block ID
const phoneVersions = {
  '5bVIhMvz26ec39rYV2vE5I': LineArtPhone, // Thermoball "Illustrator line art"
  'WQ1zVIJok7yX8lrICp9o3': MaterialsPhone, // Thermoball "Material call outs"
};

// Larger copies of full-width photos, with the same crop as the ones in Contentful, by block ID.
// To change one of these photos in Contentful, remove its line here too.
const sharperPhotos = {
  '1Qf1bTPoUWWEKOFYCCqmIm': '/img/onsight/main-photo.jpg', // Onsight "Onsight main photo"
  '2NQ8bA5RZdrASuPHI3fRZE': '/img/onsight/prototype/pack-on-rock.jpg', // Onsight "Onsight backpack on rock", with a new camera
};

// Side-by-side photos that need a gap once they stack on small screens, by block ID
const photosWithStackedGap = new Set([
  '4OvG1dWgqURyAPd5waCms7', // Thermoball packing photos
]);

// Custom graphics added just after a full-width image, by the image's block ID
const addedAfterImage = {
  '6HLYFXA9kyGSzQe914u5Uy': CampWalk, // Thermoball "Puffer bootie in tent"
};

// Text that follows an image and needs the same space above it as below, by block ID
const textWithSpaceAbove = new Set([
  '2TdBfOT7h9NWdAPeirHk30', // Thermoball "Final solution"
  '5QJVoq3LDL2airAwpcHUis', // Thermoball "Materials"
]);

const isBold = (node) => node.marks?.some((mark) => mark.type === 'bold');

// Paragraphs are regular weight, even if Contentful has the whole paragraph set to
// bold. Bold phrases inside a paragraph stay bold.
const withoutFullyBoldParagraphs = (richText) => ({
  ...richText,
  content: richText.content.map((paragraph) => {
    const words = paragraph.content.filter((node) => node.value?.trim());
    const fullyBold = paragraph.nodeType === 'paragraph' && words.length > 0 && words.every(isBold);
    if (!fullyBold) return paragraph;
    return {
      ...paragraph,
      content: paragraph.content.map((node) =>
        node.marks ? { ...node, marks: node.marks.filter((mark) => mark.type !== 'bold') } : node
      ),
    };
  }),
});

const extractImageFields = (imageField) => {
  return {
    imageURL: `https:${imageField.fields.image.fields.file.url}`,
    altText: imageField.fields.altText,
    imageHeight: imageField.fields.image.fields.file.details.image.height,
    imageWidth: imageField.fields.image.fields.file.details.image.width,
    customRatio: imageField.fields.ratio || 'original',
    focalPoint: imageField.fields.focalPoint || 'center',
  };
};

export default function ProjectContent({ contentBlocks }) {
  return (
    <>
      {contentBlocks.map((block) => {
        const type = block.sys.contentType.sys.id;
        const fields = block.fields;

        // console.log(fields)

        if (hiddenBlocks.has(block.sys.id)) return null;

        const CustomBlock = customBlocks[block.sys.id];
        if (CustomBlock) return <CustomBlock key={block.sys.id} />;

        switch (type) {
          case 'projectHeading':
            return <SectionHeading key={block.sys.id} heading={newHeadings[block.sys.id] ?? fields.projectHeading} />;

          case 'projectText':
            const richText = documentToReactComponents(withoutFullyBoldParagraphs(fields.projectText))
            return (
              <ProjectText
                key={block.sys.id}
                richText={richText}
                spaceAbove={textWithSpaceAbove.has(block.sys.id)}
              />
            );

          case 'fullWidthImage':
            const sharperPhoto = sharperPhotos[block.sys.id];
            const imageFields = {
              ...extractImageFields(fields.media),
              ...(sharperPhoto && {
                imageURL: sharperPhoto,
                imageWidth: 3840,
                imageHeight: 2560,
                customRatio: 'original',
              }),
            };
            const AddedAfter = addedAfterImage[block.sys.id];
            const PhoneVersion = phoneVersions[block.sys.id];
            const image = (
              <CustomCropImage
                imageURL={imageFields.imageURL}
                altText={imageFields.altText}
                imageHeight={imageFields.imageHeight}
                imageWidth={imageFields.imageWidth}
                customRatio={imageFields.customRatio}
                focalPoint={imageFields.focalPoint}
              />
            );
            return (
              <Fragment key={block.sys.id}>
                {PhoneVersion ? (
                  <>
                    <div className="d-none d-md-block">{image}</div>
                    <div className="d-md-none"><PhoneVersion /></div>
                  </>
                ) : image}
                {AddedAfter && <AddedAfter />}
              </Fragment>
            );

          case 'twoColumnImageLayout':
            const imageData = [
              extractImageFields(fields.leftImage),
              extractImageFields(fields.rightImage)
            ];
            const proportions = {
              leftImageProportion: fields.leftImageProportion || 6,
              rightImageProportion: fields.rightImageProportion || 6
            }
            return (
              <TwoColumnImageLayout
                key={block.sys.id}
                imageData={imageData}
                proportions={proportions}
                stackedGap={photosWithStackedGap.has(block.sys.id)}
              />
            );

          case 'spacer':
            const height = fields.height || 5; // default to 5 if height is not specified
            return <div key={block.sys.id} className={`py-${height}`}></div>;

          case 'video':
            return <Video key={block.sys.id} videoUrl={fields.url} />

          default:
            return null; // unknown block type
        }
      })}
    </>
  );
}