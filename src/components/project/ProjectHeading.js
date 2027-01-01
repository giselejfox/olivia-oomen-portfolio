import styles from './ProjectHeading.module.css';

export default function ProjectHeading(props) {

    const title = props.title
    const description = props.description
    const collaborators = props.collaborators
    const duration = props.duration
    const date = props.date

    return (
        <div className="page-container py-5">
            <h1 className="mb-4">{title}</h1>
            <div className={styles.details}>
                <div className={styles.description}>{description}</div>
                <div>{collaborators}</div>
                <div className={styles.oneLine}>{duration}</div>
                <div className={styles.oneLine}>{date}</div>
            </div>
        </div>
    )
}