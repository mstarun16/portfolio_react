import portfolioData from '../data/portfolioData.json'

function Footer() {
  return (
    <footer>
      <p>© 2026 {portfolioData.personal.name}</p>
      <a href="#home">Back to top ↑</a>
    </footer>
  )
}

export default Footer
