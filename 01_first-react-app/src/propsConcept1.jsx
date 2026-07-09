export default function PropsConcepts1(props) {
    return (
        <>
            <article className="contact-card">
                <div className="info">
                    <h3>{props.name}</h3>
                    <p>{props.phone}</p>
                </div>
            </article>
        </>
    )
}