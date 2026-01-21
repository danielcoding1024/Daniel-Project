import { useState, useEffect } from 'react'
import './SingaporeParadox.css'
import leeKuanImage from '../assets/leekuanhome/image.webp'
import singaporeImage from '../assets/theSingapore/image.webp'

function SingaporeParadox() {
  const [activeNav, setActiveNav] = useState('singaporeParadox')
  
  useEffect(() => {
    const hash = window.location.hash.replace('#', '').toLowerCase()
    const hashMap = {
      'leekuanhome': 'homepageHook',
      'crisisandcontrol': 'crisisAndControl',
      'reformmeasures': 'reformMeasures',
      'outcomesandlimitations': 'outcomesAndLimitations',
      'singaporeparadox': 'singaporeParadox'
    }
    if (hashMap[hash]) {
      setActiveNav(hashMap[hash])
    }
    
    const handleHashChange = () => {
      const newHash = window.location.hash.replace('#', '').toLowerCase()
      if (hashMap[newHash]) {
        setActiveNav(hashMap[newHash])
      }
    }
    
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navItems = [
    { id: 'homepageHook', label: 'Homepage Hook' },
    { id: 'crisisAndControl', label: 'Crisis and Control' },
    { id: 'reformMeasures', label: 'Reform Measures' },
    { id: 'outcomesAndLimitations', label: 'Outcomes and Limitations' },
    { id: 'singaporeParadox', label: 'The Singapore Paradox' }
  ]

  const navigateToHash = (hash) => {
    window.history.pushState(null, '', `#${hash}`)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
    window.scrollTo(0, 0)
  }

  const handleNavClick = (navId) => {
    setActiveNav(navId)
    if (navId === 'homepageHook') {
      navigateToHash('leeKuanHome')
    } else if (navId === 'crisisAndControl') {
      navigateToHash('crisisAndControl')
    } else if (navId === 'reformMeasures') {
      navigateToHash('reformMeasures')
    } else if (navId === 'outcomesAndLimitations') {
      navigateToHash('outcomesAndLimitations')
    } else if (navId === 'singaporeParadox') {
      navigateToHash('singaporeParadox')
    }
  }

  return (
    <div className="singapore-paradox-container">
      {/* 顶部Header区域 */}
      <div className="singapore-paradox-header-wrapper">
        <img src={leeKuanImage} alt="Lee Kuan" className="singapore-paradox-header-image" />
        <div className="singapore-paradox-title-section">
          <h1 className="singapore-paradox-main-title">Policies of Lee Kuan Yew</h1>
          <p className="singapore-paradox-subtitle">Singapore's Multi-Racial Transformation (1965 to1971）</p>
        </div>
        <div className="singapore-paradox-keywords">
          <span className="singapore-paradox-keyword-red">Revolution</span>
          <span className="singapore-paradox-keyword-white"> Reaction </span>
          <span className="singapore-paradox-keyword-red">Reform</span>
        </div>
        
        <div className="singapore-paradox-overlay-box">
          <nav className="singapore-paradox-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`singapore-paradox-nav-item ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
      
      {/* 白色背景内容区域 - 自适应高度 */}
      <div className="singapore-paradox-white-box">
        <img src={singaporeImage} alt="Singapore" className="singapore-paradox-content-image" />
      </div>
    </div>
  )
}

export default SingaporeParadox
