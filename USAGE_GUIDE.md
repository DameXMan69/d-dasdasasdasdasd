# RPGM Translator - Usage Guide

## Quick Start

### 1. Get Your DeepSeek API Key
1. Visit [DeepSeek Platform](https://platform.deepseek.com/)
2. Create an account or sign in
3. Navigate to API Keys section
4. Generate a new API key
5. Copy the key (you'll need it in step 3)

### 2. Prepare Your RPG Maker Files
- Locate your RPG Maker game's `data` folder
- The folder should contain JSON files like:
  - `Actors.json`
  - `Items.json` 
  - `Skills.json`
  - `Map001.json`, `Map002.json`, etc.
  - And other game data files

### 3. Use the Translator

#### Step 1: Upload Files
1. Open the RPGM Translator in your browser
2. Go to the "Upload Files" tab
3. Either:
   - Drag and drop JSON files onto the upload area
   - Click "Select Files" to choose individual files
   - Click "Select Folder" to upload entire data folder

#### Step 2: Configure Settings
1. Switch to the "Settings" tab
2. Enter your DeepSeek API key
3. Select your target language (default: Vietnamese)
4. Adjust batch size if needed:
   - **5**: Slower but more stable
   - **10**: Recommended for most users
   - **20**: Faster but may hit rate limits
   - **50**: Fastest but high risk of errors
5. Click "Test API Connection" to verify your setup

#### Step 3: Start Translation
1. Go to the "Translate" tab
2. Review the files to be translated
3. Click "Start Translation"
4. Monitor the progress in real-time:
   - Progress bar shows overall completion
   - Live preview shows translations as they happen
   - File status shows individual file progress

#### Step 4: Download Results
- **Download Partial**: Get files that are already completed (useful if you need to stop early)
- **Download Complete**: Get all files when translation is finished

## Understanding the Interface

### Upload Section
- **Drag & Drop Area**: Simply drag JSON files here
- **File List**: Shows uploaded files and translatable item counts
- **Validation**: Only accepts valid RPG Maker JSON files

### Settings Section
- **API Key**: Your DeepSeek API key (stored locally, never sent to our servers)
- **Target Language**: Choose from 10+ supported languages
- **Batch Size**: Controls translation speed vs stability
- **Max Retries**: How many times to retry failed translations

### Translation Section
- **Controls**: Start, pause, and download buttons
- **Progress Bar**: Visual progress indicator
- **File Status**: Shows which files are pending/processing/completed
- **Live Preview**: Real-time translation display in "EN: → VN:" format

## Content Filtering

The tool automatically identifies what should and shouldn't be translated:

### ✅ Will Be Translated:
- Character names and descriptions
- Item names and descriptions
- Skill and spell descriptions
- Dialogue text
- Menu text and choices
- Map names
- Story text

### ❌ Won't Be Translated:
- Music file names (BGM001.ogg, etc.)
- Image file names (Actor1.png, etc.)
- Plugin code and scripts
- System variables ($gameVariables, etc.)
- File paths and URLs
- Pure numbers and formulas

## Tips for Best Results

### Before Starting:
1. **Backup Your Files**: Always keep original files safe
2. **Test with Small Batch**: Try a few files first to check quality
3. **Check API Credits**: Ensure you have sufficient DeepSeek credits
4. **Stable Internet**: Translation requires continuous internet connection

### During Translation:
1. **Monitor Progress**: Watch for any error messages
2. **Don't Close Browser**: Keep the tab open during translation
3. **Pause if Needed**: Use pause button if you need to stop temporarily
4. **Download Partial**: Save progress periodically for long translations

### After Translation:
1. **Review Quality**: Check some translated text for accuracy
2. **Test in Game**: Install and test a few files before doing full replacement
3. **Report Issues**: Note any problems for future improvements

## Troubleshooting

### Common Issues:

**"Invalid API key" Error**
- Double-check your API key is correct
- Ensure you have API credits remaining
- Try the "Test API Connection" button

**"Rate limit exceeded" Error**
- Reduce batch size in settings
- Wait a few minutes before retrying
- Check your API usage limits

**Files Not Uploading**
- Ensure files are valid JSON format
- Check files are from RPG Maker MV/MZ
- Try uploading smaller batches

**Translation Stops/Fails**
- Check internet connection
- Verify API credits remaining
- Try reducing batch size
- Use "Download Partial" to save progress

**Poor Translation Quality**
- Try different target language settings
- Report specific issues for improvement
- Consider manual review of important text

### Getting Help:
1. Check browser console for error messages (F12 → Console)
2. Try refreshing the page and starting over
3. Test with demo files first
4. Reduce batch size if experiencing issues

## File Installation

After downloading your translated files:

1. **Backup Original**: Copy your original `data` folder somewhere safe
2. **Extract Translation**: Unzip the downloaded translation package
3. **Copy Files**: Copy translated JSON files to your game's `data` folder
4. **Replace When Prompted**: Overwrite original files
5. **Test Game**: Launch your game to verify translation works
6. **Restore if Needed**: Use your backup if there are issues

## Advanced Usage

### Partial Downloads
- Use when you need to stop translation early
- Contains all completed files plus work-in-progress
- Useful for large projects or testing

### Batch Size Optimization
- **Small batches (5-10)**: More stable, slower
- **Large batches (20-50)**: Faster but may hit API limits
- **Recommended**: Start with 10, adjust based on results

### Multiple Languages
- Translate to different languages separately
- Keep separate folders for each language
- Test each language version independently

## Best Practices

1. **Start Small**: Test with a few files before doing entire game
2. **Regular Backups**: Save progress frequently
3. **Quality Check**: Review translations before final installation
4. **Incremental Updates**: Translate in phases for large games
5. **Community Feedback**: Share results and get feedback from players

---

**Created by Kati Sunoki**  
For support and updates, check the project repository.