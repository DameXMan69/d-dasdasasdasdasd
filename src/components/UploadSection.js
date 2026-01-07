export class UploadSection {
    constructor(app) {
        this.app = app
    }
    
    render() {
        return `
            <div class="upload-section">
                <h2>Upload RPG Maker Files</h2>
                <p>Select individual JSON files or upload entire game folders</p>
                
                <div class="upload-area" id="upload-area">
                    <div class="upload-icon">📁</div>
                    <div class="upload-text">Drag and drop files here</div>
                    <div class="upload-subtext">or click to browse</div>
                </div>
                
                <div class="upload-buttons">
                    <button class="btn btn-primary" id="select-files">
                        📄 Select Files
                    </button>
                    <button class="btn btn-secondary" id="select-folder">
                        📁 Select Folder
                    </button>
                </div>
                
                <input type="file" id="file-input" class="file-input" multiple accept=".json">
                <input type="file" id="folder-input" class="file-input" webkitdirectory>
                
                <div id="file-list" class="file-list" style="display: none;">
                    <h3>Uploaded Files</h3>
                    <div id="file-items"></div>
                </div>
            </div>
        `
    }
    
    bindEvents() {
        const uploadArea = document.getElementById('upload-area')
        const fileInput = document.getElementById('file-input')
        const folderInput = document.getElementById('folder-input')
        const selectFilesBtn = document.getElementById('select-files')
        const selectFolderBtn = document.getElementById('select-folder')
        
        // Drag and drop events
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault()
            uploadArea.classList.add('dragover')
        })
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover')
        })
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault()
            uploadArea.classList.remove('dragover')
            
            const files = Array.from(e.dataTransfer.files)
            this.handleFiles(files)
        })
        
        // Click to upload
        uploadArea.addEventListener('click', () => {
            fileInput.click()
        })
        
        // Button events
        selectFilesBtn.addEventListener('click', () => {
            fileInput.click()
        })
        
        selectFolderBtn.addEventListener('click', () => {
            folderInput.click()
        })
        
        // File input events
        fileInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files)
            this.handleFiles(files)
        })
        
        folderInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files)
            this.handleFiles(files)
        })
    }
    
    async handleFiles(files) {
        // Filter for JSON files only
        const jsonFiles = files.filter(file => 
            file.name.toLowerCase().endsWith('.json') && 
            file.type === 'application/json'
        )
        
        if (jsonFiles.length === 0) {
            this.app.showMessage('Please select valid JSON files from RPG Maker games', 'error')
            return
        }
        
        if (jsonFiles.length !== files.length) {
            this.app.showMessage(`Filtered ${files.length - jsonFiles.length} non-JSON files`, 'warning')
        }
        
        // Show loading state
        const uploadArea = document.getElementById('upload-area')
        const originalContent = uploadArea.innerHTML
        uploadArea.innerHTML = `
            <div class="spinner"></div>
            <div>Processing ${jsonFiles.length} files...</div>
        `
        
        try {
            await this.app.processFiles(jsonFiles)
            this.app.showMessage(`Successfully processed ${jsonFiles.length} files`, 'success')
        } catch (error) {
            this.app.showMessage('Error processing files: ' + error.message, 'error')
        } finally {
            // Restore upload area
            uploadArea.innerHTML = originalContent
        }
    }
    
    updateFileList(files) {
        const fileList = document.getElementById('file-list')
        const fileItems = document.getElementById('file-items')
        
        if (files.length === 0) {
            fileList.style.display = 'none'
            return
        }
        
        fileList.style.display = 'block'
        fileItems.innerHTML = files.map(file => `
            <div class="file-item">
                <div>
                    <div class="file-name">${file.name}</div>
                    <div style="font-size: 14px; color: #6b7280;">
                        ${file.translatableItems.length} translatable items
                    </div>
                </div>
                <div class="file-status status-pending">Ready</div>
            </div>
        `).join('')
    }
}