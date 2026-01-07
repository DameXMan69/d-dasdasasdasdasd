export class FilterSystem {
    constructor() {
        // Patterns to exclude from translation
        this.excludePatterns = [
            // File extensions and paths
            /\.(png|jpg|jpeg|gif|bmp|webp|svg)$/i,
            /\.(mp3|wav|ogg|m4a|aac)$/i,
            /\.(mp4|webm|ogv)$/i,
            /\.(js|json|txt|csv)$/i,
            
            // File paths
            /^(img|audio|movies|data|js|plugins)\//i,
            /^[a-zA-Z]:\\/,  // Windows paths
            /^\/[a-zA-Z]/,   // Unix paths
            
            // Plugin and script patterns
            /^<script>/i,
            /^function\s*\(/i,
            /^var\s+/i,
            /^let\s+/i,
            /^const\s+/i,
            /^\$[a-zA-Z]/,
            /^this\./i,
            
            // System variables and switches
            /^\$dataSystem/i,
            /^\$gameVariables/i,
            /^\$gameSwitches/i,
            /^\$gameActors/i,
            
            // Common non-translatable patterns
            /^[0-9]+$/,           // Pure numbers
            /^[a-zA-Z0-9_]+$/,    // Variable names
            /^#[0-9a-fA-F]{6}$/,  // Hex colors
            /^rgb\(/i,            // RGB colors
            /^rgba\(/i,           // RGBA colors
            
            // Empty or whitespace only
            /^\s*$/,
            
            // Common system terms that shouldn't be translated
            /^(true|false|null|undefined)$/i,
            /^(on|off|yes|no)$/i,
            
            // File names without extensions
            /^[A-Za-z0-9_-]+$/,
            
            // URLs and email addresses
            /^https?:\/\//i,
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            
            // Mathematical expressions
            /^[\d\+\-\*\/\(\)\s]+$/,
            
            // Plugin parameters format
            /^<[^>]+>$/,
            
            // Common RPG Maker system strings
            /^Battle\d+$/i,
            /^Actor\d+$/i,
            /^Enemy\d+$/i,
            /^State\d+$/i,
            /^Item\d+$/i,
            /^Weapon\d+$/i,
            /^Armor\d+$/i,
            /^Skill\d+$/i,
            /^Class\d+$/i,
        ]
        
        // Keywords that indicate non-translatable content
        this.excludeKeywords = [
            'filename', 'filepath', 'url', 'script', 'code', 'function',
            'variable', 'switch', 'plugin', 'system', 'data', 'config',
            'setting', 'parameter', 'arg', 'value', 'key', 'id'
        ]
        
        // Minimum length for translatable text
        this.minLength = 2
        
        // Maximum length for translatable text (to avoid processing huge data)
        this.maxLength = 1000
    }
    
    filterTranslatableContent(items) {
        return items.filter(item => this.isTranslatable(item))
    }
    
    isTranslatable(item) {
        if (!item || !item.text) {
            return false
        }
        
        const text = item.text.trim()
        
        // Check length constraints
        if (text.length < this.minLength || text.length > this.maxLength) {
            return false
        }
        
        // Check exclude patterns
        for (const pattern of this.excludePatterns) {
            if (pattern.test(text)) {
                return false
            }
        }
        
        // Check for exclude keywords in context or type
        const context = (item.context || '').toLowerCase()
        const type = (item.type || '').toLowerCase()
        
        for (const keyword of this.excludeKeywords) {
            if (context.includes(keyword) || type.includes(keyword)) {
                return false
            }
        }
        
        // Additional specific checks
        if (this.isSystemFile(text)) return false
        if (this.isPluginContent(text)) return false
        if (this.isMusicFile(text)) return false
        if (this.isImageFile(text)) return false
        if (this.isCodeSnippet(text)) return false
        if (this.isFormula(text)) return false
        
        // Check if it's likely to be translatable text
        return this.isLikelyTranslatableText(text)
    }
    
    isSystemFile(text) {
        const systemFiles = [
            'System.json', 'Actors.json', 'Classes.json', 'Skills.json',
            'Items.json', 'Weapons.json', 'Armors.json', 'Enemies.json',
            'Troops.json', 'States.json', 'Animations.json', 'Tilesets.json',
            'CommonEvents.json', 'MapInfos.json'
        ]
        
        return systemFiles.some(file => text.includes(file))
    }
    
    isPluginContent(text) {
        // Check for plugin-related patterns
        const pluginPatterns = [
            /Plugin\s*Command/i,
            /Plugin\s*Parameter/i,
            /@[a-zA-Z]+/,  // Plugin annotations
            /\$plugins/i,
            /PluginManager/i,
            /^MZ_/i,       // MZ plugin prefix
            /^YEP_/i,      // Yanfly plugin prefix
            /^SRD_/i,      // SumRndmDde plugin prefix
        ]
        
        return pluginPatterns.some(pattern => pattern.test(text))
    }
    
    isMusicFile(text) {
        const musicExtensions = ['.mp3', '.wav', '.ogg', '.m4a', '.aac']
        const musicFolders = ['audio/bgm/', 'audio/bgs/', 'audio/me/', 'audio/se/']
        
        return musicExtensions.some(ext => text.toLowerCase().includes(ext)) ||
               musicFolders.some(folder => text.toLowerCase().includes(folder))
    }
    
    isImageFile(text) {
        const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.webp', '.svg']
        const imageFolders = ['img/animations/', 'img/battlebacks1/', 'img/battlebacks2/', 
                             'img/characters/', 'img/enemies/', 'img/faces/', 'img/parallaxes/',
                             'img/pictures/', 'img/sv_actors/', 'img/sv_enemies/', 'img/system/',
                             'img/tilesets/', 'img/titles1/', 'img/titles2/']
        
        return imageExtensions.some(ext => text.toLowerCase().includes(ext)) ||
               imageFolders.some(folder => text.toLowerCase().includes(folder))
    }
    
    isCodeSnippet(text) {
        const codePatterns = [
            /^\s*if\s*\(/i,
            /^\s*for\s*\(/i,
            /^\s*while\s*\(/i,
            /^\s*function\s*\(/i,
            /^\s*return\s+/i,
            /^\s*var\s+/i,
            /^\s*let\s+/i,
            /^\s*const\s+/i,
            /^\s*\$[a-zA-Z]/,
            /^\s*this\./,
            /^\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*=/,
            /^\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*\(/,
            /\{[^}]*\}/,  // Object literals
            /\[[^\]]*\]/,  // Array literals
        ]
        
        return codePatterns.some(pattern => pattern.test(text))
    }
    
    isFormula(text) {
        // Check for mathematical formulas and expressions
        const formulaPatterns = [
            /^[\d\+\-\*\/\(\)\s\.]+$/,  // Pure math
            /^[a-z]\s*[\+\-\*\/]\s*\d/i,  // Variable math
            /^\$[a-zA-Z]/,  // RPG Maker variables
            /^\\[a-zA-Z]/,  // Escape sequences
        ]
        
        return formulaPatterns.some(pattern => pattern.test(text))
    }
    
    isLikelyTranslatableText(text) {
        // Check if text contains letters (not just numbers/symbols)
        if (!/[a-zA-Z\u00C0-\u017F\u0100-\u024F\u1E00-\u1EFF]/.test(text)) {
            return false
        }
        
        // Check if it's mostly punctuation or symbols
        const letterCount = (text.match(/[a-zA-Z\u00C0-\u017F\u0100-\u024F\u1E00-\u1EFF]/g) || []).length
        const totalLength = text.length
        
        if (letterCount / totalLength < 0.3) {
            return false
        }
        
        // Check for common translatable patterns
        const translatablePatterns = [
            /[.!?]$/,  // Ends with sentence punctuation
            /^[A-Z]/,  // Starts with capital letter
            /\s+/,     // Contains spaces (likely sentences)
        ]
        
        // If it matches translatable patterns, it's likely translatable
        if (translatablePatterns.some(pattern => pattern.test(text))) {
            return true
        }
        
        // For shorter text, be more lenient
        if (text.length <= 20 && letterCount >= 2) {
            return true
        }
        
        // For longer text, require more structure
        if (text.length > 20) {
            return /\s+/.test(text) || /[.!?,:;]/.test(text)
        }
        
        return false
    }
    
    // Get statistics about filtering
    getFilterStats(originalItems, filteredItems) {
        const excluded = originalItems.length - filteredItems.length
        const exclusionReasons = {}
        
        originalItems.forEach(item => {
            if (!this.isTranslatable(item)) {
                const reason = this.getExclusionReason(item)
                exclusionReasons[reason] = (exclusionReasons[reason] || 0) + 1
            }
        })
        
        return {
            total: originalItems.length,
            included: filteredItems.length,
            excluded: excluded,
            exclusionRate: (excluded / originalItems.length * 100).toFixed(1) + '%',
            reasons: exclusionReasons
        }
    }
    
    getExclusionReason(item) {
        if (!item || !item.text) return 'No text'
        
        const text = item.text.trim()
        
        if (text.length < this.minLength) return 'Too short'
        if (text.length > this.maxLength) return 'Too long'
        
        for (const pattern of this.excludePatterns) {
            if (pattern.test(text)) {
                if (pattern.source.includes('png|jpg')) return 'Image file'
                if (pattern.source.includes('mp3|wav')) return 'Audio file'
                if (pattern.source.includes('^[0-9]+$')) return 'Pure number'
                if (pattern.source.includes('script')) return 'Script content'
                return 'Pattern match'
            }
        }
        
        if (this.isSystemFile(text)) return 'System file'
        if (this.isPluginContent(text)) return 'Plugin content'
        if (this.isMusicFile(text)) return 'Music file'
        if (this.isImageFile(text)) return 'Image file'
        if (this.isCodeSnippet(text)) return 'Code snippet'
        if (this.isFormula(text)) return 'Formula'
        if (!this.isLikelyTranslatableText(text)) return 'Not translatable text'
        
        return 'Unknown'
    }
}