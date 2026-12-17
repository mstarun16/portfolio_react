function SkillCategoryCard({ category }) {
  return (
    <article className={`skill-category accent-${category.accent}`}>
      <div className="skill-category-heading">
        <span />
        <h3>{category.title}</h3>
      </div>
      <div className="skill-items">
        {category.skills.map((skill) => (
          <div className="skill-item" key={skill.name}>
            <img src={skill.icon} alt="" loading="lazy" />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </article>
  )
}

export default SkillCategoryCard
