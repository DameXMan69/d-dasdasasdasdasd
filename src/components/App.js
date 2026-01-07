import { FileProcessor } from '../core/FileProcessor.js'
import { TranslationEngine } from '../core/TranslationEngine.js'
import { FilterSystem } from '../core/FilterSystem.js'
import { DownloadManager } from '../core/DownloadManager.js'
import { UploadSection } from './UploadSection.js'
import { SettingsSection } from './SettingsSection.js'
import { TranslationSection } from './TranslationSection.js'

export class App {
    constructor(container) {
        this.container = container
        this.currentTab = 'upload'
        this.settings = {
            apiKey: '',
            targetLanguage: 'vi',
            batchSize: 10,
            maxRetries: 3
        }
        
        // Initialize core components
        this.fileProcessor = new FileProcessor()
        this.filterSystem = new FilterSystem()
        this.translationEngine = new TranslationEngine()
        this.downloadManager = new DownloadManager()
        
        // Initialize UI components
        this.uploadSection = new UploadSection(this)
        this.settingsSection = new SettingsSection(this)
        this.translationSection = new TranslationSection(this)
        
        this.files = []
        this.translationProgress = {
            total: 0,
            completed: 0,
            current: null,
            isRunning: false
        }
    }
    
    async init() {
        this.render()
        this.bindEvents()
        this.loadSettings()
    }
    
    render() {
        this.container.innerHTML = `
            <div class="app">
                <div class="tab-container">
                    <button class="tab ${this.currentTab === 'upload' ? 'active' : ''}" data-tab="upload">
                        📁 Upload Files
                    </button>
                    <button class="tab ${this.currentTab === 'settings' ? 'active' : ''}" data-tab="settings">
                        ⚙️ Settings
                    </button>
                    <button class="tab ${this.currentTab === 'translate' ? 'active' : ''}" data-tab="translate">
                        🌐 Translate
                    </button>
                </div>
                <div class="tab-content">
                    <div id="upload-content" class="tab-panel ${this.currentTab === 'upload' ? 'active' : 'hidden'}">
                        ${this.uploadSection.render()}
                    </div>
                    <div id="settings-content" class="tab-panel ${this.currentTab === 'settings' ? 'active' : 'hidden'}">
                        ${this.settingsSection.render()}
                    </div>
                    <div id="translate-content" class="tab-panel ${this.currentTab === 'translate' ? 'active' : 'hidden'}">
                        ${this.translationSection.render()}
                    </div>
                </div>
            </div>
        `
        
        // Initialize component event handlers
        this.uploadSection.bindEvents()
        this.settingsSection.bindEvents()
        this.translationSection.bindEvents()
    }
    
    bindEvents() {
        // Tab switching
        this.container.addEventListener('click', (e) => {
            if (e.target.classList.contains('tab')) {
                const tab = e.target.dataset.tab
                this.switchTab(tab)
            }
        })
    }
    
    switchTab(tab) {
        this.currentTab = tab
        
        // Update tab buttons
        this.container.querySelectorAll('.tab').forEach(tabBtn => {
            tabBtn.classList.toggle('active', tabBtn.dataset.tab === tab)
        })
        
        // Update tab content
        this.container.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.toggle('hidden', !panel.id.includes(tab))
            panel.classList.toggle('active', panel.id.includes(tab))
        })
    }
    
    loadSettings() {
        const saved = localStorage.getItem('rpgm-translator-settings')
        if (saved) {
            this.settings = { ...this.settings, ...JSON.parse(saved) }
            this.settingsSection.updateUI()
        }
    }
    
    saveSettings() {
        localStorage.setItem('rpgm-translator-settings', JSON.stringify(this.settings))
    }
    
    updateSetting(key, value) {
        this.settings[key] = value
        this.saveSettings()
    }
    
    async processFiles(files) {
        try {
            this.files = []
            
            for (const file of files) {
                const processed = await this.fileProcessor.processFile(file)
                if (processed) {
                    this.files.push(processed)
                }
            }
            
            this.uploadSection.updateFileList(this.files)
            
            if (this.files.length > 0) {
                this.switchTab('translate')
                this.translationSection.updateFileList(this.files)
            }
            
        } catch (error) {
            console.error('Error processing files:', error)
            this.showMessage('Error processing files: ' + error.message, 'error')
        }
    }
    
    async startTranslation() {
        if (!this.settings.apiKey) {
            this.showMessage('Please set your DeepSeek API key in Settings', 'error')
            return
        }
        
        if (this.files.length === 0) {
            this.showMessage('Please upload files first', 'error')
            return
        }
        
        this.translationProgress.isRunning = true
        this.translationProgress.total = this.files.reduce((sum, file) => sum + file.translatableItems.length, 0)
        this.translationProgress.completed = 0
        
        this.translationEngine.configure(this.settings)
        
        try {
            for (const file of this.files) {
                this.translationProgress.current = file.name
                await this.translateFile(file)
            }
            
            this.showMessage('Translation completed successfully!', 'success')
        } catch (error) {
            console.error('Translation error:', error)
            this.showMessage('Translation error: ' + error.message, 'error')
        } finally {
            this.translationProgress.isRunning = false
            this.translationProgress.current = null
        }
    }
    
    async translateFile(file) {
        file.status = 'processing'
        this.translationSection.updateFileList(this.files)
        
        const filteredItems = this.filterSystem.filterTranslatableContent(file.translatableItems)
        
        for (let i = 0; i < filteredItems.length; i += this.settings.batchSize) {
            const batch = filteredItems.slice(i, i + this.settings.batchSize)
            
            for (const item of batch) {
                try {
                    const translation = await this.translationEngine.translate(item.text, this.settings.targetLanguage)
                    item.translation = translation
                    
                    this.translationProgress.completed++
                    this.translationSection.addTranslationPreview(item.text, translation)
                    this.translationSection.updateProgress(this.translationProgress)
                    
                } catch (error) {
                    console.error('Error translating item:', error)
                    item.error = error.message
                }
            }
        }
        
        file.status = 'completed'
        this.translationSection.updateFileList(this.files)
    }
    
    pauseTranslation() {
        this.translationProgress.isRunning = false
        this.translationEngine.pause()
    }
    
    async downloadResults(partial = false) {
        try {
            const filesToDownload = partial ? 
                this.files.filter(f => f.status === 'completed' || f.status === 'processing') :
                this.files.filter(f => f.status === 'completed')
            
            if (filesToDownload.length === 0) {
                this.showMessage('No files ready for download', 'warning')
                return
            }
            
            await this.downloadManager.downloadFiles(filesToDownload, partial)
            this.showMessage(`Downloaded ${filesToDownload.length} files successfully`, 'success')
            
        } catch (error) {
            console.error('Download error:', error)
            this.showMessage('Download error: ' + error.message, 'error')
        }
    }
    
    showMessage(text, type = 'info') {
        // Create message element
        const message = document.createElement('div')
        message.className = `message message-${type} fade-in`
        message.textContent = text
        
        // Insert at top of current tab content
        const activePanel = this.container.querySelector('.tab-panel.active')
        activePanel.insertBefore(message, activePanel.firstChild)
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (message.parentNode) {
                message.remove()
            }
        }, 5000)
    }
}