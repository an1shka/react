function ProjectCard(props) {
    return (
        <div className="card">
            <h3>{props.title}</h3>
            <p>{props.description}</p>
            <p>Технология: {props.technology}</p>

            <p>
                Статус: {props.isFinished ? 'Завершен' : 'В процессе'}
            </p>
        </div>
    );
}

export default ProjectCard;