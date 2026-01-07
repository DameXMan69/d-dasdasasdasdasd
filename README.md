# RPGM Translator

An advanced web-based automatic translation tool specifically designed for RPG Maker MV/MZ games. The system provides intelligent translation of game text using DeepSeek API while preserving game functionality and avoiding translation of non-essential elements.

## Features

### 🎯 Intelligent Content Filtering
- Automatically excludes music names, image names, and plugin files from translation
- Identifies and translates only relevant game content (dialogue, items, descriptions)
- Preserves game functionality and technical elements

### 🌐 Advanced Translation Engine
- Powered by DeepSeek API for high-quality translations
- Context-aware translation with game-specific terminology
- Supports multiple target languages (Vietnamese, Chinese, Japanese, Korean, Spanish, French, German, Portuguese, Russian)
- Maintains text formatting and special RPG Maker codes

### 📱 Cross-Platform Web Interface
- Responsive design works on desktop and mobile devices
- Progressive Web App (PWA) with offline capabilities
- Modern, intuitive user interface

### ⚡ Batch Processing & Control
- Customizable batch sizes for optimal performance
- Real-time translation progress monitoring
- Pause/resume functionality
- Retry logic with exponential backoff

### 📥 Flexible Download Options
- Download complete translations
- Download partial translations (work-in-progress)
- Maintains original file structure
- Includes translation metadata and installation instructions

### 👁️ Live Preview
- Real-time display of translation progress
- Shows original and translated text pairs
- Format: "EN: [original]" → "VN: [translated]"

## Getting Started

### Prerequisites
- Modern web browser with JavaScript enabled
- DeepSeek API key ([Get one here](https://platform.deepseek.com/))
- RPG Maker MV/MZ game files (JSON format)

### Installation
1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/rpgm-translator.git
   cd rpgm-translator
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000 in your browser

### For Production Deployment
```bash
npm run build    # Build production files
npm run preview  # Test production build locally
```
The `dist/` folder contains the complete production app that can be deployed to any web server.

### Production Build
```bash
npm run build
npm run preview
```

## Usage

### 1. Upload Files
- Select individual JSON files or entire game folders
- Supports drag-and-drop functionality
- Automatically validates and processes RPG Maker files

### 2. Configure Settings
- Enter your DeepSeek API key
- Select target language
- Adjust batch size and retry settings
- Test API connection

### 3. Start Translation
- Monitor real-time progress
- View live translation preview
- Pause/resume as needed
- Download results when complete

## Supported Files

The tool automatically processes these RPG Maker files:
- `Actors.json` - Character data
- `Classes.json` - Job classes
- `Skills.json` - Abilities and spells
- `Items.json` - Consumable items
- `Weapons.json` - Weapon data
- `Armors.json` - Armor and accessories
- `Enemies.json` - Monster data
- `Troops.json` - Enemy groups
- `States.json` - Status effects
- `System.json` - Game system text
- `CommonEvents.json` - Shared events
- `Map###.json` - Individual map files

## Content Filtering

### Automatically Excluded:
- Music file names (BGM, BGS, ME, SE)
- Image file names and paths
- Plugin files and code
- System variables and switches
- Script calls and formulas
- File paths and URLs

### Will Be Translated:
- Dialogue and narrative text
- Character names and descriptions
- Item names and descriptions
- Skill and spell descriptions
- Menu text and choices
- Map names and event text

## API Configuration

The tool uses DeepSeek API for translation. You'll need:
1. A DeepSeek account
2. API key from the platform
3. Sufficient API credits for your translation volume

Rate limiting is automatically handled with:
- 60 requests per minute default limit
- Exponential backoff on failures
- Queue management for batch processing

## Development

### Project Structure
```
src/
├── components/          # UI components
│   ├── App.js          # Main application
│   ├── UploadSection.js # File upload interface
│   ├── SettingsSection.js # Configuration panel
│   └── TranslationSection.js # Translation interface
├── core/               # Core functionality
│   ├── FileProcessor.js # RPG Maker file processing
│   ├── FilterSystem.js  # Content filtering logic
│   ├── TranslationEngine.js # API integration
│   └── DownloadManager.js # File generation
├── styles/             # CSS styles
└── utils/              # Utility functions
```

### Key Technologies
- **Vite** - Build tool and dev server
- **Vanilla JavaScript** - No framework dependencies
- **Axios** - HTTP client for API requests
- **JSZip** - ZIP file generation
- **FileSaver.js** - File download handling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Credits

Created by **Kati Sunoki**

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify your API key is correct
3. Ensure you have sufficient API credits
4. Try reducing batch size if experiencing rate limits

For bug reports and feature requests, please open an issue on GitHub.