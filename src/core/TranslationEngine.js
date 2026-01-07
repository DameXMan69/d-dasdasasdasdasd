import axios from 'axios'

export class TranslationEngine {
    constructor() {
        this.apiKey = ''
        this.baseURL = 'https://api.deepseek.com/v1/chat/completions'
        this.model = 'deepseek-chat'
        this.maxRetries = 3
        this.retryDelay = 1000
        this.requestQueue = []
        this.isProcessing = false
        this.isPaused = false
        
        // Rate limiting
        this.requestsPerMinute = 60
        this.requestTimes = []
    }
    
    configure(settings) {
        this.apiKey = settings.apiKey
        this.maxRetries = settings.maxRetries || 3
        
        if (!this.apiKey) {
            throw new Error('API key is required')
        }
    }
    
    async translate(text, targetLanguage = 'vi') {
        if (!text || !text.trim()) {
            return ''
        }
        
        if (this.isPaused) {
            throw new Error('Translation is paused')
        }
        
        // Wait for rate limit if needed
        await this.waitForRateLimit()
        
        const prompt = this.buildTranslationPrompt(text, targetLanguage)
        
        let lastError = null
        
        for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
            try {
                const result = await this.makeAPIRequest(prompt)
                
                if (result && result.trim()) {
                    return this.cleanTranslationResult(result)
                } else {
                    throw new Error('Empty response from API')
                }
                
            } catch (error) {
                lastError = error
                console.warn(`Translation attempt ${attempt} failed:`, error.message)
                
                if (attempt < this.maxRetries) {
                    const delay = this.retryDelay * Math.pow(2, attempt - 1) // Exponential backoff
                    await this.sleep(delay)
                }
            }
        }
        
        throw new Error(`Translation failed after ${this.maxRetries} attempts: ${lastError.message}`)
    }
    
    buildTranslationPrompt(text, targetLanguage) {
        const languageNames = {
            'vi': 'Vietnamese',
            'zh': 'Chinese (Simplified)',
            'zh-TW': 'Chinese (Traditional)',
            'ja': 'Japanese',
            'ko': 'Korean',
            'es': 'Spanish',
            'fr': 'French',
            'de': 'German',
            'pt': 'Portuguese',
            'ru': 'Russian'
        }
        
        const targetLangName = languageNames[targetLanguage] || targetLanguage
        
        return `You are a professional game translator specializing in RPG Maker games. 
        
Translate the following game text from English to ${targetLangName}:

"${text}"

Requirements:
1. Maintain the original tone and style appropriate for RPG games
2. Keep any special formatting, escape sequences, or control codes intact
3. Preserve character names and proper nouns when appropriate
4. Use natural, fluent ${targetLangName} that sounds native
5. Consider the gaming context and use appropriate terminology
6. If the text contains variables like \\V[1] or \\N[1], keep them exactly as they are
7. Return ONLY the translated text, no explanations or additional content

Translation:`
    }
    
    async makeAPIRequest(prompt) {
        const requestData = {
            model: this.model,
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ],
            max_tokens: 1000,
            temperature: 0.3,
            top_p: 0.8,
            stream: false
        }
        
        const config = {
            headers: {
                'Authorization': `Bearer ${this.apiKey}`,
                'Content-Type': 'application/json'
            },
            timeout: 30000 // 30 second timeout
        }
        
        try {
            const response = await axios.post(this.baseURL, requestData, config)
            
            if (response.data && response.data.choices && response.data.choices[0]) {
                const content = response.data.choices[0].message.content
                return content.trim()
            } else {
                throw new Error('Invalid response format from API')
            }
            
        } catch (error) {
            if (error.response) {
                // API returned an error response
                const status = error.response.status
                const message = error.response.data?.error?.message || error.response.statusText
                
                if (status === 401) {
                    throw new Error('Invalid API key')
                } else if (status === 429) {
                    throw new Error('Rate limit exceeded. Please wait and try again.')
                } else if (status === 500) {
                    throw new Error('API server error. Please try again later.')
                } else {
                    throw new Error(`API error (${status}): ${message}`)
                }
            } else if (error.code === 'ECONNABORTED') {
                throw new Error('Request timeout. Please check your internet connection.')
            } else if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
                throw new Error('Cannot connect to API. Please check your internet connection.')
            } else {
                throw new Error(`Network error: ${error.message}`)
            }
        }
    }
    
    cleanTranslationResult(result) {
        // Remove common prefixes/suffixes that might be added by the AI
        let cleaned = result.trim()
        
        // Remove quotes if the entire result is wrapped in them
        if ((cleaned.startsWith('"') && cleaned.endsWith('"')) ||
            (cleaned.startsWith("'") && cleaned.endsWith("'"))) {
            cleaned = cleaned.slice(1, -1).trim()
        }
        
        // Remove common AI response patterns
        const patterns = [
            /^Translation:\s*/i,
            /^Translated text:\s*/i,
            /^Result:\s*/i,
            /^Output:\s*/i,
            /^\d+\.\s*/,  // Numbered lists
        ]
        
        for (const pattern of patterns) {
            cleaned = cleaned.replace(pattern, '')
        }
        
        return cleaned.trim()
    }
    
    async waitForRateLimit() {
        const now = Date.now()
        
        // Remove requests older than 1 minute
        this.requestTimes = this.requestTimes.filter(time => now - time < 60000)
        
        // If we're at the rate limit, wait
        if (this.requestTimes.length >= this.requestsPerMinute) {
            const oldestRequest = Math.min(...this.requestTimes)
            const waitTime = 60000 - (now - oldestRequest) + 100 // Add 100ms buffer
            
            if (waitTime > 0) {
                console.log(`Rate limit reached, waiting ${waitTime}ms`)
                await this.sleep(waitTime)
            }
        }
        
        // Record this request
        this.requestTimes.push(now)
    }
    
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms))
    }
    
    pause() {
        this.isPaused = true
    }
    
    resume() {
        this.isPaused = false
    }
    
    // Batch translation for better efficiency
    async translateBatch(items, targetLanguage = 'vi', onProgress = null) {
        const results = []
        
        for (let i = 0; i < items.length; i++) {
            if (this.isPaused) {
                throw new Error('Translation paused')
            }
            
            try {
                const translation = await this.translate(items[i].text, targetLanguage)
                results.push({
                    ...items[i],
                    translation
                })
                
                if (onProgress) {
                    onProgress(i + 1, items.length, items[i].text, translation)
                }
                
            } catch (error) {
                console.error(`Failed to translate item ${i}:`, error)
                results.push({
                    ...items[i],
                    translation: null,
                    error: error.message
                })
                
                if (onProgress) {
                    onProgress(i + 1, items.length, items[i].text, null, error.message)
                }
            }
        }
        
        return results
    }
    
    // Get translation statistics
    getStats() {
        return {
            requestsInLastMinute: this.requestTimes.filter(time => Date.now() - time < 60000).length,
            maxRequestsPerMinute: this.requestsPerMinute,
            isPaused: this.isPaused,
            isProcessing: this.isProcessing
        }
    }
}