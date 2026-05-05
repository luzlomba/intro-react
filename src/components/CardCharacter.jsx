function CardCharacter(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} />
      <h2>{props.name}</h2>
      <p>Casa: {props.house}</p>
      <p>Actor: {props.actor}</p>
    </div>
  )
}

export default CardCharacter