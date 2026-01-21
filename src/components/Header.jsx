import './Header.css'
import headerImage from '../assets/QA/01-顶部.webp'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <img src={headerImage} alt="顶部导航" className="header-image" />
      </div>
    </header>
  )
}

export default Header
