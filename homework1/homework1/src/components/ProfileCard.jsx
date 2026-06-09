function ProfileCard(props) {
    return (
        <div className="card">
            <h2>{props.name}</h2>
            <p>Возраст: {props.age}</p>
            <p>Направление: {props.direction}</p>
            <p>Город: {props.city}</p>
        </div>
    );
}

export default ProfileCard;