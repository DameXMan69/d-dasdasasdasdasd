export class SettingsSection {
    constructor(app) {
        this.app = app
    }
    
    render() {
        return `
            <div class="settings-section">
                <h2>Translation Settings</h2>
                <p>Configure your translation preferences and API settings</p>
                
                <div class="settings-grid">
                    <div class="setting-group">
                        <h3>🔑 API Configuration</h3>
                        <div class="form-group">
                            <label class="form-label" for="api-key">DeepSeek API Key</label>
                            <input 
                                type="password" 
                                id="api-key" 
                                class="form-input" 
                                placeholder="Enter your DeepSeek API key"
                                value="${this.app.settings.apiKey}"
                            >
                            <div style="font-size: 12px; color: #6b7280; margin-top: 4px;">
                                Your API key is stored locally and never sent to our servers
                            </div>
                        </div>
                    </div>
                    
                    <div class="setting-group">
                        <h3>🌐 Translation Options</h3>
                        <div class="form-group">
                            <label class="form-label" for="target-language">Target Language</label>
                            <select id="target-language" class="form-select">
                                <option value="vi" ${this.app.settings.targetLanguage === 'vi' ? 'selected' : ''}>Vietnamese</option>
                                <option value="zh" ${this.app.settings.targetLanguage === 'zh' ? 'selected' : ''}>Chinese (Simplified)</option>
                                <option value="zh-TW" ${this.app.settings.targetLanguage === 'zh-TW' ? 'selected' : ''}>Chinese (Traditional)</option>
                                <option value="ja" ${this.app.settings.targetLanguage === 'ja' ? 'selected' : ''}>Japanese</option>
                                <option value="ko" ${this.app.settings.targetLanguage === 'ko' ? 'selected' : ''}>Korean</option>
                                <option value="es" ${this.app.settings.targetLanguage === 'es' ? 'selected' : ''}>Spanish</option>
                                <option value="fr" ${this.app.settings.targetLanguage === 'fr' ? 'selected' : ''}>French</option>
                                <option value="de" ${this.app.settings.targetLanguage === 'de' ? 'selected' : ''}>German</option>
                                <option value="pt" ${this.app.settings.targetLanguage === 'pt' ? 'selected' : ''}>Portuguese</option>
                                <option value="ru" ${this.app.settings.targetLanguage === 'ru' ? 'selected' : ''}>Russian</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="setting-group">
                        <h3>⚡ Performance Settings</h3>
                        <div class="form-group">
                            <label class="form-label" for="batch-size">Batch Size</label>
                            <select id="batch-size" class="form-select">
                                <option value="5" ${this.app.settings.batchSize === 5 ? 'selected' : ''}>5 (Slower, more stable)</option>
                                <option value="10" ${this.app.settings.batchSize === 10 ? 'selected' : ''}>10 (Recommended)</option>
                                <option value="20" ${this.app.settings.batchSize === 20 ? 'selected' : ''}>20 (Faster, may hit rate limits)</option>
                                <option value="50" ${this.app.settings.batchSize === 50 ? 'selected' : ''}>50 (Fastest, high risk)</option>
                            </select>
                            <div style="font-size: 12px; color: #6b7280; margin-top: 4px;">
                                Number of items to translate in each batch
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label" for="max-retries">Max Retries</label>
                            <select id="max-retries" class="form-select">
                                <option value="1" ${this.app.settings.maxRetries === 1 ? 'selected' : ''}>1</option>
                                <option value="3" ${this.app.settings.maxRetries === 3 ? 'selected' : ''}>3 (Recommended)</option>
                                <option value="5" ${this.app.settings.maxRetries === 5 ? 'selected' : ''}>5</option>
                                <option value="10" ${this.app.settings.maxRetries === 10 ? 'selected' : ''}>10</option>
                            </select>
                            <div style="font-size: 12px; color: #6b7280; margin-top: 4px;">
                                Number of retry attempts for failed translations
                            </div>
                        </div>
                    </div>
                    
                    <div class="setting-group">
                        <h3>🎯 Content Filtering</h3>
                        <div style="font-size: 14px; color: #6b7280; line-height: 1.5;">
                            <p><strong>Automatically excluded from translation:</strong></p>
                            <ul style="margin: 8px 0 0 20px;">
                                <li>Music file names (BGM, BGS, ME, SE)</li>
                                <li>Image file names and paths</li>
                                <li>Plugin files and code</li>
                                <li>System variables and switches</li>
                                <li>Script calls and formulas</li>
                            </ul>
                            <p style="margin-top: 12px;"><strong>Will be translated:</strong></p>
                            <ul style="margin: 8px 0 0 20px;">
                                <li>Dialogue and narrative text</li>
                                <li>Character names and descriptions</li>
                                <li>Item names and descriptions</li>
                                <li>Skill and spell descriptions</li>
                                <li>Menu text and choices</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div style="margin-top: 32px; text-align: center;">
                    <button class="btn btn-primary" id="save-settings">
                        💾 Save Settings
                    </button>
                    <button class="btn btn-secondary" id="test-api" style="margin-left: 16px;">
                        🧪 Test API Connection
                    </button>
                </div>
            </div>
        `
    }
    
    bindEvents() {
        const apiKeyInput = document.getElementById('api-key')
        const targetLanguageSelect = document.getElementById('target-language')
        const batchSizeSelect = document.getElementById('batch-size')
        const maxRetriesSelect = document.getElementById('max-retries')
        const saveBtn = document.getElementById('save-settings')
        const testBtn = document.getElementById('test-api')
        
        // Auto-save on change
        const autoSave = () => {
            this.app.updateSetting('apiKey', apiKeyInput.value)
            this.app.updateSetting('targetLanguage', targetLanguageSelect.value)
            this.app.updateSetting('batchSize', parseInt(batchSizeSelect.value))
            this.app.updateSetting('maxRetries', parseInt(maxRetriesSelect.value))
        }
        
        apiKeyInput.addEventListener('input', autoSave)
        targetLanguageSelect.addEventListener('change', autoSave)
        batchSizeSelect.addEventListener('change', autoSave)
        maxRetriesSelect.addEventListener('change', autoSave)
        
        saveBtn.addEventListener('click', () => {
            autoSave()
            this.app.showMessage('Settings saved successfully!', 'success')
        })
        
        testBtn.addEventListener('click', async () => {
            await this.testApiConnection()
        })
    }
    
    async testApiConnection() {
        const testBtn = document.getElementById('test-api')
        const originalText = testBtn.textContent
        
        testBtn.textContent = '🔄 Testing...'
        testBtn.disabled = true
        
        try {
            if (!this.app.settings.apiKey) {
                throw new Error('Please enter your API key first')
            }
            
            // Test with a simple translation
            this.app.translationEngine.configure(this.app.settings)
            const result = await this.app.translationEngine.translate('Hello', this.app.settings.targetLanguage)
            
            if (result) {
                this.app.showMessage('✅ API connection successful!', 'success')
            } else {
                throw new Error('API returned empty response')
            }
            
        } catch (error) {
            console.error('API test failed:', error)
            this.app.showMessage('❌ API test failed: ' + error.message, 'error')
        } finally {
            testBtn.textContent = originalText
            testBtn.disabled = false
        }
    }
    
    updateUI() {
        // Update form values with current settings
        const apiKeyInput = document.getElementById('api-key')
        const targetLanguageSelect = document.getElementById('target-language')
        const batchSizeSelect = document.getElementById('batch-size')
        const maxRetriesSelect = document.getElementById('max-retries')
        
        if (apiKeyInput) apiKeyInput.value = this.app.settings.apiKey
        if (targetLanguageSelect) targetLanguageSelect.value = this.app.settings.targetLanguage
        if (batchSizeSelect) batchSizeSelect.value = this.app.settings.batchSize
        if (maxRetriesSelect) maxRetriesSelect.value = this.app.settings.maxRetries
    }
}