import JSZip from 'jszip'
import { saveAs } from 'file-saver'

export class DownloadManager {
    constructor() {
        this.zip = null
    }
    
    async downloadFiles(files, isPartial = false) {
        try {
            this.zip = new JSZip()
            
            // Create translated files
            for (const file of files) {
                if (file.status === 'completed' || (isPartial && file.status === 'processing')) {
                    const translatedData = this.applyTranslations(file)
                    const jsonString = JSON.stringify(translatedData, null, 2)
                    
                    // Add to zip
                    this.zip.file(file.name, jsonString)
                }
            }
            
            // Create metadata file
            const metadata = this.createMetadata(files, isPartial)
            this.zip.file('translation_metadata.json', JSON.stringify(metadata, null, 2))
            
            // Create readme file
            const readme = this.createReadme(files, isPartial)
            this.zip.file('README.txt', readme)
            
            // Generate and download zip
            const content = await this.zip.generateAsync({
                type: 'blob',
                compression: 'DEFLATE',
                compressionOptions: {
                    level: 6
                }
            })
            
            const filename = isPartial ? 
                `rpgm_translation_partial_${this.getTimestamp()}.zip` :
                `rpgm_translation_complete_${this.getTimestamp()}.zip`
            
            saveAs(content, filename)
            
        } catch (error) {
            console.error('Download error:', error)
            throw new Error(`Failed to create download: ${error.message}`)
        }
    }
    
    applyTranslations(file) {
        // Clone the original data
        const translatedData = JSON.parse(JSON.stringify(file.originalData))
        
        // Apply translations
        for (const item of file.translatableItems) {
            if (item.translation) {
                this.setNestedProperty(translatedData, item.path, item.translation)
            }
        }
        
        return translatedData
    }
    
    setNestedProperty(obj, path, value) {
        const keys = this.parsePath(path)
        let current = obj
        
        // Navigate to the parent of the target property
        for (let i = 0; i < keys.length - 1; i++) {
            const key = keys[i]
            
            if (current[key] === undefined) {
                // Create missing intermediate objects/arrays
                const nextKey = keys[i + 1]
                current[key] = /^\d+$/.test(nextKey) ? [] : {}
            }
            
            current = current[key]
        }
        
        // Set the final value
        const finalKey = keys[keys.length - 1]
        current[finalKey] = value
    }
    
