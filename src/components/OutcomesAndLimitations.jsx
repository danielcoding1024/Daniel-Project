import { useState, useEffect } from 'react'
import './OutcomesAndLimitations.css'
import leeKuanImage from '../assets/leekuanhome/image.webp'
import outcomesImage from '../assets/outcomes/image.webp'

function OutcomesAndLimitations() {
  const [activeNav, setActiveNav] = useState('outcomesAndLimitations')
  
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
    } else if (navId === 'singaporeParadox') {
      navigateToHash('singaporeParadox')
    }
  }

  return (
    <div className="outcomes-and-limitations-container">
      {/* 顶部Header区域 */}
      <div className="outcomes-and-limitations-header-wrapper">
        <img src={leeKuanImage} alt="Lee Kuan" className="outcomes-and-limitations-header-image" />
        <div className="outcomes-and-limitations-title-section">
          <h1 className="outcomes-and-limitations-main-title">Policies of Lee Kuan Yew</h1>
          <p className="outcomes-and-limitations-subtitle">Singapore's Multi-Racial Transformation (1965 to1971）</p>
        </div>
        <div className="outcomes-and-limitations-keywords">
          <span className="outcomes-and-limitations-keyword-red">Revolution</span>
          <span className="outcomes-and-limitations-keyword-white"> Reaction </span>
          <span className="outcomes-and-limitations-keyword-red">Reform</span>
        </div>
        
        <div className="outcomes-and-limitations-overlay-box">
          <nav className="outcomes-and-limitations-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`outcomes-and-limitations-nav-item ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
      
      {/* 白色背景内容区域 - 自适应高度 */}
      <div className="outcomes-and-limitations-white-box">
        <img src={outcomesImage} alt="Outcomes" className="outcomes-and-limitations-content-image" />
        <div className="outcomes-and-limitations-stability-text">
          Stability Achieved,<br />
          Democracy Contained
        </div>
      </div>
    </div>
  )
}

export default OutcomesAndLimitations
