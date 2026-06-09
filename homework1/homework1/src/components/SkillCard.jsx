function SkillCard(props) {
    return (
        <div className="card">
            <h3>{props.skill}</h3>
            <p>Уровень: {props.level}</p>
        </div>
    );
}

export default SkillCard;