import { SiInstagram } from "react-icons/si";
import { GoMail } from "react-icons/go"
import { FaLinkedinIn } from "react-icons/fa"
import { draftMode } from "next/headers";
import { unstable_noStore as noStore } from "next/cache";

import AboutImage from "@/components/about/AboutImage";
import { aboutDraft } from "@/data/aboutDraft";

import { fetchEntries } from "@/lib/contentful";

export const metadata = {
  title: "About — Olivia Oomen",
};

// Turn a Contentful image into what AboutImage needs
function toImage(asset) {
    const file = asset?.fields?.file;
    if (!file) return null;

    return {
        src: "https:" + file.url,
        width: file.details?.image?.width,
        height: file.details?.image?.height,
        alt: asset.fields.description || "",
    };
}

export default async function AboutPage() {

    // Detect draft mode
    const { isEnabled: preview } = await draftMode();

    // Disable all caching in preview mode
    if (preview) {
        noStore();
    }

    // Fetch About entry (preview aware)
    const aboutEntries = await fetchEntries("aboutPage", preview);
    const aboutPage = aboutEntries?.[0];

    const { instagramUrl, email, linkedInUrl } = aboutPage.fields;

    // Until the new image fields exist in Contentful, show the draft content
    const laptopImage = toImage(aboutPage.fields.laptopImage);
    const phoneImage = toImage(aboutPage.fields.phoneImage);
    const { introHeading, textBox, imageIntro, ...images } = laptopImage || phoneImage
        ? { ...aboutPage.fields, laptopImage, phoneImage }
        : aboutDraft;

    // A blank line in the text box starts a new paragraph
    const paragraphs = (textBox || "").split(/\n\s*\n/).filter(Boolean);

    return (
        <main className="about-page">
            <section className="about-section">
                <h1 className="about-heading">{introHeading}</h1>
                {paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </section>
            <section className="about-section about-social">
                <p className="fw-bold mb-1">SAY HI!</p>
                <div className="d-flex">
                    <a href={instagramUrl} aria-label="Instagram"><SiInstagram /></a>
                    <a href={`mailto:${email}`} aria-label="Email"><GoMail /></a>
                    <a href={linkedInUrl} aria-label="LinkedIn"><FaLinkedinIn /></a>
                </div>
            </section>
            {imageIntro && <p className="about-section about-image-intro">{imageIntro}</p>}
            <AboutImage laptop={images.laptopImage} phone={images.phoneImage} />
        </main>
    )
}
