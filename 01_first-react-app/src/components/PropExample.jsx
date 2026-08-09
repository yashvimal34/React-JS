export function PropExample(props) {

    const eg = props.course.map((crs) => {
        return crs
    })

    return (
        <>
            {eg}
        </>
    )
}