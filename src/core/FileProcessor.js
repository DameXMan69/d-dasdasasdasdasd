export class FileProcessor {
    constructor() {
        this.supportedFiles = [
            'Actors.json', 'Classes.json', 'Skills.json', 'Items.json', 'Weapons.json', 'Armors.json',
            'Enemies.json', 'Troops.json', 'States.json', 'Animations.json', 'Tilesets.json',
            'CommonEvents.json', 'System.json', 'MapInfos.json'
        ]
    }
    
    async processFile(file) {
        try {
            // Validate file
            if (!this.isValidRPGMFile(file)) {
                throw new Error(`${file.name} is not a valid RPG Maker file`)
            }
            
            // Read file content
            const content = await this.readFileContent(file)
            const data = JSON.parse(content)
            
            // Extract translatable items
            const translatableItems = this.extractTranslatableItems(file.name, data)
            
            return {
                name: file.name,
                originalData: data,
                translatableItems,
                status: 'pending',
                size: file.size,
                lastModified: file.lastModified
            }
            
        } catch (error) {
            console.error(`Error processing file ${file.name}:`, error)
            throw new Error(`Failed to process ${file.name}: ${error.message}`)
        }
    }
    
    isValidRPGMFile(file) {
        // Check if it's a JSON file
        if (!file.name.toLowerCase().endsWith('.json')) {
            return false
        }
        
        // Check if it's a known RPGM file or Map file
        const fileName = file.name
        const isKnownFile = this.supportedFiles.includes(fileName)
        const isMapFile = /^Map\d+\.json$/i.test(fileName)
        
        return isKnownFile || isMapFile
    }
    
    async readFileContent(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = (e) => resolve(e.target.result)
            reader.onerror = () => reject(new Error('Failed to read file'))
            reader.readAsText(file)
        })
    }
    
    extractTranslatableItems(fileName, data) {
        const items = []
        
        switch (fileName) {
            case 'Actors.json':
                this.extractFromActors(data, items)
                break
            case 'Classes.json':
                this.extractFromClasses(data, items)
                break
            case 'Skills.json':
                this.extractFromSkills(data, items)
                break
            case 'Items.json':
                this.extractFromItems(data, items)
                break
            case 'Weapons.json':
                this.extractFromWeapons(data, items)
                break
            case 'Armors.json':
                this.extractFromArmors(data, items)
                break
            case 'Enemies.json':
                this.extractFromEnemies(data, items)
                break
            case 'Troops.json':
                this.extractFromTroops(data, items)
                break
            case 'States.json':
                this.extractFromStates(data, items)
                break
            case 'System.json':
                this.extractFromSystem(data, items)
                break
            case 'CommonEvents.json':
                this.extractFromCommonEvents(data, items)
                break
            default:
                if (/^Map\d+\.json$/i.test(fileName)) {
                    this.extractFromMap(data, items)
                }
                break
        }
        
        return items.filter(item => item.text && item.text.trim().length > 0)
    }
    
    extractFromActors(data, items) {
        if (!Array.isArray(data)) return
        
        data.forEach((actor, index) => {
            if (!actor) return
            
            if (actor.name) {
                items.push({
                    type: 'actor_name',
                    path: `[${index}].name`,
                    text: actor.name,
                    context: 'Actor name'
                })
            }
            
            if (actor.nickname) {
                items.push({
                    type: 'actor_nickname',
                    path: `[${index}].nickname`,
                    text: actor.nickname,
                    context: 'Actor nickname'
                })
            }
            
            if (actor.profile) {
                items.push({
                    type: 'actor_profile',
                    path: `[${index}].profile`,
                    text: actor.profile,
                    context: 'Actor profile'
                })
            }
        })
    }
    
    extractFromClasses(data, items) {
        if (!Array.isArray(data)) return
        
        data.forEach((cls, index) => {
            if (!cls) return
            
            if (cls.name) {
                items.push({
                    type: 'class_name',
                    path: `[${index}].name`,
                    text: cls.name,
                    context: 'Class name'
                })
            }
        })
    }
    
    extractFromSkills(data, items) {
        if (!Array.isArray(data)) return
        
        data.forEach((skill, index) => {
            if (!skill) return
            
            if (skill.name) {
                items.push({
                    type: 'skill_name',
                    path: `[${index}].name`,
                    text: skill.name,
                    context: 'Skill name'
                })
            }
            
            if (skill.description) {
                items.push({
                    type: 'skill_description',
                    path: `[${index}].description`,
                    text: skill.description,
                    context: 'Skill description'
                })
            }
            
            if (skill.message1) {
                items.push({
                    type: 'skill_message',
                    path: `[${index}].message1`,
                    text: skill.message1,
                    context: 'Skill message 1'
                })
            }
            
            if (skill.message2) {
                items.push({
                    type: 'skill_message',
                    path: `[${index}].message2`,
                    text: skill.message2,
                    context: 'Skill message 2'
                })
            }
        })
    }
    
    extractFromItems(data, items) {
        if (!Array.isArray(data)) return
        
        data.forEach((item, index) => {
            if (!item) return
            
            if (item.name) {
                items.push({
                    type: 'item_name',
                    path: `[${index}].name`,
                    text: item.name,
                    context: 'Item name'
                })
            }
            
            if (item.description) {
                items.push({
                    type: 'item_description',
                    path: `[${index}].description`,
                    text: item.description,
                    context: 'Item description'
                })
            }
        })
    }
    
    extractFromWeapons(data, items) {
        if (!Array.isArray(data)) return
        
        data.forEach((weapon, index) => {
            if (!weapon) return
            
            if (weapon.name) {
                items.push({
                    type: 'weapon_name',
                    path: `[${index}].name`,
                    text: weapon.name,
                    context: 'Weapon name'
                })
            }
            
            if (weapon.description) {
                items.push({
                    type: 'weapon_description',
                    path: `[${index}].description`,
                    text: weapon.description,
                    context: 'Weapon description'
                })
            }
        })
    }
    
    extractFromArmors(data, items) {
        if (!Array.isArray(data)) return
        
        data.forEach((armor, index) => {
            if (!armor) return
            
            if (armor.name) {
                items.push({
                    type: 'armor_name',
                    path: `[${index}].name`,
                    text: armor.name,
                    context: 'Armor name'
                })
            }
            
            if (armor.description) {
                items.push({
                    type: 'armor_description',
                    path: `[${index}].description`,
                    text: armor.description,
                    context: 'Armor description'
                })
            }
        })
    }
    
    extractFromEnemies(data, items) {
        if (!Array.isArray(data)) return
        
        data.forEach((enemy, index) => {
            if (!enemy) return
            
            if (enemy.name) {
                items.push({
                    type: 'enemy_name',
                    path: `[${index}].name`,
                    text: enemy.name,
                    context: 'Enemy name'
                })
            }
        })
    }
    
    extractFromTroops(data, items) {
        if (!Array.isArray(data)) return
        
        data.forEach((troop, index) => {
            if (!troop) return
            
            if (troop.name) {
                items.push({
                    type: 'troop_name',
                    path: `[${index}].name`,
                    text: troop.name,
                    context: 'Troop name'
                })
            }
        })
    }
    
    extractFromStates(data, items) {
        if (!Array.isArray(data)) return
        
        data.forEach((state, index) => {
            if (!state) return
            
            if (state.name) {
                items.push({
                    type: 'state_name',
                    path: `[${index}].name`,
                    text: state.name,
                    context: 'State name'
                })
            }
            
            if (state.message1) {
                items.push({
                    type: 'state_message',
                    path: `[${index}].message1`,
                    text: state.message1,
                    context: 'State message 1'
                })
            }
            
            if (state.message2) {
                items.push({
                    type: 'state_message',
                    path: `[${index}].message2`,
                    text: state.message2,
                    context: 'State message 2'
                })
            }
            
            if (state.message3) {
                items.push({
                    type: 'state_message',
                    path: `[${index}].message3`,
                    text: state.message3,
                    context: 'State message 3'
                })
            }
            
            if (state.message4) {
                items.push({
                    type: 'state_message',
                    path: `[${index}].message4`,
                    text: state.message4,
                    context: 'State message 4'
                })
            }
        })
    }
    
    extractFromSystem(data, items) {
        if (!data) return
        
        // Game title
        if (data.gameTitle) {
            items.push({
                type: 'system_title',
                path: 'gameTitle',
                text: data.gameTitle,
                context: 'Game title'
            })
        }
        
        // Terms
        if (data.terms) {
            const terms = data.terms
            
            // Basic terms
            if (terms.basic) {
                Object.keys(terms.basic).forEach(key => {
                    if (terms.basic[key]) {
                        items.push({
                            type: 'system_term',
                            path: `terms.basic.${key}`,
                            text: terms.basic[key],
                            context: `System term: ${key}`
                        })
                    }
                })
            }
            
            // Commands
            if (terms.commands) {
                terms.commands.forEach((command, index) => {
                    if (command) {
                        items.push({
                            type: 'system_command',
                            path: `terms.commands[${index}]`,
                            text: command,
                            context: `System command ${index}`
                        })
                    }
                })
            }
            
            // Params
            if (terms.params) {
                terms.params.forEach((param, index) => {
                    if (param) {
                        items.push({
                            type: 'system_param',
                            path: `terms.params[${index}]`,
                            text: param,
                            context: `System parameter ${index}`
                        })
                    }
                })
            }
            
            // Messages
            if (terms.messages) {
                Object.keys(terms.messages).forEach(key => {
                    if (terms.messages[key]) {
                        items.push({
                            type: 'system_message',
                            path: `terms.messages.${key}`,
                            text: terms.messages[key],
                            context: `System message: ${key}`
                        })
                    }
                })
            }
        }
    }
    
    extractFromCommonEvents(data, items) {
        if (!Array.isArray(data)) return
        
        data.forEach((event, index) => {
            if (!event) return
            
            if (event.name) {
                items.push({
                    type: 'common_event_name',
                    path: `[${index}].name`,
                    text: event.name,
                    context: 'Common event name'
                })
            }
            
            // Extract from event commands
            if (event.list) {
                this.extractFromEventCommands(event.list, items, `[${index}].list`)
            }
        })
    }
    
    extractFromMap(data, items) {
        if (!data) return
        
        // Map display name
        if (data.displayName) {
            items.push({
                type: 'map_name',
                path: 'displayName',
                text: data.displayName,
                context: 'Map display name'
            })
        }
        
        // Extract from events
        if (data.events) {
            data.events.forEach((event, index) => {
                if (!event) return
                
                if (event.name) {
                    items.push({
                        type: 'event_name',
                        path: `events[${index}].name`,
                        text: event.name,
                        context: 'Event name'
                    })
                }
                
                // Extract from event pages
                if (event.pages) {
                    event.pages.forEach((page, pageIndex) => {
                        if (page && page.list) {
                            this.extractFromEventCommands(page.list, items, `events[${index}].pages[${pageIndex}].list`)
                        }
                    })
                }
            })
        }
    }
    
    extractFromEventCommands(commands, items, basePath) {
        if (!Array.isArray(commands)) return
        
        commands.forEach((command, index) => {
            if (!command || !command.parameters) return
            
            const code = command.code
            const params = command.parameters
            
            switch (code) {
                case 101: // Show Text
                    if (params[0]) {
                        items.push({
                            type: 'dialogue',
                            path: `${basePath}[${index}].parameters[0]`,
                            text: params[0],
                            context: 'Dialogue text'
                        })
                    }
                    break
                    
                case 102: // Show Choices
                    if (Array.isArray(params[0])) {
                        params[0].forEach((choice, choiceIndex) => {
                            if (choice) {
                                items.push({
                                    type: 'choice',
                                    path: `${basePath}[${index}].parameters[0][${choiceIndex}]`,
                                    text: choice,
                                    context: 'Choice text'
                                })
                            }
                        })
                    }
                    break
                    
                case 103: // Input Number
                    if (params[1]) {
                        items.push({
                            type: 'input_prompt',
                            path: `${basePath}[${index}].parameters[1]`,
                            text: params[1],
                            context: 'Input prompt'
                        })
                    }
                    break
                    
                case 104: // Select Item
                    if (params[1]) {
                        items.push({
                            type: 'select_prompt',
                            path: `${basePath}[${index}].parameters[1]`,
                            text: params[1],
                            context: 'Select item prompt'
                        })
                    }
                    break
                    
                case 105: // Show Scrolling Text
                    if (params[0]) {
                        items.push({
                            type: 'scrolling_text',
                            path: `${basePath}[${index}].parameters[0]`,
                            text: params[0],
                            context: 'Scrolling text'
                        })
                    }
                    break
            }
        })
    }
}