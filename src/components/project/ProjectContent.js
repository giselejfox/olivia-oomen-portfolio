import { Fragment } from 'react';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';

// import ProjectHeading from './ProjectHeading';
import ProjectText from '../content-blocks/ProjectText';
import TwoColumnImageLayout from '../content-blocks/TwoColumnImageLayout';
import SectionHeading from '../content-blocks/SectionHeading';
import Video from '../content-blocks/Video';
import CustomCropImage from '../content-blocks/CustomCropImage';
import CampWalk from './thermoball/CampWalk';
import EnchantmentsTrail from './thermoball/EnchantmentsTrail';
import { IdeationSketches, VizcomGrid, ConceptOne, ConceptTwo } from './thermoball/Ideation';
import MoodBoard from './thermoball/MoodBoard';
import PackingInteractive from './thermoball/PackingInteractive';
import PackabilityInteractive from './thermoball/PackabilityInteractive';
import { LineArtPhone, MaterialsPhone } from './thermoball/Solution';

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
};

// Phone versions of full-width images whose labels are too small to read, by block ID
const phoneVersions = {
  '5bVIhMvz26ec39rYV2vE5I': LineArtPhone, // Thermoball "Illustrator line art"
  'WQ1zVIJok7yX8lrICp9o3': MaterialsPhone, // Thermoball "Material call outs"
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

        const CustomBlock = customBlocks[block.sys.id];
        if (CustomBlock) return <CustomBlock key={block.sys.id} />;

        switch (type) {
          case 'projectHeading':
            return <SectionHeading key={block.sys.id} heading={fields.projectHeading} />;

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
            const imageFields = extractImageFields(fields.media);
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