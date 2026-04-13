function InfoCard({ title, body, id }) {
  return (
    <article className="info-card" id={id}>
      <h2>{title}</h2>
      <p>{body}</p>
    </article>
  )
}

export default InfoCard
