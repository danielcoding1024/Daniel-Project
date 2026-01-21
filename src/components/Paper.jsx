import './Paper.css'
import paperImage from '../assets/paper/paper.png'

function Paper() {
  return (
    <div className="paper-container">
      <div className="paper-content">
        <img src={paperImage} alt="Paper" className="paper-image" />
      </div>
    </div>
  )
}

export default Paper
