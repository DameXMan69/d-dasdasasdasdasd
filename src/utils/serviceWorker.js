export function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', async () => {
            try {
                const registration = await navigator.serviceWorker.register('/sw.js')
                console.log('ServiceWorker registered successfully:', registration.scope)
                
                // Check for updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            // New content is available, notify user
                            showUpdateNotification()
                        }
                    })
                })
                
            } catch (error) {
                console.log('ServiceWorker registration failed:', error)
            }
        })
    }
}

function showUpdateNotification() {
    // Create update notification
    const notification = document.createElement('div')
    notification.className = 'update-notification'
    notification.innerHTML = `
        <div class="update-content">
            <span>🔄 New version available!</span>
            <button onclick="window.location.reload()" class="btn btn-primary btn-sm">
                Update Now
            </button>
            <button onclick="this.parentElement.parentElement.remove()" class="btn btn-secondary btn-sm">
                Later
            </button>
        </div>
    `
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        padding: 16px;
        z-index: 10000;
        max-width: 300px;
    `
    
    const updateContent = notification.querySelector('.update-content')
    updateContent.style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
    `
    
    document.body.appendChild(notification)
    
    // Auto-remove after 10 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove()
        }
    }, 10000)
}