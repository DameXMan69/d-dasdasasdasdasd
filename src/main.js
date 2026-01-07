import './styles/main.css'
import { App } from './components/App.js'
import { registerServiceWorker } from './utils/serviceWorker.js'

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app')
    const loadingElement = document.getElementById('loading')
    
    // Show loading initially
    loadingElement.style.display = 'block'
    
    // Initialize app
    const app = new App(appContainer)
    app.init().then(() => {
        loadingElement.style.display = 'none'
    }).catch(error => {
        console.error('Failed to initialize app:', error)
        loadingElement.innerHTML = `
            <div class="error">
                <h3>Failed to load application</h3>
                <p>${error.message}</p>
            </div>
        `
    })
    
    // Register service worker for PWA
    registerServiceWorker()
})