    parsePath(path) {
        // Parse paths like "[0].name" or "terms.basic.level"
        const keys = []
        const parts = path.split('.')
        
        for (const part of parts) {
            if (part.includes('[') && part.includes(']')) {
                // Handle array indices like "[0]" or "list[5]"
                const match = part.match(/^([^[]*)\[(\d+)\]$/)
                if (match) {
                    if (match[1]) keys.push(match[1]) // Property name before bracket
                    keys.push(parseInt(match[2])) // Array index
                } else {
                    keys.push(part)
                }
            } else {
                keys.push(part)
            }
        }
        
        return keys
    }
    
    createMetadata(files, isPartial) {
        const completedFiles = files.filter(f => f.status === 'completed')
        const processingFiles = files.filter(f => f.status === 'processing')
        const totalItems = files.reduce((sum, f) => sum + f.translatableItems.length, 0)
        const translatedItems = files.reduce((sum, f) => 
            sum + f.translatableItems.filter(item => item.translation).length, 0)
        
        return {
            generatedAt: new Date().toISOString(),
            generatedBy: 'RPGM Translator by Kati Sunoki',
            isPartialTranslation: isPartial,
            statistics: {
                totalFiles: files.length,
                completedFiles: completedFiles.length,
                processingFiles: processingFiles.length,
                totalTranslatableItems: totalItems,
                translatedItems: translatedItems,
                translationProgress: totalItems > 0 ? (translatedItems / totalItems * 100).toFixed(1) + '%' : '0%'
            },
            files: files.map(file => ({
                name: file.name,
                status: file.status,
                size: file.size,
                translatableItems: file.translatableItems.length,
                translatedItems: file.translatableItems.filter(item => item.translation).length,
                lastModified: file.lastModified
            })),
            warnings: this.generateWarnings(files, isPartial)
        }
    }
    
    generateWarnings(files, isPartial) {
        const warnings = []
        
        if (isPartial) {
            warnings.push('This is a partial translation. Some files may not be completely translated.')
        }
        
        const errorFiles = files.filter(f => f.status === 'error')
        if (errorFiles.length > 0) {
            warnings.push(`${errorFiles.length} files had errors during translation.`)
        }
        
        const incompleteFiles = files.filter(f => f.status === 'processing')
        if (incompleteFiles.length > 0) {
            warnings.push(`${incompleteFiles.length} files are still being processed.`)
        }
        
        return warnings
    }
    
    createReadme(files, isPartial) {
        const completedFiles = files.filter(f => f.status === 'completed').length
        const totalFiles = files.length
        const totalItems = files.reduce((sum, f) => sum + f.translatableItems.length, 0)
        const translatedItems = files.reduce((sum, f) => 
            sum + f.translatableItems.filter(item => item.translation).length, 0)
        
        return `RPGM Translation Package
Generated by RPGM Translator
Created by Kati Sunoki
Generated on: ${new Date().toLocaleString()}

=== TRANSLATION SUMMARY ===
Type: ${isPartial ? 'Partial Translation' : 'Complete Translation'}
Files Processed: ${completedFiles}/${totalFiles}
Items Translated: ${translatedItems}/${totalItems}
Progress: ${totalItems > 0 ? (translatedItems / totalItems * 100).toFixed(1) : 0}%

=== INSTALLATION INSTRUCTIONS ===
1. Backup your original game files before installing this translation
2. Extract the translated JSON files from this archive
3. Copy the translated files to your RPG Maker game's "data" folder
4. Replace the original files when prompted
5. Launch your game to see the translation

=== FILE LIST ===
${files.map(file => {
    const progress = file.translatableItems.length > 0 ? 
        (file.translatableItems.filter(item => item.translation).length / file.translatableItems.length * 100).toFixed(1) :
        0
    return `${file.name} - ${file.status} (${progress}% translated)`
}).join('\n')}

=== IMPORTANT NOTES ===
- This translation was generated using AI and may contain errors
- Please report any issues or incorrect translations
- Some technical terms and proper nouns may remain untranslated intentionally
- Game functionality should remain unchanged

=== SUPPORT ===
If you encounter any issues with this translation:
1. Check that all files were copied correctly
2. Verify that your game version is compatible
3. Try restoring from your backup and reinstalling

Thank you for using RPGM Translator!
`
    }
    
    getTimestamp() {
        const now = new Date()
        return now.toISOString().replace(/[:.]/g, '-').slice(0, 19)
    }
    
    // Download individual file
    async downloadSingleFile(file) {
        try {
            const translatedData = this.applyTranslations(file)
            const jsonString = JSON.stringify(translatedData, null, 2)
            const blob = new Blob([jsonString], { type: 'application/json' })
            
            const filename = file.name.replace('.json', '_translated.json')
            saveAs(blob, filename)
            
        } catch (error) {
            console.error('Single file download error:', error)
            throw new Error(`Failed to download ${file.name}: ${error.message}`)
        }
    }
    
    // Create backup of original files
    async createBackup(files) {
        try {
            this.zip = new JSZip()
            
            for (const file of files) {
                const jsonString = JSON.stringify(file.originalData, null, 2)
                this.zip.file(file.name, jsonString)
            }
            
            const content = await this.zip.generateAsync({
                type: 'blob',
                compression: 'DEFLATE',
                compressionOptions: {
                    level: 6
                }
            })
            
            const filename = `rpgm_backup_${this.getTimestamp()}.zip`
            saveAs(content, filename)
            
        } catch (error) {
            console.error('Backup creation error:', error)
            throw new Error(`Failed to create backup: ${error.message}`)
        }
    }
}