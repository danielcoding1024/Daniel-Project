import { useState, useEffect } from 'react'
import './ReformMeasures.css'
import leeKuanImage from '../assets/leekuanhome/image.webp'
import reformImage from '../assets/reform/image.webp'
import reformImageCopy from '../assets/reform/image copy.webp'

function ReformMeasures() {
  const [activeNav, setActiveNav] = useState('reformMeasures')
  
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
    <div className="reform-measures-container">
      {/* 顶部Header区域 */}
      <div className="reform-measures-header-wrapper">
        <img src={leeKuanImage} alt="Lee Kuan" className="reform-measures-header-image" />
        <div className="reform-measures-title-section">
          <h1 className="reform-measures-main-title">Policies of Lee Kuan Yew</h1>
          <p className="reform-measures-subtitle">Singapore's Multi-Racial Transformation (1965 to1971）</p>
        </div>
        <div className="reform-measures-keywords">
          <span className="reform-measures-keyword-red">Revolution</span>
          <span className="reform-measures-keyword-white"> Reaction </span>
          <span className="reform-measures-keyword-red">Reform</span>
        </div>
        
        <div className="reform-measures-overlay-box">
          <nav className="reform-measures-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`reform-measures-nav-item ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
      
      {/* 白色背景内容区域 - 自适应高度 */}
      <div className="reform-measures-white-box">
        <img src={reformImage} alt="Reform" className="reform-measures-content-image" />
        <img src={reformImageCopy} alt="Reform Copy" className="reform-measures-content-image-copy" />
      </div>
    </div>
  )
}

export default ReformMeasures
