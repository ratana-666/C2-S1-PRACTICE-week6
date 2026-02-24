const Card = ({ card }) => {
  return (
    <div className="card">
      <img src={card.image.src} alt={card.image.alt} />
      <p className="card-name">{card.name}</p>
      <p className="card-quote">{card.quote}</p>
    </div>
  );
};

export default Card;