// 中文取名神器 - 核心JavaScript文件

class ChineseNamingTool {
    constructor() {
        this.currentResults = [];
        this.selectedName = null;
        this.favoriteNames = JSON.parse(localStorage.getItem('favoriteNames') || '[]');

        this.initializeElements();
        this.setupEventListeners();
        this.loadCharacterDatabase();
    }

    // 初始化DOM元素
    initializeElements() {
        this.form = document.getElementById('namingForm');
        this.resultsSection = document.getElementById('results');
        this.namesList = document.getElementById('namesList');
        this.loadingModal = document.getElementById('loadingModal');
        this.nameModal = document.getElementById('nameModal');
    }

    // 设置事件监听器
    setupEventListeners() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.generateNames();
        });

        // 导航菜单平滑滚动
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                this.scrollToSection(targetId.substring(1));
            });
        });

        // 模态框关闭事件
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-overlay')) {
                this.closeAllModals();
            }
        });
    }

    // 汉字数据库
    loadCharacterDatabase() {
        // 常用汉字数据库（简化版，实际应用中可以扩展更多）
        this.characterDatabase = {
            // 男孩常用字
            male: {
                wood: [
                    { char: '林', meaning: '森林，茂盛', tone: 2, stroke: 8, popularity: 85 },
                    { char: '森', meaning: '森林，众多', tone: 1, stroke: 12, popularity: 80 },
                    { char: '杰', meaning: '杰出，英雄', tone: 2, stroke: 8, popularity: 90 },
                    { char: '松', meaning: '松树，坚强', tone: 1, stroke: 8, popularity: 75 },
                    { char: '柏', meaning: '柏树，坚贞', tone: 3, stroke: 9, popularity: 70 },
                    { char: '桐', meaning: '梧桐，高贵', tone: 2, stroke: 10, popularity: 75 },
                    { char: '梓', meaning: '梓树，故乡', tone: 3, stroke: 11, popularity: 88 },
                    { char: '楠', meaning: '楠木，珍贵', tone: 2, stroke: 13, popularity: 72 },
                    { char: '彬', meaning: '文质彬彬', tone: 1, stroke: 11, popularity: 85 },
                    { char: '权', meaning: '权力，权威', tone: 2, stroke: 6, popularity: 78 }
                ],
                fire: [
                    { char: '炎', meaning: '火焰，热情', tone: 2, stroke: 8, popularity: 75 },
                    { char: '焱', meaning: '火花，光明', tone: 4, stroke: 12, popularity: 70 },
                    { char: '烨', meaning: '火光，明亮', tone: 4, stroke: 10, popularity: 82 },
                    { char: '炜', meaning: '光明，辉煌', tone: 3, stroke: 8, popularity: 78 },
                    { char: '灿', meaning: '灿烂，光辉', tone: 4, stroke: 7, popularity: 88 },
                    { char: '辉', meaning: '光辉，辉煌', tone: 1, stroke: 12, popularity: 90 },
                    { char: '煌', meaning: '辉煌，光明', tone: 2, stroke: 13, popularity: 75 },
                    { char: '炳', meaning: '光明，显著', tone: 3, stroke: 9, popularity: 72 },
                    { char: '昱', meaning: '日光，明亮', tone: 4, stroke: 9, popularity: 85 },
                    { char: '晨', meaning: '早晨，希望', tone: 2, stroke: 11, popularity: 92 }
                ],
                earth: [
                    { char: '坤', meaning: '大地，厚德', tone: 1, stroke: 8, popularity: 75 },
                    { char: '垚', meaning: '山高，高大', tone: 2, stroke: 9, popularity: 65 },
                    { char: '培', meaning: '培养，栽培', tone: 2, stroke: 11, popularity: 80 },
                    { char: '城', meaning: '城市，坚固', tone: 2, stroke: 9, popularity: 85 },
                    { char: '均', meaning: '平均，公正', tone: 1, stroke: 7, popularity: 78 },
                    { char: '圣', meaning: '圣人，高尚', tone: 4, stroke: 5, popularity: 88 },
                    { char: '基', meaning: '基础，根本', tone: 1, stroke: 11, popularity: 82 },
                    { char: '堂', meaning: '大堂，正直', tone: 2, stroke: 11, popularity: 75 },
                    { char: '墨', meaning: '墨水，学问', tone: 4, stroke: 15, popularity: 80 },
                    { char: '壮', meaning: '强壮，雄壮', tone: 4, stroke: 6, popularity: 85 }
                ],
                metal: [
                    { char: '金', meaning: '黄金，珍贵', tone: 1, stroke: 8, popularity: 85 },
                    { char: '银', meaning: '银色，纯洁', tone: 2, stroke: 11, popularity: 78 },
                    { char: '铭', meaning: '铭记，深刻', tone: 2, stroke: 11, popularity: 88 },
                    { char: '锋', meaning: '锋利，敏锐', tone: 1, stroke: 12, popularity: 85 },
                    { char: '钢', meaning: '钢铁，坚强', tone: 1, stroke: 9, popularity: 80 },
                    { char: '锐', meaning: '锐利，敏锐', tone: 4, stroke: 12, popularity: 83 },
                    { char: '钊', meaning: '勉励，鼓励', tone: 1, stroke: 7, popularity: 75 },
                    { char: '铸', meaning: '铸造，塑造', tone: 4, stroke: 12, popularity: 72 },
                    { char: '镇', meaning: '镇守，安定', tone: 4, stroke: 15, popularity: 78 },
                    { char: '钧', meaning: '钧瓷，珍贵', tone: 1, stroke: 9, popularity: 80 }
                ],
                water: [
                    { char: '海', meaning: '大海，宽广', tone: 3, stroke: 10, popularity: 90 },
                    { char: '江', meaning: '江河，流长', tone: 1, stroke: 6, popularity: 88 },
                    { char: '河', meaning: '河流，源远', tone: 2, stroke: 8, popularity: 85 },
                    { char: '波', meaning: '波浪，活力', tone: 1, stroke: 8, popularity: 80 },
                    { char: '流', meaning: '流水，顺畅', tone: 2, stroke: 10, popularity: 75 },
                    { char: '泽', meaning: '恩泽，润泽', tone: 2, stroke: 8, popularity: 88 },
                    { char: '润', meaning: '润泽，温和', tone: 4, stroke: 10, popularity: 85 },
                    { char: '清', meaning: '清澈，纯洁', tone: 1, stroke: 11, popularity: 92 },
                    { char: '深', meaning: '深沉，深刻', tone: 1, stroke: 11, popularity: 80 },
                    { char: '洋', meaning: '海洋，广阔', tone: 2, stroke: 9, popularity: 83 }
                ]
            },
            // 女孩常用字
            female: {
                wood: [
                    { char: '莉', meaning: '茉莉，清香', tone: 4, stroke: 10, popularity: 90 },
                    { char: '芳', meaning: '芳香，美好', tone: 1, stroke: 7, popularity: 85 },
                    { char: '花', meaning: '花朵，美丽', tone: 1, stroke: 7, popularity: 88 },
                    { char: '草', meaning: '青草，生机', tone: 3, stroke: 9, popularity: 70 },
                    { char: '菊', meaning: '菊花，高洁', tone: 2, stroke: 11, popularity: 78 },
                    { char: '梅', meaning: '梅花，坚强', tone: 2, stroke: 11, popularity: 85 },
                    { char: '兰', meaning: '兰花，优雅', tone: 2, stroke: 5, popularity: 88 },
                    { char: '竹', meaning: '竹子，节气', tone: 2, stroke: 6, popularity: 80 },
                    { char: '荷', meaning: '荷花，纯洁', tone: 2, stroke: 10, popularity: 82 },
                    { char: '蕾', meaning: '花蕾，希望', tone: 3, stroke: 16, popularity: 85 }
                ],
                fire: [
                    { char: '晴', meaning: '晴天，开朗', tone: 2, stroke: 12, popularity: 92 },
                    { char: '阳', meaning: '阳光，温暖', tone: 2, stroke: 6, popularity: 88 },
                    { char: '曦', meaning: '晨光，希望', tone: 1, stroke: 20, popularity: 85 },
                    { char: '炫', meaning: '炫耀，光彩', tone: 4, stroke: 9, popularity: 78 },
                    { char: '焕', meaning: '焕发，光彩', tone: 4, stroke: 11, popularity: 80 },
                    { char: '灵', meaning: '灵巧，聪慧', tone: 2, stroke: 7, popularity: 90 },
                    { char: '亮', meaning: '明亮，光明', tone: 4, stroke: 9, popularity: 85 },
                    { char: '丹', meaning: '丹红，真诚', tone: 1, stroke: 4, popularity: 83 },
                    { char: '彤', meaning: '红色，热情', tone: 2, stroke: 7, popularity: 82 },
                    { char: '婷', meaning: '婷婷，美好', tone: 2, stroke: 12, popularity: 95 }
                ],
                earth: [
                    { char: '玉', meaning: '美玉，纯洁', tone: 4, stroke: 5, popularity: 92 },
                    { char: '瑛', meaning: '美玉，光彩', tone: 1, stroke: 12, popularity: 85 },
                    { char: '瑶', meaning: '美玉，珍贵', tone: 2, stroke: 14, popularity: 88 },
                    { char: '琳', meaning: '美玉，美好', tone: 2, stroke: 12, popularity: 90 },
                    { char: '珍', meaning: '珍珠，珍贵', tone: 1, stroke: 9, popularity: 85 },
                    { char: '珠', meaning: '珍珠，圆润', tone: 1, stroke: 10, popularity: 80 },
                    { char: '璐', meaning: '美玉，纯洁', tone: 4, stroke: 17, popularity: 82 },
                    { char: '瑞', meaning: '瑞雪，吉祥', tone: 4, stroke: 13, popularity: 88 },
                    { char: '琪', meaning: '美玉，珍奇', tone: 2, stroke: 12, popularity: 87 },
                    { char: '磊', meaning: '磊落，光明', tone: 3, stroke: 15, popularity: 75 }
                ],
                metal: [
                    { char: '钰', meaning: '珍宝，宝物', tone: 4, stroke: 10, popularity: 88 },
                    { char: '鑫', meaning: '金多，兴盛', tone: 1, stroke: 24, popularity: 80 },
                    { char: '钗', meaning: '金钗，美饰', tone: 1, stroke: 8, popularity: 75 },
                    { char: '铃', meaning: '铃铛，清脆', tone: 2, stroke: 10, popularity: 82 },
                    { char: '银', meaning: '银色，纯洁', tone: 2, stroke: 11, popularity: 78 },
                    { char: '锦', meaning: '锦绣，美好', tone: 3, stroke: 13, popularity: 90 },
                    { char: '铮', meaning: '铮铮，刚强', tone: 1, stroke: 11, popularity: 75 },
                    { char: '钟', meaning: '钟声，时光', tone: 1, stroke: 9, popularity: 80 },
                    { char: '镜', meaning: '镜子，明亮', tone: 4, stroke: 16, popularity: 77 },
                    { char: '铭', meaning: '铭记，深刻', tone: 2, stroke: 11, popularity: 85 }
                ],
                water: [
                    { char: '雨', meaning: '雨水，滋润', tone: 3, stroke: 8, popularity: 88 },
                    { char: '雪', meaning: '雪花，纯洁', tone: 3, stroke: 11, popularity: 90 },
                    { char: '霞', meaning: '朝霞，美丽', tone: 2, stroke: 17, popularity: 87 },
                    { char: '露', meaning: '露珠，清新', tone: 4, stroke: 19, popularity: 82 },
                    { char: '冰', meaning: '冰雪，纯洁', tone: 1, stroke: 6, popularity: 78 },
                    { char: '泉', meaning: '泉水，清澈', tone: 2, stroke: 9, popularity: 85 },
                    { char: '溪', meaning: '小溪，清澈', tone: 1, stroke: 13, popularity: 83 },
                    { char: '池', meaning: '池塘，宁静', tone: 2, stroke: 6, popularity: 75 },
                    { char: '澜', meaning: '波澜，壮阔', tone: 2, stroke: 15, popularity: 80 },
                    { char: '沁', meaning: '沁人，清香', tone: 4, stroke: 7, popularity: 85 }
                ]
            },
            // 通用字（男女皆可）
            unisex: [
                { char: '文', meaning: '文化，文雅', tone: 2, stroke: 4, element: 'water', popularity: 95 },
                { char: '武', meaning: '武艺，勇敢', tone: 3, stroke: 8, element: 'water', popularity: 85 },
                { char: '智', meaning: '智慧，聪明', tone: 4, stroke: 12, element: 'fire', popularity: 92 },
                { char: '德', meaning: '品德，道德', tone: 2, stroke: 15, element: 'fire', popularity: 88 },
                { char: '仁', meaning: '仁爱，仁慈', tone: 2, stroke: 4, element: 'metal', popularity: 85 },
                { char: '义', meaning: '正义，义气', tone: 4, stroke: 3, element: 'wood', popularity: 82 },
                { char: '礼', meaning: '礼貌，礼仪', tone: 3, stroke: 5, element: 'fire', popularity: 80 },
                { char: '信', meaning: '信任，诚信', tone: 4, stroke: 9, element: 'metal', popularity: 88 },
                { char: '和', meaning: '和谐，和睦', tone: 2, stroke: 8, element: 'water', popularity: 90 },
                { char: '平', meaning: '平安，平静', tone: 2, stroke: 5, element: 'water', popularity: 85 },
                { char: '安', meaning: '安全，安宁', tone: 1, stroke: 6, element: 'earth', popularity: 92 },
                { char: '康', meaning: '健康，安康', tone: 1, stroke: 11, element: 'wood', popularity: 90 },
                { char: '乐', meaning: '快乐，欢乐', tone: 4, stroke: 5, element: 'fire', popularity: 95 },
                { char: '欣', meaning: '欣喜，高兴', tone: 1, stroke: 8, element: 'wood', popularity: 88 },
                { char: '悦', meaning: '愉悦，高兴', tone: 4, stroke: 10, element: 'metal', popularity: 87 },
                { char: '宁', meaning: '宁静，安宁', tone: 2, stroke: 5, element: 'fire', popularity: 85 },
                { char: '静', meaning: '安静，宁静', tone: 4, stroke: 14, element: 'metal', popularity: 88 },
                { char: '雅', meaning: '优雅，雅致', tone: 3, stroke: 12, element: 'wood', popularity: 90 },
                { char: '美', meaning: '美丽，美好', tone: 3, stroke: 9, element: 'water', popularity: 92 },
                { char: '善', meaning: '善良，善意', tone: 4, stroke: 12, element: 'metal', popularity: 88 }
            ]
        };

        // 取名风格字典
        this.styleCharacters = {
            classical: ['诗', '词', '雅', '韵', '墨', '书', '琴', '棋', '画', '茶', '禅', '道', '真', '善', '美'],
            modern: ['晨', '阳', '悦', '欣', '乐', '康', '宁', '安', '平', '和', '泽', '润', '清', '亮', '明'],
            elegant: ['雅', '静', '淑', '慧', '贤', '德', '仁', '义', '礼', '智', '信', '温', '恭', '俭', '让'],
            lucky: ['福', '禄', '寿', '喜', '财', '瑞', '祥', '吉', '庆', '兴', '昌', '隆', '盛', '荣', '华'],
            wisdom: ['智', '慧', '聪', '明', '博', '学', '文', '理', '思', '考', '知', '识', '才', '华', '能'],
            nature: ['山', '水', '云', '雨', '风', '雪', '花', '草', '树', '林', '石', '泉', '溪', '海', '江']
        };
    }

    // 生成名字主函数
    async generateNames() {
        const formData = new FormData(this.form);
        const userData = this.extractFormData(formData);

        // 显示加载动画
        this.showLoadingModal();

        // 模拟异步处理
        setTimeout(() => {
            try {
                const generatedNames = this.createNames(userData);
                this.currentResults = generatedNames;
                this.displayResults(generatedNames);
                this.hideLoadingModal();
                this.scrollToSection('results');
            } catch (error) {
                console.error('生成名字时出错:', error);
                this.hideLoadingModal();
                alert('生成名字时出现错误，请重试');
            }
        }, 2000);
    }

    // 提取表单数据
    extractFormData(formData) {
        const styles = [];
        const styleInputs = document.querySelectorAll('input[name="style"]:checked');
        styleInputs.forEach(input => styles.push(input.value));

        return {
            surname: formData.get('surname'),
            gender: formData.get('gender'),
            birthDate: formData.get('birthDate'),
            birthTime: formData.get('birthTime'),
            nameLength: formData.get('nameLength') || '2',
            styles: styles,
            avoidChars: formData.get('avoidChars') || '',
            preferChars: formData.get('preferChars') || ''
        };
    }

    // 核心取名算法
    createNames(userData) {
        const { surname, gender, birthDate, birthTime, nameLength, styles, avoidChars, preferChars } = userData;
        const names = [];
        const targetCount = 10;

        // 计算生辰八字对应的五行需求
        const elementNeeds = this.calculateElementNeeds(birthDate, birthTime);

        // 获取适合的汉字池
        let characterPool = this.buildCharacterPool(gender, styles, avoidChars, preferChars, elementNeeds);

        // 生成指定数量的名字
        for (let i = 0; i < targetCount; i++) {
            let name;
            if (nameLength === '1' || (nameLength === 'both' && Math.random() < 0.3)) {
                name = this.generateSingleCharName(surname, characterPool, elementNeeds);
            } else {
                name = this.generateDoubleCharName(surname, characterPool, elementNeeds);
            }

            if (name && !names.find(n => n.fullName === name.fullName)) {
                names.push(name);
            }
        }

        // 按评分排序
        return names.sort((a, b) => b.score - a.score);
    }

    // 计算生辰八字五行需求
    calculateElementNeeds(birthDate, birthTime) {
        // 简化版五行计算，实际应用中需要更复杂的算法
        const elements = ['wood', 'fire', 'earth', 'metal', 'water'];
        const needs = {};

        if (birthDate) {
            const date = new Date(birthDate);
            const month = date.getMonth() + 1;
            const day = date.getDate();

            // 根据出生月份判断主要五行（简化）
            if (month >= 3 && month <= 5) {
                needs.primary = 'wood';
                needs.secondary = 'water';
            } else if (month >= 6 && month <= 8) {
                needs.primary = 'fire';
                needs.secondary = 'wood';
            } else if (month >= 9 && month <= 11) {
                needs.primary = 'metal';
                needs.secondary = 'earth';
            } else {
                needs.primary = 'water';
                needs.secondary = 'metal';
            }
        } else {
            // 如果没有出生日期，随机分配
            needs.primary = elements[Math.floor(Math.random() * elements.length)];
            needs.secondary = elements[Math.floor(Math.random() * elements.length)];
        }

        return needs;
    }

    // 构建汉字池
    buildCharacterPool(gender, styles, avoidChars, preferChars, elementNeeds) {
        let pool = [];

        // 根据性别和五行需求选择汉字
        if (gender === 'male') {
            Object.values(this.characterDatabase.male).forEach(elementChars => {
                pool = pool.concat(elementChars);
            });
        } else {
            Object.values(this.characterDatabase.female).forEach(elementChars => {
                pool = pool.concat(elementChars);
            });
        }

        // 添加通用字
        pool = pool.concat(this.characterDatabase.unisex);

        // 根据风格过滤
        if (styles.length > 0) {
            const styleChars = [];
            styles.forEach(style => {
                if (this.styleCharacters[style]) {
                    styleChars.push(...this.styleCharacters[style]);
                }
            });

            if (styleChars.length > 0) {
                pool = pool.filter(char =>
                    styleChars.includes(char.char) || Math.random() < 0.7
                );
            }
        }

        // 过滤避免使用的字
        if (avoidChars) {
            const avoidList = avoidChars.split('');
            pool = pool.filter(char => !avoidList.includes(char.char));
        }

        // 优先使用偏好字
        if (preferChars) {
            const preferList = preferChars.split('');
            pool.forEach(char => {
                if (preferList.includes(char.char)) {
                    char.popularity += 20; // 提高偏好字的权重
                }
            });
        }

        return pool;
    }

    // 生成单字名
    generateSingleCharName(surname, characterPool, elementNeeds) {
        const char = this.selectCharacter(characterPool, elementNeeds.primary);
        if (!char) return null;

        const fullName = surname + char.char;
        const analysis = this.analyzeNameComprehensive(surname, [char], elementNeeds);

        return {
            fullName,
            characters: [char],
            meaning: char.meaning,
            score: analysis.totalScore,
            analysis
        };
    }

    // 生成双字名
    generateDoubleCharName(surname, characterPool, elementNeeds) {
        const char1 = this.selectCharacter(characterPool, elementNeeds.primary);
        const char2 = this.selectCharacter(characterPool, elementNeeds.secondary, char1);

        if (!char1 || !char2) return null;

        const fullName = surname + char1.char + char2.char;
        const analysis = this.analyzeNameComprehensive(surname, [char1, char2], elementNeeds);

        return {
            fullName,
            characters: [char1, char2],
            meaning: `${char1.meaning}，${char2.meaning}`,
            score: analysis.totalScore,
            analysis
        };
    }

    // 选择汉字
    selectCharacter(pool, preferredElement, excludeChar = null) {
        let candidates = pool.filter(char =>
            !excludeChar || char.char !== excludeChar.char
        );

        // 根据五行偏好调整权重
        candidates.forEach(char => {
            if (char.element === preferredElement) {
                char.weightedPopularity = char.popularity * 1.5;
            } else {
                char.weightedPopularity = char.popularity;
            }
        });

        // 权重随机选择
        const totalWeight = candidates.reduce((sum, char) => sum + char.weightedPopularity, 0);
        let random = Math.random() * totalWeight;

        for (let char of candidates) {
            random -= char.weightedPopularity;
            if (random <= 0) {
                return char;
            }
        }

        return candidates[0];
    }

    // 综合名字分析
    analyzeNameComprehensive(surname, characters, elementNeeds) {
        const analysis = {
            elementBalance: this.analyzeElementBalance(characters, elementNeeds),
            soundHarmony: this.analyzeSoundHarmony(surname, characters),
            meaningDepth: this.analyzeMeaning(characters),
            strokeHarmony: this.analyzeStrokeHarmony(surname, characters),
            popularity: this.analyzePopularity(characters),
            totalScore: 0
        };

        // 计算总分（100分制）
        analysis.totalScore = Math.round(
            analysis.elementBalance * 0.25 +
            analysis.soundHarmony * 0.25 +
            analysis.meaningDepth * 0.2 +
            analysis.strokeHarmony * 0.15 +
            analysis.popularity * 0.15
        );

        return analysis;
    }

    // 五行平衡分析
    analyzeElementBalance(characters, elementNeeds) {
        const elements = characters.map(char => char.element || 'earth');
        let score = 70; // 基础分

        // 如果包含需要的五行元素，加分
        if (elements.includes(elementNeeds.primary)) score += 20;
        if (elements.includes(elementNeeds.secondary)) score += 10;

        return Math.min(score, 100);
    }

    // 音韵和谐分析
    analyzeSoundHarmony(surname, characters) {
        let score = 70; // 基础分

        // 简化的声调分析
        const tones = characters.map(char => char.tone);

        // 避免声调完全相同
        if (tones.length > 1 && new Set(tones).size > 1) {
            score += 15;
        }

        // 避免相邻声调差距过大
        if (tones.length > 1) {
            const toneDiff = Math.abs(tones[1] - tones[0]);
            if (toneDiff === 1 || toneDiff === 2) {
                score += 10;
            }
        }

        return Math.min(score, 100);
    }

    // 寓意深度分析
    analyzeMeaning(characters) {
        let score = 60; // 基础分

        // 根据字义的积极程度评分
        const positiveKeywords = ['美', '好', '善', '智', '慧', '德', '仁', '义', '礼', '信', '和', '平', '安', '康', '乐', '欣', '悦', '宁', '静', '雅'];

        characters.forEach(char => {
            if (positiveKeywords.some(keyword => char.meaning.includes(keyword))) {
                score += 15;
            }
        });

        return Math.min(score, 100);
    }

    // 笔画和谐分析
    analyzeStrokeHarmony(surname, characters) {
        let score = 70; // 基础分

        const strokes = characters.map(char => char.stroke);

        // 笔画数适中加分
        strokes.forEach(stroke => {
            if (stroke >= 6 && stroke <= 15) {
                score += 10;
            }
        });

        return Math.min(score, 100);
    }

    // 流行度分析
    analyzePopularity(characters) {
        const avgPopularity = characters.reduce((sum, char) => sum + char.popularity, 0) / characters.length;

        // 适中的流行度最好（不太普通，也不太生僻）
        if (avgPopularity >= 75 && avgPopularity <= 90) {
            return 95;
        } else if (avgPopularity >= 60 && avgPopularity <= 95) {
            return 85;
        } else {
            return 70;
        }
    }

    // 显示结果
    displayResults(names) {
        this.resultsSection.classList.remove('hidden');

        const namesHTML = names.map((name, index) => {
            const stars = '★'.repeat(Math.floor(name.score / 20)) + '☆'.repeat(5 - Math.floor(name.score / 20));

            return `
                <div class="name-card" onclick="namingTool.showNameDetails('${name.fullName}', ${index})">
                    <div class="name-header">
                        <div class="name-title">${name.fullName}</div>
                        <div class="name-score">
                            <span>${name.score}分</span>
                            <div class="stars">${stars}</div>
                        </div>
                    </div>
                    <div class="name-meaning">${name.meaning}</div>
                    <div class="name-details">
                        <div class="detail-item">
                            <span class="detail-label">五行平衡</span>
                            <span class="detail-value">${name.analysis.elementBalance}分</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">音韵和谐</span>
                            <span class="detail-value">${name.analysis.soundHarmony}分</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">寓意深度</span>
                            <span class="detail-value">${name.analysis.meaningDepth}分</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">重名率</span>
                            <span class="detail-value">${this.getPopularityLevel(name.analysis.popularity)}</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        this.namesList.innerHTML = namesHTML;
    }

    // 获取流行度等级
    getPopularityLevel(score) {
        if (score >= 90) return '适中';
        if (score >= 80) return '较低';
        if (score >= 70) return '一般';
        return '较高';
    }

    // 显示名字详情
    showNameDetails(fullName, index) {
        const name = this.currentResults[index];
        this.selectedName = name;

        const modalTitle = document.getElementById('modalNameTitle');
        const modalContent = document.getElementById('modalNameContent');

        modalTitle.textContent = `${fullName} - 详细分析`;

        const detailHTML = `
            <div class="name-detail-content">
                <div class="detail-section">
                    <h4><i class="fas fa-star"></i> 综合评分</h4>
                    <div class="score-display">
                        <div class="score-circle">
                            <span class="score-number">${name.score}</span>
                            <span class="score-label">分</span>
                        </div>
                        <div class="score-stars">
                            ${'★'.repeat(Math.floor(name.score / 20))}${'☆'.repeat(5 - Math.floor(name.score / 20))}
                        </div>
                    </div>
                </div>

                <div class="detail-section">
                    <h4><i class="fas fa-heart"></i> 名字寓意</h4>
                    <p class="meaning-text">${name.meaning}</p>
                </div>

                <div class="detail-section">
                    <h4><i class="fas fa-yin-yang"></i> 五行分析</h4>
                    <div class="element-analysis">
                        ${name.characters.map(char => `
                            <div class="element-item">
                                <span class="char">${char.char}</span>
                                <span class="element">${this.getElementName(char.element || 'earth')}</span>
                                <span class="stroke">${char.stroke}画</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="detail-section">
                    <h4><i class="fas fa-chart-bar"></i> 各项评分</h4>
                    <div class="score-breakdown">
                        <div class="score-item">
                            <span class="label">五行平衡</span>
                            <div class="progress-bar">
                                <div class="progress" style="width: ${name.analysis.elementBalance}%"></div>
                            </div>
                            <span class="value">${name.analysis.elementBalance}分</span>
                        </div>
                        <div class="score-item">
                            <span class="label">音韵和谐</span>
                            <div class="progress-bar">
                                <div class="progress" style="width: ${name.analysis.soundHarmony}%"></div>
                            </div>
                            <span class="value">${name.analysis.soundHarmony}分</span>
                        </div>
                        <div class="score-item">
                            <span class="label">寓意深度</span>
                            <div class="progress-bar">
                                <div class="progress" style="width: ${name.analysis.meaningDepth}%"></div>
                            </div>
                            <span class="value">${name.analysis.meaningDepth}分</span>
                        </div>
                        <div class="score-item">
                            <span class="label">笔画和谐</span>
                            <div class="progress-bar">
                                <div class="progress" style="width: ${name.analysis.strokeHarmony}%"></div>
                            </div>
                            <span class="value">${name.analysis.strokeHarmony}分</span>
                        </div>
                    </div>
                </div>

                <div class="detail-section">
                    <h4><i class="fas fa-info-circle"></i> 命名建议</h4>
                    <div class="suggestions">
                        ${this.generateSuggestions(name)}
                    </div>
                </div>
            </div>
        `;

        modalContent.innerHTML = detailHTML;
        this.nameModal.classList.remove('hidden');
    }

    // 获取五行名称
    getElementName(element) {
        const elementNames = {
            wood: '木',
            fire: '火',
            earth: '土',
            metal: '金',
            water: '水'
        };
        return elementNames[element] || '土';
    }

    // 生成命名建议
    generateSuggestions(name) {
        const suggestions = [];

        if (name.analysis.elementBalance >= 90) {
            suggestions.push('<div class="suggestion positive">✓ 五行搭配均衡，有助于运势发展</div>');
        } else {
            suggestions.push('<div class="suggestion neutral">• 建议结合八字进行五行调整</div>');
        }

        if (name.analysis.soundHarmony >= 85) {
            suggestions.push('<div class="suggestion positive">✓ 读音优美，朗朗上口</div>');
        } else {
            suggestions.push('<div class="suggestion neutral">• 可考虑调整字的搭配以提升音韵</div>');
        }

        if (name.analysis.meaningDepth >= 85) {
            suggestions.push('<div class="suggestion positive">✓ 寓意深刻，内涵丰富</div>');
        }

        if (name.score >= 85) {
            suggestions.push('<div class="suggestion positive">✓ 这是一个非常优秀的名字选择</div>');
        } else if (name.score >= 75) {
            suggestions.push('<div class="suggestion positive">✓ 这是一个不错的名字选择</div>');
        } else {
            suggestions.push('<div class="suggestion neutral">• 建议考虑其他选项或进行调整</div>');
        }

        return suggestions.join('');
    }

    // 生成更多名字
    generateMore() {
        // 重新生成名字的逻辑
        const lastFormData = new FormData(this.form);
        const userData = this.extractFormData(lastFormData);

        this.showLoadingModal();

        setTimeout(() => {
            const newNames = this.createNames(userData);
            this.currentResults = [...this.currentResults, ...newNames];
            this.displayResults(this.currentResults);
            this.hideLoadingModal();
        }, 1500);
    }

    // 收藏名字
    collectName() {
        if (this.selectedName) {
            const existingIndex = this.favoriteNames.findIndex(name =>
                name.fullName === this.selectedName.fullName
            );

            if (existingIndex === -1) {
                this.favoriteNames.push(this.selectedName);
                localStorage.setItem('favoriteNames', JSON.stringify(this.favoriteNames));
                alert('名字已收藏！');
            } else {
                alert('名字已在收藏列表中');
            }
        }
    }

    // 工具函数
    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });

            // 更新导航状态
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    }

    showLoadingModal() {
        this.loadingModal.classList.remove('hidden');
    }

    hideLoadingModal() {
        this.loadingModal.classList.add('hidden');
    }

    closeNameModal() {
        this.nameModal.classList.add('hidden');
        this.selectedName = null;
    }

    closeAllModals() {
        this.loadingModal.classList.add('hidden');
        this.nameModal.classList.add('hidden');
    }
}

// 全局函数（供HTML调用）
let namingTool;

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    namingTool = new ChineseNamingTool();
});

// 全局函数
function scrollToSection(sectionId) {
    if (namingTool) {
        namingTool.scrollToSection(sectionId);
    }
}

function generateMore() {
    if (namingTool) {
        namingTool.generateMore();
    }
}

function closeNameModal() {
    if (namingTool) {
        namingTool.closeNameModal();
    }
}

function collectName() {
    if (namingTool) {
        namingTool.collectName();
    }
}