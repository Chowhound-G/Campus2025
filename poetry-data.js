// 诗词数据库
const POETRY_DATABASE = {
    // 诗词数据，按照首字分类以便快速查找接龙
    poems: [
        // 李白诗词
        { text: "床前明月光", author: "李白《静夜思》", difficulty: "easy" },
        { text: "疑是地上霜", author: "李白《静夜思》", difficulty: "easy" },
        { text: "举头望明月", author: "李白《静夜思》", difficulty: "easy" },
        { text: "低头思故乡", author: "李白《静夜思》", difficulty: "easy" },
        { text: "白日依山尽", author: "王之涣《登鹳雀楼》", difficulty: "easy" },
        { text: "黄河入海流", author: "王之涣《登鹳雀楼》", difficulty: "easy" },
        { text: "欲穷千里目", author: "王之涣《登鹳雀楼》", difficulty: "easy" },
        { text: "更上一层楼", author: "王之涣《登鹳雀楼》", difficulty: "easy" },
        
        // 杜甫诗词
        { text: "国破山河在", author: "杜甫《春望》", difficulty: "medium" },
        { text: "城春草木深", author: "杜甫《春望》", difficulty: "medium" },
        { text: "感时花溅泪", author: "杜甫《春望》", difficulty: "medium" },
        { text: "恨别鸟惊心", author: "杜甫《春望》", difficulty: "medium" },
        { text: "烽火连三月", author: "杜甫《春望》", difficulty: "medium" },
        { text: "家书抵万金", author: "杜甫《春望》", difficulty: "medium" },
        
        // 王维诗词
        { text: "独在异乡为异客", author: "王维《九月九日忆山东兄弟》", difficulty: "medium" },
        { text: "每逢佳节倍思亲", author: "王维《九月九日忆山东兄弟》", difficulty: "medium" },
        { text: "遥知兄弟登高处", author: "王维《九月九日忆山东兄弟》", difficulty: "medium" },
        { text: "遍插茱萸少一人", author: "王维《九月九日忆山东兄弟》", difficulty: "medium" },
        
        // 孟浩然诗词
        { text: "春眠不觉晓", author: "孟浩然《春晓》", difficulty: "easy" },
        { text: "处处闻啼鸟", author: "孟浩然《春晓》", difficulty: "easy" },
        { text: "夜来风雨声", author: "孟浩然《春晓》", difficulty: "easy" },
        { text: "花落知多少", author: "孟浩然《春晓》", difficulty: "easy" },
        
        // 白居易诗词
        { text: "离离原上草", author: "白居易《赋得古原草送别》", difficulty: "easy" },
        { text: "一岁一枯荣", author: "白居易《赋得古原草送别》", difficulty: "easy" },
        { text: "野火烧不尽", author: "白居易《赋得古原草送别》", difficulty: "easy" },
        { text: "春风吹又生", author: "白居易《赋得古原草送别》", difficulty: "easy" },
        
        // 李商隐诗词
        { text: "相见时难别亦难", author: "李商隐《无题》", difficulty: "hard" },
        { text: "东风无力百花残", author: "李商隐《无题》", difficulty: "hard" },
        { text: "春蚕到死丝方尽", author: "李商隐《无题》", difficulty: "hard" },
        { text: "蜡炬成灰泪始干", author: "李商隐《无题》", difficulty: "hard" },
        
        // 杜牧诗词
        { text: "清明时节雨纷纷", author: "杜牧《清明》", difficulty: "easy" },
        { text: "路上行人欲断魂", author: "杜牧《清明》", difficulty: "easy" },
        { text: "借问酒家何处有", author: "杜牧《清明》", difficulty: "easy" },
        { text: "牧童遥指杏花村", author: "杜牧《清明》", difficulty: "easy" },
        
        // 王勃诗词
        { text: "海内存知己", author: "王勃《送杜少府之任蜀州》", difficulty: "medium" },
        { text: "天涯若比邻", author: "王勃《送杜少府之任蜀州》", difficulty: "medium" },
        { text: "无为在歧路", author: "王勃《送杜少府之任蜀州》", difficulty: "medium" },
        { text: "儿女共沾巾", author: "王勃《送杜少府之任蜀州》", difficulty: "medium" },
        
        // 苏轼诗词
        { text: "水光潋滟晴方好", author: "苏轼《饮湖上初晴后雨》", difficulty: "hard" },
        { text: "山色空蒙雨亦奇", author: "苏轼《饮湖上初晴后雨》", difficulty: "hard" },
        { text: "欲把西湖比西子", author: "苏轼《饮湖上初晴后雨》", difficulty: "hard" },
        { text: "淡妆浓抹总相宜", author: "苏轼《饮湖上初晴后雨》", difficulty: "hard" },
        
        // 辛弃疾词
        { text: "青山遮不住", author: "辛弃疾《菩萨蛮·书江西造口壁》", difficulty: "hard" },
        { text: "毕竟东流去", author: "辛弃疾《菩萨蛮·书江西造口壁》", difficulty: "hard" },
        { text: "江晚正愁余", author: "辛弃疾《菩萨蛮·书江西造口壁》", difficulty: "hard" },
        { text: "山深闻鹧鸪", author: "辛弃疾《菩萨蛮·书江西造口壁》", difficulty: "hard" },
        
        // 李清照词
        { text: "寻寻觅觅", author: "李清照《声声慢》", difficulty: "hard" },
        { text: "冷冷清清", author: "李清照《声声慢》", difficulty: "hard" },
        { text: "凄凄惨惨戚戚", author: "李清照《声声慢》", difficulty: "hard" },
        
        // 更多经典诗句
        { text: "天生我材必有用", author: "李白《将进酒》", difficulty: "medium" },
        { text: "千金散尽还复来", author: "李白《将进酒》", difficulty: "medium" },
        { text: "君不见黄河之水天上来", author: "李白《将进酒》", difficulty: "hard" },
        { text: "奔流到海不复回", author: "李白《将进酒》", difficulty: "hard" },
        
        { text: "落红不是无情物", author: "龚自珍《己亥杂诗》", difficulty: "medium" },
        { text: "化作春泥更护花", author: "龚自珍《己亥杂诗》", difficulty: "medium" },
        
        { text: "山重水复疑无路", author: "陆游《游山西村》", difficulty: "medium" },
        { text: "柳暗花明又一村", author: "陆游《游山西村》", difficulty: "medium" },
        
        { text: "问君能有几多愁", author: "李煜《虞美人》", difficulty: "hard" },
        { text: "恰似一江春水向东流", author: "李煜《虞美人》", difficulty: "hard" },
        
        { text: "两个黄鹂鸣翠柳", author: "杜甫《绝句》", difficulty: "easy" },
        { text: "一行白鹭上青天", author: "杜甫《绝句》", difficulty: "easy" },
        { text: "窗含西岭千秋雪", author: "杜甫《绝句》", difficulty: "easy" },
        { text: "门泊东吴万里船", author: "杜甫《绝句》", difficulty: "easy" },
        
        { text: "好雨知时节", author: "杜甫《春夜喜雨》", difficulty: "easy" },
        { text: "当春乃发生", author: "杜甫《春夜喜雨》", difficulty: "easy" },
        { text: "随风潜入夜", author: "杜甫《春夜喜雨》", difficulty: "easy" },
        { text: "润物细无声", author: "杜甫《春夜喜雨》", difficulty: "easy" },
        
        { text: "千里黄云白日曛", author: "高适《别董大》", difficulty: "medium" },
        { text: "北风吹雁雪纷纷", author: "高适《别董大》", difficulty: "medium" },
        { text: "莫愁前路无知己", author: "高适《别董大》", difficulty: "medium" },
        { text: "天下谁人不识君", author: "高适《别董大》", difficulty: "medium" },
        
        { text: "慈母手中线", author: "孟郊《游子吟》", difficulty: "easy" },
        { text: "游子身上衣", author: "孟郊《游子吟》", difficulty: "easy" },
        { text: "临行密密缝", author: "孟郊《游子吟》", difficulty: "easy" },
        { text: "意恐迟迟归", author: "孟郊《游子吟》", difficulty: "easy" },
        { text: "谁言寸草心", author: "孟郊《游子吟》", difficulty: "easy" },
        { text: "报得三春晖", author: "孟郊《游子吟》", difficulty: "easy" }
    ]
};

