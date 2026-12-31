export default function Paragraph({ text, richText }) {
    return (
        <div className="page-container pb-5 fw-bold lh-lg">
            {richText}
        </div>
    )
}