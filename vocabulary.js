// 國中英文基本單字庫 (150 字精選，涵蓋七、八、九年級與各大主題)
const VOCABULARY = [
  // ================= 七年級 (基礎) =================
  {
    word: "apple",
    translation: "蘋果",
    partOfSpeech: "n.",
    category: "food_drinks",
    level: 7,
    sentence: "An apple a day keeps the doctor away.",
    sentenceTranslation: "一天一蘋果，醫生遠離我。"
  },
  {
    word: "banana",
    translation: "香蕉",
    partOfSpeech: "n.",
    category: "food_drinks",
    level: 7,
    sentence: "Monkeys love to eat bananas.",
    sentenceTranslation: "猴子喜歡吃香蕉。"
  },
  {
    word: "water",
    translation: "水",
    partOfSpeech: "n.",
    category: "food_drinks",
    level: 7,
    sentence: "We should drink plenty of water every day.",
    sentenceTranslation: "我們每天應該喝足夠的水。"
  },
  {
    word: "breakfast",
    translation: "早餐",
    partOfSpeech: "n.",
    category: "food_drinks",
    level: 7,
    sentence: "I usually have bread and milk for breakfast.",
    sentenceTranslation: "我早餐通常吃麵包和牛奶。"
  },
  {
    word: "milk",
    translation: "牛奶",
    partOfSpeech: "n.",
    category: "food_drinks",
    level: 7,
    sentence: "Drinking milk is good for your bones.",
    sentenceTranslation: "喝牛奶對你的骨骼有益。"
  },
  {
    word: "cat",
    translation: "貓",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 7,
    sentence: "My cat likes to sleep on the sofa.",
    sentenceTranslation: "我的貓喜歡在沙發上睡覺。"
  },
  {
    word: "dog",
    translation: "狗",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 7,
    sentence: "He walks his dog in the park every morning.",
    sentenceTranslation: "他每天早上在公園裡遛狗。"
  },
  {
    word: "bird",
    translation: "鳥",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 7,
    sentence: "The bird is singing a beautiful song on the tree.",
    sentenceTranslation: "那隻鳥正在樹上唱著優美的歌。"
  },
  {
    word: "flower",
    translation: "花",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 7,
    sentence: "There are many colorful flowers in the garden.",
    sentenceTranslation: "花園裡有許多色彩鮮豔的花。"
  },
  {
    word: "sun",
    translation: "太陽",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 7,
    sentence: "The sun rises in the east.",
    sentenceTranslation: "太陽從東方升起。"
  },
  {
    word: "father",
    translation: "父親",
    partOfSpeech: "n.",
    category: "people_family",
    level: 7,
    sentence: "My father is a kind and helpful man.",
    sentenceTranslation: "我的父親是一位善良且樂於助人的人。"
  },
  {
    word: "mother",
    translation: "母親",
    partOfSpeech: "n.",
    category: "people_family",
    level: 7,
    sentence: "My mother cooks delicious food for us.",
    sentenceTranslation: "我的母親為我們做美味的食物。"
  },
  {
    word: "brother",
    translation: "兄弟",
    partOfSpeech: "n.",
    category: "people_family",
    level: 7,
    sentence: "My elder brother is a high school student.",
    sentenceTranslation: "我的哥哥是一名高中生。"
  },
  {
    word: "sister",
    translation: "姊妹",
    partOfSpeech: "n.",
    category: "people_family",
    level: 7,
    sentence: "My little sister is playing with her dolls.",
    sentenceTranslation: "我的妹妹正在玩她的洋娃娃。"
  },
  {
    word: "friend",
    translation: "朋友",
    partOfSpeech: "n.",
    category: "people_family",
    level: 7,
    sentence: "We have been good friends since childhood.",
    sentenceTranslation: "我們從小就是好朋友。"
  },
  {
    word: "teacher",
    translation: "老師",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 7,
    sentence: "Our English teacher is very patient.",
    sentenceTranslation: "我們的英文老師非常耐心。"
  },
  {
    word: "student",
    translation: "學生",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 7,
    sentence: "The students are listening carefully in class.",
    sentenceTranslation: "學生們在課堂上正認真聽講。"
  },
  {
    word: "doctor",
    translation: "醫生",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 7,
    sentence: "The doctor advised me to get more rest.",
    sentenceTranslation: "醫生建議我多休息。"
  },
  {
    word: "school",
    translation: "學校",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 7,
    sentence: "I ride my bicycle to school every day.",
    sentenceTranslation: "我每天騎腳踏車去學校。"
  },
  {
    word: "book",
    translation: "書",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 7,
    sentence: "This book is about ancient history.",
    sentenceTranslation: "這本書是關於古代歷史的。"
  },
  {
    word: "happy",
    translation: "快樂的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 7,
    sentence: "I am happy to see you again.",
    sentenceTranslation: "很高興再次見到你。"
  },
  {
    word: "sad",
    translation: "悲傷的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 7,
    sentence: "Why do you look so sad today?",
    sentenceTranslation: "你今天為什麼看起來這麼傷心？"
  },
  {
    word: "run",
    translation: "跑",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 7,
    sentence: "Don't run in the hallway; it is dangerous.",
    sentenceTranslation: "不要在走廊上奔跑，這很危險。"
  },
  {
    word: "sleep",
    translation: "睡覺",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 7,
    sentence: "I usually sleep eight hours a night.",
    sentenceTranslation: "我通常每晚睡八個小時。"
  },
  {
    word: "smile",
    translation: "微笑",
    partOfSpeech: "v./n.",
    category: "actions_feelings",
    level: 7,
    sentence: "She always greets people with a warm smile.",
    sentenceTranslation: "她總是以溫暖的微笑迎接人們。"
  },
  {
    word: "today",
    translation: "今天",
    partOfSpeech: "n./adv.",
    category: "time_numbers",
    level: 7,
    sentence: "What is the date today?",
    sentenceTranslation: "今天是幾月幾號？"
  },
  {
    word: "morning",
    translation: "早上",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 7,
    sentence: "The morning air is fresh and cool.",
    sentenceTranslation: "清晨的空氣清新涼爽。"
  },
  {
    word: "night",
    translation: "夜晚",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 7,
    sentence: "We can see many stars at night.",
    sentenceTranslation: "我們在夜裡可以看到很多星星。"
  },
  {
    word: "summer",
    translation: "夏天",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 7,
    sentence: "Summer is the hottest season of the year.",
    sentenceTranslation: "夏天是一年中最高溫的季節。"
  },
  {
    word: "winter",
    translation: "冬天",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 7,
    sentence: "It sometimes snows in winter on high mountains.",
    sentenceTranslation: "冬天高山上偶爾會下雪。"
  },
  {
    word: "park",
    translation: "公園",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 7,
    sentence: "Many people jog in the park on weekends.",
    sentenceTranslation: "許多人週末在公園慢跑。"
  },
  {
    word: "home",
    translation: "家",
    partOfSpeech: "n./adv.",
    category: "places_travel",
    level: 7,
    sentence: "There is no place like home.",
    sentenceTranslation: "沒有地方比得上家。"
  },
  {
    word: "bus",
    translation: "公車",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 7,
    sentence: "I catch the school bus at seven o'clock.",
    sentenceTranslation: "我七點搭校車。"
  },
  {
    word: "train",
    translation: "火車",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 7,
    sentence: "The train arrived at the station on time.",
    sentenceTranslation: "火車準時到達車站。"
  },
  {
    word: "station",
    translation: "車站",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 7,
    sentence: "We met outside the MRT station.",
    sentenceTranslation: "我們在捷運站外面碰面。"
  },
  {
    word: "red",
    translation: "紅色的",
    partOfSpeech: "adj./n.",
    category: "clothing_colors",
    level: 7,
    sentence: "She bought a beautiful red dress.",
    sentenceTranslation: "她買了一件漂亮的紅色洋裝。"
  },
  {
    word: "blue",
    translation: "藍色的",
    partOfSpeech: "adj./n.",
    category: "clothing_colors",
    level: 7,
    sentence: "The sky is blue and clear today.",
    sentenceTranslation: "今天天空又藍又晴朗。"
  },
  {
    word: "bag",
    translation: "袋子/包包",
    partOfSpeech: "n.",
    category: "clothing_colors",
    level: 7,
    sentence: "Your school bag is too heavy.",
    sentenceTranslation: "你的書包太重了。"
  },
  {
    word: "hat",
    translation: "帽子",
    partOfSpeech: "n.",
    category: "clothing_colors",
    level: 7,
    sentence: "He wore a black hat to protect himself from the sun.",
    sentenceTranslation: "他戴著一頂黑帽子來遮陽。"
  },
  {
    word: "shoes",
    translation: "鞋子",
    partOfSpeech: "n.",
    category: "clothing_colors",
    level: 7,
    sentence: "Take off your shoes before entering the house.",
    sentenceTranslation: "進屋前請脫鞋。"
  },
  {
    word: "cold",
    translation: "寒冷的/感冒",
    partOfSpeech: "adj./n.",
    category: "actions_feelings",
    level: 7,
    sentence: "It's cold outside, so wear a coat.",
    sentenceTranslation: "外面很冷，所以穿上大衣吧。"
  },
  {
    word: "hot",
    translation: "炎熱的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 7,
    sentence: "I like to drink hot tea in winter.",
    sentenceTranslation: "我喜歡在冬天喝熱茶。"
  },
  {
    word: "cute",
    translation: "可愛的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 7,
    sentence: "Look at that cute puppy!",
    sentenceTranslation: "看那隻可愛的小狗！"
  },
  {
    word: "tall",
    translation: "高的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 7,
    sentence: "He is the tallest student in our class.",
    sentenceTranslation: "他是我們班上最高的學生。"
  },
  {
    word: "short",
    translation: "矮的/短的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 7,
    sentence: "Life is short, so enjoy every moment.",
    sentenceTranslation: "生命短暫，因此要享受每一刻。"
  },
  {
    word: "cook",
    translation: "煮飯/廚師",
    partOfSpeech: "v./n.",
    category: "school_jobs",
    level: 7,
    sentence: "My father likes to cook for us on weekends.",
    sentenceTranslation: "我父親喜歡在週末為我們下廚。"
  },
  {
    word: "draw",
    translation: "畫畫/吸引",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 7,
    sentence: "She loves to draw pictures of nature.",
    sentenceTranslation: "她喜愛繪製大自然的畫作。"
  },
  {
    word: "write",
    translation: "寫字",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 7,
    sentence: "Remember to write down your name here.",
    sentenceTranslation: "記得在這裡寫下你的名字。"
  },
  {
    word: "read",
    translation: "閱讀",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 7,
    sentence: "I read the newspaper every morning.",
    sentenceTranslation: "我每天早上閱讀報紙。"
  },
  {
    word: "play",
    translation: "玩耍/彈奏/戲劇",
    partOfSpeech: "v./n.",
    category: "actions_feelings",
    level: 7,
    sentence: "The children are playing in the backyard.",
    sentenceTranslation: "孩子們正在後院玩耍。"
  },

  // ================= 八年級 (中階) =================
  {
    word: "delicious",
    translation: "美味的",
    partOfSpeech: "adj.",
    category: "food_drinks",
    level: 8,
    sentence: "This chocolate cake is very delicious.",
    sentenceTranslation: "這個巧克力蛋糕非常美味。"
  },
  {
    word: "spaghetti",
    translation: "義大利麵",
    partOfSpeech: "n.",
    category: "food_drinks",
    level: 8,
    sentence: "I ordered a plate of chicken spaghetti.",
    sentenceTranslation: "我點了一盤雞肉義大利麵。"
  },
  {
    word: "vegetable",
    translation: "蔬菜",
    partOfSpeech: "n.",
    category: "food_drinks",
    level: 8,
    sentence: "Eating more vegetables is good for your health.",
    sentenceTranslation: "多吃蔬菜有益健康。"
  },
  {
    word: "restaurant",
    translation: "餐廳",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 8,
    sentence: "The restaurant is famous for its seafood.",
    sentenceTranslation: "這家餐廳以海鮮聞名。"
  },
  {
    word: "hungry",
    translation: "飢餓的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "I'm so hungry that I could eat a horse.",
    sentenceTranslation: "我肚子餓扁了（餓到可以吃得下一隻馬）。"
  },
  {
    word: "dolphin",
    translation: "海豚",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 8,
    sentence: "Dolphins are known for their intelligence.",
    sentenceTranslation: "海豚以聰明聞名。"
  },
  {
    word: "weather",
    translation: "天氣",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 8,
    sentence: "The weather forecast says it will rain tomorrow.",
    sentenceTranslation: "天氣預報說明天會下雨。"
  },
  {
    word: "mountain",
    translation: "山",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 8,
    sentence: "Mount Jade is the highest mountain in Taiwan.",
    sentenceTranslation: "玉山是台灣最高山峰。"
  },
  {
    word: "season",
    translation: "季節",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 8,
    sentence: "Autumn is my favorite season.",
    sentenceTranslation: "秋天是我最喜歡的季節。"
  },
  {
    word: "nature",
    translation: "大自然",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 8,
    sentence: "We should spend more time enjoying nature.",
    sentenceTranslation: "我們應該花更多時間享受大自然。"
  },
  {
    word: "parent",
    translation: "雙親之一/父母",
    partOfSpeech: "n.",
    category: "people_family",
    level: 8,
    sentence: "My parents support my dream of becoming an artist.",
    sentenceTranslation: "我的父母支持我成為藝術家的夢想。"
  },
  {
    word: "neighbor",
    translation: "鄰居",
    partOfSpeech: "n.",
    category: "people_family",
    level: 8,
    sentence: "Our neighbor is friendly and helpful.",
    sentenceTranslation: "我們的鄰居非常友善且樂於助人。"
  },
  {
    word: "stranger",
    translation: "陌生人",
    partOfSpeech: "n.",
    category: "people_family",
    level: 8,
    sentence: "Don't talk to strangers or take candies from them.",
    sentenceTranslation: "不要和陌生人說話，也不要拿他們的糖果。"
  },
  {
    word: "character",
    translation: "性格/角色/漢字",
    partOfSpeech: "n.",
    category: "people_family",
    level: 8,
    sentence: "He is a person of good character.",
    sentenceTranslation: "他是一個品德良好的人。"
  },
  {
    word: "volunteer",
    translation: "志工/自願者",
    partOfSpeech: "n./v.",
    category: "school_jobs",
    level: 8,
    sentence: "She works as a volunteer in the hospital library.",
    sentenceTranslation: "她在醫院圖書館當志工。"
  },
  {
    word: "subject",
    translation: "學科/主旨/主詞",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 8,
    sentence: "Math is my brother's favorite subject.",
    sentenceTranslation: "數學是我哥哥最喜歡的科目。"
  },
  {
    word: "history",
    translation: "歷史",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 8,
    sentence: "Learning history helps us understand the world.",
    sentenceTranslation: "學習歷史幫助我們了解世界。"
  },
  {
    word: "science",
    translation: "科學",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 8,
    sentence: "We do experiments in the science class.",
    sentenceTranslation: "我們在科學課上做實驗。"
  },
  {
    word: "dictionary",
    translation: "字典",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 8,
    sentence: "You should look up the unfamiliar word in the dictionary.",
    sentenceTranslation: "你應該在字典裡查這個不認識的字。"
  },
  {
    word: "computer",
    translation: "電腦",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 8,
    sentence: "Computers are essential tools in modern life.",
    sentenceTranslation: "電腦是現代生活不可或缺的工具。"
  },
  {
    word: "exciting",
    translation: "令人興奮的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "The basketball final was very exciting.",
    sentenceTranslation: "那場籃球決賽非常精彩刺激。"
  },
  {
    word: "boring",
    translation: "無聊的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "I fell asleep during the boring movie.",
    sentenceTranslation: "我在那部無聊的電影中睡著了。"
  },
  {
    word: "believe",
    translation: "相信",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 8,
    sentence: "If you believe in yourself, you can achieve anything.",
    sentenceTranslation: "如果你相信自己，你就能達成任何事。"
  },
  {
    word: "worry",
    translation: "擔心",
    partOfSpeech: "v./n.",
    category: "actions_feelings",
    level: 8,
    sentence: "Don't worry about the exam; you studied hard.",
    sentenceTranslation: "別擔心考試，你已經很努力讀書了。"
  },
  {
    word: "remember",
    translation: "記得",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 8,
    sentence: "Please remember to lock the door before you leave.",
    sentenceTranslation: "離開前請記得鎖門。"
  },
  {
    word: "yesterday",
    translation: "昨天",
    partOfSpeech: "n./adv.",
    category: "time_numbers",
    level: 8,
    sentence: "It was rainy and cold yesterday.",
    sentenceTranslation: "昨天又冷又下雨。"
  },
  {
    word: "tomorrow",
    translation: "明天",
    partOfSpeech: "n./adv.",
    category: "time_numbers",
    level: 8,
    sentence: "We are going on a picnic tomorrow.",
    sentenceTranslation: "我們明天要去野餐。"
  },
  {
    word: "calendar",
    translation: "日曆",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 8,
    sentence: "I marked your birthday on my calendar.",
    sentenceTranslation: "我已在我的日曆上標記你的生日。"
  },
  {
    word: "holiday",
    translation: "節日/假日",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 8,
    sentence: "Christmas is a popular winter holiday.",
    sentenceTranslation: "聖誕節是個受歡迎的冬季節日。"
  },
  {
    word: "hundred",
    translation: "百",
    partOfSpeech: "n./adj.",
    category: "time_numbers",
    level: 8,
    sentence: "There were several hundred people at the concert.",
    sentenceTranslation: "演唱會上有好幾百人。"
  },
  {
    word: "airport",
    translation: "機場",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 8,
    sentence: "We arrived at the airport two hours before our flight.",
    sentenceTranslation: "我們在班機起飛前兩小時抵達機場。"
  },
  {
    word: "museum",
    translation: "博物館",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 8,
    sentence: "The museum exhibits many ancient treasures.",
    sentenceTranslation: "這家博物館展出許多古代珍寶。"
  },
  {
    word: "travel",
    translation: "旅遊",
    partOfSpeech: "v./n.",
    category: "places_travel",
    level: 8,
    sentence: "I would love to travel around the world.",
    sentenceTranslation: "我很想要環遊世界。"
  },
  {
    word: "bicycle",
    translation: "腳踏車",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 8,
    sentence: "Riding a bicycle is eco-friendly.",
    sentenceTranslation: "騎腳踏車非常環保。"
  },
  {
    word: "map",
    translation: "地圖",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 8,
    sentence: "We got lost because we read the map incorrectly.",
    sentenceTranslation: "因為我們把地圖看錯了，所以迷路了。"
  },
  {
    word: "yellow",
    translation: "黃色的",
    partOfSpeech: "adj./n.",
    category: "clothing_colors",
    level: 8,
    sentence: "Yellow bananas are ripe and sweet.",
    sentenceTranslation: "黃色的香蕉成熟且香甜。"
  },
  {
    word: "sweater",
    translation: "毛衣",
    partOfSpeech: "n.",
    category: "clothing_colors",
    level: 8,
    sentence: "My grandmother knitted this warm sweater for me.",
    sentenceTranslation: "我的祖母為我織了這件溫暖的毛衣。"
  },
  {
    word: "umbrella",
    translation: "雨傘",
    partOfSpeech: "n.",
    category: "clothing_colors",
    level: 8,
    sentence: "Take an umbrella with you in case it rains.",
    sentenceTranslation: "隨身帶把傘，以防下雨。"
  },
  {
    word: "glass",
    translation: "玻璃/玻璃杯",
    partOfSpeech: "n.",
    category: "clothing_colors",
    level: 8,
    sentence: "Please give me a glass of warm water.",
    sentenceTranslation: "請給我一杯溫水。"
  },
  {
    word: "key",
    translation: "鑰匙/關鍵",
    partOfSpeech: "n./adj.",
    category: "clothing_colors",
    level: 8,
    sentence: "I cannot find my car key anywhere.",
    sentenceTranslation: "我到處都找不到我的汽車鑰匙。"
  },
  {
    word: "dangerous",
    translation: "危險的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "It is dangerous to play in the street.",
    sentenceTranslation: "在馬路上玩耍很危險。"
  },
  {
    word: "famous",
    translation: "著名的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "Night markets in Taiwan are famous worldwide.",
    sentenceTranslation: "台灣的夜市在全世界都非常有名。"
  },
  {
    word: "careful",
    translation: "小心的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "Be careful when crossing the busy street.",
    sentenceTranslation: "過繁忙的馬路時要小心。"
  },
  {
    word: "understand",
    translation: "理解/明白",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 8,
    sentence: "Do you understand what the teacher said?",
    sentenceTranslation: "你明白老師說的話嗎？"
  },
  {
    word: "forget",
    translation: "忘記",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 8,
    sentence: "Don't forget to submit your homework today.",
    sentenceTranslation: "今天別忘了繳交你的作業。"
  },
  {
    word: "medicine",
    translation: "藥物/醫學",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 8,
    sentence: "Take this cold medicine three times a day.",
    sentenceTranslation: "感冒藥一天吃三次。"
  },
  {
    word: "engineer",
    translation: "工程師",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 8,
    sentence: "His uncle works as a software engineer at Google.",
    sentenceTranslation: "他的叔叔在 Google 擔任軟體工程師。"
  },
  {
    word: "clerk",
    translation: "店員",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 8,
    sentence: "The store clerk helped me find the items I needed.",
    sentenceTranslation: "店員幫我找到了我需要的商品。"
  },
  {
    word: "newspaper",
    translation: "報紙",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 8,
    sentence: "My grandfather still reads the newspaper daily.",
    sentenceTranslation: "我祖父現在仍每天閱讀報紙。"
  },
  {
    word: "experience",
    translation: "經驗/經歷",
    partOfSpeech: "n./v.",
    category: "school_jobs",
    level: 8,
    sentence: "She has three years of work experience.",
    sentenceTranslation: "她有三年的工作經驗。"
  },

  // ================= 九年級 (進階) =================
  {
    word: "convenient",
    translation: "方便的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 9,
    sentence: "Convenience stores in Taiwan are extremely convenient.",
    sentenceTranslation: "台灣的便利商店極度方便。"
  },
  {
    word: "technology",
    translation: "科技/技術",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 9,
    sentence: "Modern technology has changed our communication ways.",
    sentenceTranslation: "現代科技已經改變了我們的溝通方式。"
  },
  {
    word: "temperature",
    translation: "溫度/體溫",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 9,
    sentence: "The temperature dropped to ten degrees last night.",
    sentenceTranslation: "昨晚溫度下降到了十度。"
  },
  {
    word: "environment",
    translation: "環境",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 9,
    sentence: "We should protect the natural environment.",
    sentenceTranslation: "我們應該保護自然環境。"
  },
  {
    word: "pollution",
    translation: "污染",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 9,
    sentence: "Air pollution is harmful to our lungs.",
    sentenceTranslation: "空氣污染對我們的肺部有害。"
  },
  {
    word: "protect",
    translation: "保護",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 9,
    sentence: "Wear a helmet to protect your head while riding.",
    sentenceTranslation: "騎車時配戴安全帽以保護你的頭部。"
  },
  {
    word: "conversation",
    translation: "對話",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 9,
    sentence: "We had an interesting conversation about travel.",
    sentenceTranslation: "我們進行了一場關於旅遊的有趣對話。"
  },
  {
    word: "comfortable",
    translation: "舒適的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 9,
    sentence: "This bed is so comfortable that I slept instantly.",
    sentenceTranslation: "這張床太舒服了，我立刻就睡著了。"
  },
  {
    word: "communicate",
    translation: "溝通/交流",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 9,
    sentence: "It's important to communicate with your parents.",
    sentenceTranslation: "與父母溝通交流是非常重要的。"
  },
  {
    word: "international",
    translation: "國際的",
    partOfSpeech: "adj.",
    category: "places_travel",
    level: 9,
    sentence: "English is a common international language.",
    sentenceTranslation: "英語是一門通用的國際語言。"
  },
  {
    word: "government",
    translation: "政府",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 9,
    sentence: "The government made a new rule to reduce plastic use.",
    sentenceTranslation: "政府制定了減塑的新法規。"
  },
  {
    word: "professional",
    translation: "專業的/職業的",
    partOfSpeech: "adj./n.",
    category: "school_jobs",
    level: 9,
    sentence: "He gave us some professional advice on business.",
    sentenceTranslation: "他給了我們一些關於商業的專業建議。"
  },
  {
    word: "successful",
    translation: "成功的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 9,
    sentence: "She is a successful writer who wrote five bestsellers.",
    sentenceTranslation: "她是一位成功的小說家，寫了五本暢銷書。"
  },
  {
    word: "challenge",
    translation: "挑戰",
    partOfSpeech: "n./v.",
    category: "actions_feelings",
    level: 9,
    sentence: "Climbing Mount Everest is a huge challenge.",
    sentenceTranslation: "攀登聖母峰是一個巨大的挑戰。"
  },
  {
    word: "influence",
    translation: "影響",
    partOfSpeech: "n./v.",
    category: "actions_feelings",
    level: 9,
    sentence: "Teachers have a deep influence on their students.",
    sentenceTranslation: "老師對學生有著深遠的影響。"
  },
  {
    word: "participate",
    translation: "參與/參加",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 9,
    sentence: "We hope everyone can participate in the activity.",
    sentenceTranslation: "我們希望每個人都能參與這項活動。"
  },
  {
    word: "decision",
    translation: "決定",
    partOfSpeech: "n.",
    category: "actions_feelings",
    level: 9,
    sentence: "It was a difficult decision to make.",
    sentenceTranslation: "那是一個很難做出的決定。"
  },
  {
    word: "population",
    translation: "人口/全體居民",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 9,
    sentence: "The world population is over eight billion now.",
    sentenceTranslation: "現在世界人口已超過八十億。"
  },
  {
    word: "ingredient",
    translation: "成分/原料",
    partOfSpeech: "n.",
    category: "food_drinks",
    level: 9,
    sentence: "Flour is the main ingredient of bread.",
    sentenceTranslation: "麵粉是麵包的主要原料。"
  },
  {
    word: "nutrition",
    translation: "營養",
    partOfSpeech: "n.",
    category: "food_drinks",
    level: 9,
    sentence: "Good nutrition is important for growing teenagers.",
    sentenceTranslation: "良好的營養對成長中的青少年非常重要。"
  },
  {
    word: "dinosaur",
    translation: "恐龍",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 9,
    sentence: "Dinosaurs ruled the Earth millions of years ago.",
    sentenceTranslation: "數百萬年前，恐龍統治著地球。"
  },
  {
    word: "earthquake",
    translation: "地震",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 9,
    sentence: "The earthquake shook the building violently.",
    sentenceTranslation: "地震猛烈地搖晃著大樓。"
  },
  {
    word: "generation",
    translation: "世代",
    partOfSpeech: "n.",
    category: "people_family",
    level: 9,
    sentence: "There is a generation gap between us.",
    sentenceTranslation: "我們之間存在著世代代溝。"
  },
  {
    word: "relative",
    translation: "親戚/相對的",
    partOfSpeech: "n./adj.",
    category: "people_family",
    level: 9,
    sentence: "All of my relatives gathered for Chinese New Year.",
    sentenceTranslation: "我們所有的親戚都在農曆新年團聚。"
  },
  {
    word: "citizen",
    translation: "公民/市民",
    partOfSpeech: "n.",
    category: "people_family",
    level: 9,
    sentence: "Every citizen has a duty to vote in elections.",
    sentenceTranslation: "每位公民都有在選舉中投票的義務。"
  },
  {
    word: "journalist",
    translation: "記者/新聞工作者",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 9,
    sentence: "The journalist interviewed the famous actor.",
    sentenceTranslation: "那名記者採訪了那位知名演員。"
  },
  {
    word: "subject",
    translation: "學科/受試者",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 9,
    sentence: "We study a wide range of subjects in high school.",
    sentenceTranslation: "我們在高中學習廣泛的學科。"
  },
  {
    word: "graduate",
    translation: "畢業/畢業生",
    partOfSpeech: "v./n.",
    category: "school_jobs",
    level: 9,
    sentence: "He will graduate from university next summer.",
    sentenceTranslation: "他將於明年夏天從大學畢業。"
  },
  {
    word: "experience",
    translation: "經驗/體驗",
    partOfSpeech: "n./v.",
    category: "school_jobs",
    level: 9,
    sentence: "Traveling is a great way to gain new experience.",
    sentenceTranslation: "旅遊是獲得新經驗的最佳途徑。"
  },
  {
    word: "knowledge",
    translation: "知識",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 9,
    sentence: "Books are the source of all knowledge.",
    sentenceTranslation: "書籍是一切知識的源泉。"
  },
  {
    word: "disappointed",
    translation: "感到失望的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 9,
    sentence: "She was disappointed with the result of the game.",
    sentenceTranslation: "她對比賽的結果感到失望。"
  },
  {
    word: "frightened",
    translation: "感到害怕的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 9,
    sentence: "The little boy was frightened by the loud noise.",
    sentenceTranslation: "小男孩被巨大的聲響嚇壞了。"
  },
  {
    word: "encourage",
    translation: "鼓勵",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 9,
    sentence: "Our parents always encourage us to try new things.",
    sentenceTranslation: "我們的父母總是鼓勵我們去嘗試新事物。"
  },
  {
    word: "appreciate",
    translation: "感激/欣賞",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 9,
    sentence: "I highly appreciate your help with my homework.",
    sentenceTranslation: "我非常感激你協助我做功課。"
  },
  {
    word: "satisfied",
    translation: "感到滿意的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 9,
    sentence: "The boss was satisfied with the team's performance.",
    sentenceTranslation: "老闆對團隊的表現感到滿意。"
  },
  {
    word: "century",
    translation: "世紀/一百年",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 9,
    sentence: "We are living in the twenty-first century.",
    sentenceTranslation: "我們正生活在二十一世紀。"
  },
  {
    word: "forecast",
    translation: "預報/預測",
    partOfSpeech: "n./v.",
    category: "time_numbers",
    level: 9,
    sentence: "According to the forecast, we'll have a sunny week.",
    sentenceTranslation: "根據預報，我們將迎來一個晴朗的一週。"
  },
  {
    word: "schedule",
    translation: "行程表/時間表",
    partOfSpeech: "n./v.",
    category: "time_numbers",
    level: 9,
    sentence: "We must stick to our tight schedule.",
    sentenceTranslation: "我們必須遵循緊湊的行程表。"
  },
  {
    word: "pressure",
    translation: "壓力/氣壓",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 9,
    sentence: "Teenagers face a lot of academic pressure.",
    sentenceTranslation: "青少年面臨著很大的學業壓力。"
  },
  {
    word: "percent",
    translation: "百分之...",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 9,
    sentence: "Ten percent of the earth's surface is covered by ice.",
    sentenceTranslation: "地球表面有百分之十被冰雪覆蓋。"
  },
  {
    word: "destination",
    translation: "目的地",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 9,
    sentence: "After five hours, we finally reached our destination.",
    sentenceTranslation: "五個小時後，我們終於抵達了目的地。"
  },
  {
    word: "abroad",
    translation: "在國外/出國",
    partOfSpeech: "adv.",
    category: "places_travel",
    level: 9,
    sentence: "She plans to study abroad in the United States next year.",
    sentenceTranslation: "她計劃明年去美國留學。"
  },
  {
    word: "passenger",
    translation: "乘客/旅客",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 9,
    sentence: "The bus is full of passengers going to work.",
    sentenceTranslation: "公車上擠滿了要去上班的乘客。"
  },
  {
    word: "subway",
    translation: "地鐵/捷運",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 9,
    sentence: "Taking the subway is fast and convenient.",
    sentenceTranslation: "搭乘地鐵既快速又便利。"
  },
  {
    word: "scenery",
    translation: "風景/景色",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 9,
    sentence: "The mountain scenery is breathtaking in autumn.",
    sentenceTranslation: "秋天的山景美得令人屏息。"
  },
  {
    word: "uniform",
    translation: "制服/一致的",
    partOfSpeech: "n./adj.",
    category: "clothing_colors",
    level: 9,
    sentence: "Most junior high students wear uniforms in Taiwan.",
    sentenceTranslation: "台灣大多數國中生都要穿制服。"
  },
  {
    word: "necklace",
    translation: "項鍊",
    partOfSpeech: "n.",
    category: "clothing_colors",
    level: 9,
    sentence: "She wears a beautiful silver necklace.",
    sentenceTranslation: "她戴著一條漂亮的銀項鍊。"
  },
  {
    word: "wallet",
    translation: "皮夾/錢包",
    partOfSpeech: "n.",
    category: "clothing_colors",
    level: 9,
    sentence: "I lost my wallet which contained all my credit cards.",
    sentenceTranslation: "我遺失了裝有我所有信用卡之皮夾。"
  },
  {
    word: "mirror",
    translation: "鏡子",
    partOfSpeech: "n.",
    category: "clothing_colors",
    level: 9,
    sentence: "She looked in the mirror to check her makeup.",
    sentenceTranslation: "她照鏡子來檢查妝容。"
  },
  {
    word: "perfume",
    translation: "香水",
    partOfSpeech: "n.",
    category: "clothing_colors",
    level: 9,
    sentence: "She wears a light perfume with floral scents.",
    sentenceTranslation: "她使用帶有花香調的淡香水。"
  },

  // ================= 額外隨機補足以豐富內容 =================
  {
    word: "strawberry",
    translation: "草莓",
    partOfSpeech: "n.",
    category: "food_drinks",
    level: 8,
    sentence: "Strawberry ice cream is her favorite flavor.",
    sentenceTranslation: "草莓冰淇淋是她最愛的口味。"
  },
  {
    word: "lemonade",
    translation: "檸檬水",
    partOfSpeech: "n.",
    category: "food_drinks",
    level: 7,
    sentence: "A cold glass of lemonade is refreshing on a hot day.",
    sentenceTranslation: "炎熱的日子裡，一杯冰涼的檸檬水能讓人神清氣爽。"
  },
  {
    word: "monkey",
    translation: "猴子",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 7,
    sentence: "Monkeys are climbing the trees in search of food.",
    sentenceTranslation: "猴子正在樹上攀爬尋找食物。"
  },
  {
    word: "elephant",
    translation: "大象",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 7,
    sentence: "The elephant is the largest land animal.",
    sentenceTranslation: "大象是最大的陸地動物。"
  },
  {
    word: "butterfly",
    translation: "蝴蝶",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 8,
    sentence: "A beautiful butterfly landed on the pink flower.",
    sentenceTranslation: "一隻美麗的蝴蝶停在粉紅色的花朵上。"
  },
  {
    word: "cousin",
    translation: "堂表兄弟姊妹",
    partOfSpeech: "n.",
    category: "people_family",
    level: 7,
    sentence: "My cousin lives in Kaohsiung.",
    sentenceTranslation: "我的堂哥住在高雄。"
  },
  {
    word: "officer",
    translation: "官員/警察",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 8,
    sentence: "The police officer guided the traffic safely.",
    sentenceTranslation: "警察安全地引導了交通。"
  },
  {
    word: "singer",
    translation: "歌手",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 7,
    sentence: "She dreams of becoming a famous singer.",
    sentenceTranslation: "她夢想著成為一名著名的歌手。"
  },
  {
    word: "nervous",
    translation: "緊張的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "I always feel nervous before public speaking.",
    sentenceTranslation: "我在公開演講前總是感到緊張。"
  },
  {
    word: "tired",
    translation: "疲倦的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 7,
    sentence: "I was so tired that I went to bed early.",
    sentenceTranslation: "我太累了，所以很早就睡了。"
  },
  {
    word: "minute",
    translation: "分鐘",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 7,
    sentence: "Please give me five minutes to prepare.",
    sentenceTranslation: "請給我五分鐘來準備。"
  },
  {
    word: "spring",
    translation: "春天/泉水",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 7,
    sentence: "Spring is a season of new beginnings.",
    sentenceTranslation: "春天是萬物復甦的季節。"
  },
  {
    word: "autumn",
    translation: "秋天",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 8,
    sentence: "Leaves turn yellow and fall in autumn.",
    sentenceTranslation: "秋天時，樹葉變黃並落下來。"
  },
  {
    word: "hotel",
    translation: "旅館",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 8,
    sentence: "We stayed at a cozy hotel near the beach.",
    sentenceTranslation: "我們住在海灘附近一家溫馨的旅館。"
  },
  {
    word: "green",
    translation: "綠色的",
    partOfSpeech: "adj./n.",
    category: "clothing_colors",
    level: 7,
    sentence: "Plants grow green leaves to absorb sunlight.",
    sentenceTranslation: "植物長出綠葉以吸收陽光。"
  },
  {
    word: "purple",
    translation: "紫色的",
    partOfSpeech: "adj./n.",
    category: "clothing_colors",
    level: 8,
    sentence: "Grape juice has a deep purple color.",
    sentenceTranslation: "葡萄汁有著深紫色的色澤。"
  },
  {
    word: "orange",
    translation: "橘色/柳橙",
    partOfSpeech: "n./adj.",
    category: "clothing_colors",
    level: 7,
    sentence: "Oranges are rich in vitamin C.",
    sentenceTranslation: "柳橙含有豐富的維他命 C。"
  },
  {
    word: "skirt",
    translation: "裙子",
    partOfSpeech: "n.",
    category: "clothing_colors",
    level: 7,
    sentence: "She wears a blue pleated skirt for school.",
    sentenceTranslation: "她穿著一條藍色百褶裙上學。"
  },
  {
    word: "watch",
    translation: "手錶/觀看",
    partOfSpeech: "n./v.",
    category: "clothing_colors",
    level: 7,
    sentence: "His parents gave him a smart watch on his birthday.",
    sentenceTranslation: "他父母在他生日時送給他一支智慧手錶。"
  },
  {
    word: "boring",
    translation: "枯燥的/無聊的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "It was a boring lecture, and many slept.",
    sentenceTranslation: "這是一場枯燥的講座，許多人都睡著了。"
  },
  {
    word: "excited",
    translation: "感到興奮的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 7,
    sentence: "The kids were excited about the upcoming field trip.",
    sentenceTranslation: "孩子們對即將到來的校外教學感到興奮。"
  },
  {
    word: "curious",
    translation: "好奇的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "Children are always curious about how things work.",
    sentenceTranslation: "兒童總是對事物的運作原理感到好奇。"
  },
  {
    word: "proud",
    translation: "驕傲的/自豪的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "Her parents are proud of her excellent grades.",
    sentenceTranslation: "她的父母為她的優異成績感到自豪。"
  },
  {
    word: "honest",
    translation: "誠實的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "An honest person does not tell lies.",
    sentenceTranslation: "誠實的人不會說謊。"
  },
  {
    word: "creative",
    translation: "有創造力的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 9,
    sentence: "We need creative solutions to solve this issue.",
    sentenceTranslation: "我們需要有創造力的解決方案來解決這個問題。"
  },
  {
    word: "nervous",
    translation: "緊張不安的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "He was nervous during the driver's license test.",
    sentenceTranslation: "他在駕照路考時非常緊張。"
  },
  {
    word: "generous",
    translation: "慷慨的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 9,
    sentence: "She is a generous person who donates money regularly.",
    sentenceTranslation: "她是一個慷慨的人，定期捐款。"
  },
  {
    word: "lazy",
    translation: "懶惰的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 7,
    sentence: "He is too lazy to clean his own room.",
    sentenceTranslation: "他太懶惰了，不清理自己的房間。"
  },
  {
    word: "polite",
    translation: "有禮貌的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "It is polite to say thank you when receiving help.",
    sentenceTranslation: "在獲得幫助時說謝謝是有禮貌的。"
  },
  {
    word: "brave",
    translation: "勇敢的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 8,
    sentence: "The brave fireman saved the family from the fire.",
    sentenceTranslation: "勇敢的消防員從大火中救出了這家人。"
  },
  {
    word: "successful",
    translation: "順利的/成功的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 9,
    sentence: "The project was highly successful, bringing in more clients.",
    sentenceTranslation: "這個專案非常成功，帶來了更多客戶。"
  },
  {
    word: "climate",
    translation: "氣候",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 9,
    sentence: "Global warming causes extreme climate changes.",
    sentenceTranslation: "全球暖化導致了極端的氣候變遷。"
  },
  {
    word: "island",
    translation: "島嶼",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 8,
    sentence: "Taiwan is a beautiful island in East Asia.",
    sentenceTranslation: "台灣是東亞的一座美麗島嶼。"
  },
  {
    word: "supermarket",
    translation: "超級市場",
    partOfSpeech: "n.",
    category: "places_travel",
    level: 7,
    sentence: "We buy fresh meat and fruits in the supermarket.",
    sentenceTranslation: "我們在超市購買新鮮的肉類與水果。"
  },
  {
    word: "convenient",
    translation: "便利的",
    partOfSpeech: "adj.",
    category: "actions_feelings",
    level: 9,
    sentence: "Online shopping makes buying goods much more convenient.",
    sentenceTranslation: "線上購物讓購買商品變得更加便利。"
  },
  {
    word: "culture",
    translation: "文化",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 9,
    sentence: "Visiting museums is a good way to learn about local culture.",
    sentenceTranslation: "參觀博物館是學習當地文化的好方法。"
  },
  {
    word: "celebrate",
    translation: "慶祝",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 8,
    sentence: "They held a party to celebrate their wedding anniversary.",
    sentenceTranslation: "他們舉辦了派對來慶祝他們的結婚紀念日。"
  },
  {
    word: "festival",
    translation: "節日/慶典",
    partOfSpeech: "n.",
    category: "time_numbers",
    level: 8,
    sentence: "The Lantern Festival marks the end of Lunar New Year.",
    sentenceTranslation: "元宵節標誌著農曆新年的結束。"
  },
  {
    word: "invite",
    translation: "邀請",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 8,
    sentence: "They want to invite us to their birthday dinner.",
    sentenceTranslation: "他們想要邀請我們參加他們的生日晚餐。"
  },
  {
    word: "message",
    translation: "訊息",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 7,
    sentence: "Please leave a message if I don't answer the phone.",
    sentenceTranslation: "如果我沒接電話，請留下一條訊息。"
  },
  {
    word: "internet",
    translation: "網際網路",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 8,
    sentence: "We can easily access the internet using mobile phones.",
    sentenceTranslation: "我們可以使用手機輕易地連上網際網路。"
  },
  {
    word: "information",
    translation: "資訊/消息",
    partOfSpeech: "n.",
    category: "school_jobs",
    level: 9,
    sentence: "The internet provides a massive amount of information.",
    sentenceTranslation: "網際網路提供了海量的資訊。"
  },
  {
    word: "program",
    translation: "節目/程式",
    partOfSpeech: "n./v.",
    category: "school_jobs",
    level: 8,
    sentence: "My favorite television program was canceled last week.",
    sentenceTranslation: "我最喜歡的電視節目上週被取消了。"
  },
  {
    word: "digital",
    translation: "數位的",
    partOfSpeech: "adj.",
    category: "school_jobs",
    level: 9,
    sentence: "We are living in a digital age.",
    sentenceTranslation: "我們正生活在數位時代。"
  },
  {
    word: "energy",
    translation: "能量/精力",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 9,
    sentence: "Solar panels convert sunlight into green energy.",
    sentenceTranslation: "太陽能板將陽光轉化為綠色能源。"
  },
  {
    word: "resource",
    translation: "資源",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 9,
    sentence: "Water is one of the most valuable resources on Earth.",
    sentenceTranslation: "水是地球上最珍貴的資源之一。"
  },
  {
    word: "reduce",
    translation: "減少",
    partOfSpeech: "v.",
    category: "actions_feelings",
    level: 9,
    sentence: "We must reduce our waste to save the environment.",
    sentenceTranslation: "我們必須減少垃圾量以拯救環境。"
  },
  {
    word: "recycle",
    translation: "資源回收",
    partOfSpeech: "v.",
    category: "animals_nature",
    level: 8,
    sentence: "Please recycle plastic bottles and aluminum cans.",
    sentenceTranslation: "請回收塑膠瓶和鋁罐。"
  },
  {
    word: "trash",
    translation: "垃圾",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 7,
    sentence: "Never throw trash on the ground.",
    sentenceTranslation: "絕不要把垃圾扔在地上。"
  },
  {
    word: "pollution",
    translation: "污染物/污染",
    partOfSpeech: "n.",
    category: "animals_nature",
    level: 9,
    sentence: "We must take action to stop ocean pollution.",
    sentenceTranslation: "我們必須採取行動阻止海洋污染。"
  }
];
// 匯出給 app.js 讀取
if (typeof module !== "undefined" && module.exports) {
  module.exports = VOCABULARY;
}
