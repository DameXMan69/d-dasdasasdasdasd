export class TranslationSection {
    constructor(app) {
        this.app = app
        this.previewItems = []
    }
    
    render() {
        return `
            <div class="translation-section">
                <h2>Translation Progress</h2>
                <p>Monitor and control the translation process</p>
                
                <div class="translation-controls">
                    <button class="btn btn-primary" id="start-translation">
                        ▶️ Start Translation
                    </button>
                    <button class="btn btn-secondary" id="pause-translation" disabled>
                        ⏸️ Pause
                    </button>
                    <button class="btn btn-secondary" id="download-partial">
                        📥 Download Partial
                    </button>
                    <button class="btn btn-primary" id="download-complete" disabled>
                        📦 Download Complete
                    </button>
                </div>
                
                <div class="progress-container">
                    <div class="progress-bar">
                        <div class="progress-fill" id="progress-fill" style="width: 0%"></div>
                    </div>
                    <div class="progress-text" id="progress-text">Ready to start translation</div>
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 24px;">
                    <div>
                        <h3>📋 File Status</h3>
                        <div id="file-status-list" class="file-list">
                            <div style="text-align: center; color: #6b7280; padding: 40px;">
                                No files uploaded yet
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <h3>👁️ Live Preview</h3>
                        <div class="preview-container" id="translation-preview">
                            <div style="text-align: center; color: #6b7280; padding: 40px;">
                                Translation preview will appear here
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    }
    
    bindEvents() {
        const startBtn = document.getElementById('start-translation')
        const pauseBtn = document.getElementById('pause-translation')
        const downloadPartialBtn = document.getElementById('download-partial')
        const downloadCompleteBtn = document.getElementById('download-complete')
        
        startBtn.addEventListener('click', () => {
            this.startTranslation()
        })
        
        pauseBtn.addEventListener('click', () => {
            this.pauseTranslation()
        })
        
        downloadPartialBtn.addEventListener('click', () => {
            this.app.downloadResults(true)
        })
        
        downloadCompleteBtn.addEventListener('click', () => {
            this.app.downloadResults(false)
        })
    }
    
    async startTranslation() {
        const startBtn = document.getElementById('start-translation')
        const pauseBtn = document.getElementById('pause-translation')
        
        startBtn.disabled = true
        pauseBtn.disabled = false
        startBtn.textContent = '🔄 Translating...'
        
        // Clear previous preview
        this.previewItems = []
        this.updatePreview()
        
        try {
            await this.app.startTranslation()
        } finally {
            startBtn.disabled = false
            pauseBtn.disabled = true
            startBtn.textContent = '▶️ Start Translation'
            
            // Enable download complete if all files are done
            const allCompleted = this.app.files.every(f => f.status === 'completed')
            document.getElementById('download-complete').disabled = !allCompleted
        }
    }
    
    pauseTranslation() {
        this.app.pauseTranslation()
        
        const startBtn = document.getElementById('start-translation')
        const pauseBtn = document.getElementById('pause-translation')
        
        startBtn.disabled = false
        pauseBtn.disabled = true
        startBtn.textContent = '▶️ Resume Translation'
    }
    
    updateFileList(files) {
        const fileStatusList = document.getElementById('file-status-list')
        
        if (files.length === 0) {
            fileStatusList.innerHTML = `
                <div style="text-align: center; color: #6b7280; padding: 40px;">
                    No files uploaded yet
                </div>
            `
            return
        }
        
        fileStatusList.innerHTML = files.map(file => {
            const statusClass = {
                'pending': 'status-pending',
                'processing': 'status-processing',
                'completed': 'status-completed',
                'error': 'status-error'
            }[file.status] || 'status-pending'
            
            const statusText = {
                'pending': 'Ready',
                'processing': 'Processing...',
                'completed': 'Completed',
                'error': 'Error'
            }[file.status] || 'Ready'
            
            return `
                <div class="file-item">
                    <div>
                        <div class="file-name">${file.name}</div>
                        <div style="font-size: 14px; color: #6b7280;">
                            ${file.translatableItems.length} items
                        </div>
                    </div>
                    <div class="file-status ${statusClass}">${statusText}</div>
                </div>
            `
        }).join('')
    }
    
    updateProgress(progress) {
        const progressFill = document.getElementById('progress-fill')
        const progressText = document.getElementById('progress-text')
        
        const percentage = progress.total > 0 ? (progress.completed / progress.total) * 100 : 0
        
        progressFill.style.width = `${percentage}%`
        
        if (progress.isRunning && progress.current) {
            progressText.textContent = `Translating ${progress.current}: ${progress.completed}/${progress.total} items (${Math.round(percentage)}%)`
        } else if (progress.completed === progress.total && progress.total > 0) {
            progressText.textContent = `Translation complete: ${progress.completed}/${progress.total} items`
        } else {
            progressText.textContent = `Progress: ${progress.completed}/${progress.total} items (${Math.round(percentage)}%)`
        }
    }
    
    addTranslationPreview(original, translated) {
        this.previewItems.unshift({
            original,
            translated,
            timestamp: Date.now()
        })
        
        // Keep only last 20 items for performance
        if (this.previewItems.length > 20) {
            this.previewItems = this.previewItems.slice(0, 20)
        }
        
        this.updatePreview()
    }
    
    updatePreview() {
        const previewContainer = document.getElementById('translation-preview')
        
        if (this.previewItems.length === 0) {
            previewContainer.innerHTML = `
                <div style="text-align: center; color: #6b7280; padding: 40px;">
                    Translation preview will appear here
                </div>
            `
            return
        }
        
        previewContainer.innerHTML = this.previewItems.map(item => `
            <div class="translation-item fade-in">
                <div class="original-text">EN: ${this.escapeHtml(item.original)}</div>
                <div class="translated-text">VN: ${this.escapeHtml(item.translated)}</div>
            </div>
        `).join('')
        
        // Auto-scroll to top to show latest translation
        previewContainer.scrollTop = 0
    }
    
    escapeHtml(text) {
        const div = document.createElement('div')
        div.textContent = text
        return div.innerHTML
    }
}