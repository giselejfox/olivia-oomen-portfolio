export default function Paragraph({ richText, spaceAbove }) {
    return (
        <div
            className="page-container pb-5 lh-lg"
            // Matches the 64px left below the text
            style={spaceAbove ? { paddingTop: 64 } : undefined}
        >
            {richText}
        </div>
    )
}