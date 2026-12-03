import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { siteConfig } from './config/siteConfig'
import './styles.css'

document.title = `${siteConfig.name} | Custom Frontends & Landing Pages`
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)