// 根据首字建立索引，便于快速查找接龙
function buildPoetryIndex() {
    const index = {};
    POETRY_DATABASE.poems.forEach(poem => {
        const firstChar = poem.text.charAt(0);
        if (!index[firstChar]) {
            index[firstChar] = [];
        }
        index[firstChar].push(poem);
    });
    return index;
}

// 根据尾字建立索引，便于查找可以接龙的诗句
function buildLastCharIndex() {
    const index = {};
    POETRY_DATABASE.poems.forEach(poem => {
        const lastChar = poem.text.charAt(poem.text.length - 1);
        if (!index[lastChar]) {
            index[lastChar] = [];
        }
        index[lastChar].push(poem);
    });
    return index;
}

// 创建索引
const FIRST_CHAR_INDEX = buildPoetryIndex();
const LAST_CHAR_INDEX = buildLastCharIndex();

// 获取可以接龙的诗句
function getMatchingPoems(lastChar, difficulty = 'all') {
    const matches = FIRST_CHAR_INDEX[lastChar] || [];
    if (difficulty === 'all') {
        return matches;
    }
    return matches.filter(poem => poem.difficulty === difficulty);
}

// 获取可以被接龙的诗句（根据当前诗句的首字）
function getPoemsEndingWith(char, difficulty = 'all') {
    const matches = LAST_CHAR_INDEX[char] || [];
    if (difficulty === 'all') {
        return matches;
    }
    return matches.filter(poem => poem.difficulty === difficulty);
}

// 获取随机诗句作为开始
function getRandomPoem(difficulty = 'easy') {
    const filteredPoems = POETRY_DATABASE.poems.filter(poem => 
        difficulty === 'all' ? true : poem.difficulty === difficulty
    );
    return filteredPoems[Math.floor(Math.random() * filteredPoems.length)];
}

// 检查用户输入是否为有效的诗句
function validatePoem(input) {
    return POETRY_DATABASE.poems.find(poem => 
        poem.text === input.trim() || poem.text.includes(input.trim())
    );
}

// 检查接龙是否正确
function checkConnection(currentPoem, nextPoem) {
    const currentLastChar = currentPoem.charAt(currentPoem.length - 1);
    const nextFirstChar = nextPoem.charAt(0);
    return currentLastChar === nextFirstChar;
}