// 你的兩週旅行。trip.html 每 1.5 秒讀一次這個檔案，存檔後頁面會自己更新。
// 格式寫在 README.md。「window.ITINERARY =」後面必須是一個 JSON 物件（鍵名加雙引號、最後一項後面不加逗號）。
// 起步行程：瀨戶內海一圈。金額是估計，不是報價；經緯度是我們自己估的近似值。
window.ITINERARY = {
  "title": "我的兩週瀨戶內海之旅",
  "country": "JP",
  "start_date": "2027-05-12",
  "length_days": 14,
  "rates_to_twd": {
    "JPY": 0.2045,
    "KRW": 0.0249,
    "TWD": 1
  },
  "rates_date": "2026-12-15",
  "days": [
    {
      "day": 1,
      "base": "高松",
      "stay": {
        "name": "高松市區",
        "lat": 34.34,
        "lng": 134.05,
        "cost": 7000,
        "currency": "JPY"
      },
      "items": [
        {
          "start": "14:30",
          "end": "18:05",
          "kind": "transit",
          "name": "飛機：桃園機場 → 高松機場",
          "lat": 34.2142,
          "lng": 134.0156,
          "cost": 8000,
          "currency": "TWD",
          "walk_km": 0.5,
          "wikivoyage": "Takamatsu",
          "note": "時間參考華航 CI178 過去的班表；2027 年 5 月的班表和票價要再查。"
        },
        {
          "start": "18:50",
          "end": "19:35",
          "kind": "transit",
          "name": "利木津巴士：高松機場 → 高松站",
          "lat": 34.3506,
          "lng": 134.0467,
          "cost": 1000,
          "currency": "JPY",
          "walk_km": 0.3,
          "note": "時間是估的，出發前查配合航班的班次。"
        },
        {
          "start": "20:00",
          "end": "21:00",
          "kind": "food",
          "name": "高松商店街晚餐：骨付鳥（帶骨烤雞腿）",
          "lat": 34.3455,
          "lng": 134.0485,
          "cost": 2000,
          "currency": "JPY",
          "walk_km": 1.2,
          "wikivoyage": "Takamatsu"
        }
      ]
    },
    {
      "day": 2,
      "base": "直島",
      "stay": {
        "name": "直島",
        "lat": 34.46,
        "lng": 133.99,
        "cost": 8000,
        "currency": "JPY"
      },
      "items": [
        {
          "start": "10:14",
          "end": "11:04",
          "kind": "transit",
          "name": "渡輪：高松港 → 直島宮浦港",
          "lat": 34.457,
          "lng": 133.9741,
          "cost": 680,
          "currency": "JPY",
          "walk_km": 0.8,
          "note": "時間和票價是估的；一天只有幾班，出發前查四國汽船最新時刻表。"
        },
        {
          "start": "11:20",
          "end": "11:35",
          "kind": "transit",
          "name": "町營巴士：宮浦港 → 本村",
          "lat": 34.4583,
          "lng": 134.002,
          "cost": 200,
          "currency": "JPY",
          "walk_km": 0.2
        },
        {
          "start": "11:50",
          "end": "12:45",
          "kind": "food",
          "name": "本村老屋午餐",
          "lat": 34.4583,
          "lng": 134.002,
          "cost": 1500,
          "currency": "JPY",
          "walk_km": 0.5
        },
        {
          "start": "13:00",
          "end": "14:15",
          "kind": "sight",
          "name": "家計畫（本村老街）",
          "lat": 34.4587,
          "lng": 134.003,
          "cost": 1050,
          "currency": "JPY",
          "walk_km": 2.0,
          "wikivoyage": "Naoshima",
          "note": "週一休館，所以排在星期日。"
        },
        {
          "start": "14:25",
          "end": "14:45",
          "kind": "transit",
          "name": "巴士：本村 → 地中美術館",
          "lat": 34.4499,
          "lng": 133.9867,
          "cost": 200,
          "currency": "JPY",
          "walk_km": 0.5,
          "note": "可能要在つつじ荘轉車，出發前查班次。"
        },
        {
          "start": "15:00",
          "end": "16:45",
          "kind": "sight",
          "name": "地中美術館",
          "lat": 34.4499,
          "lng": 133.9867,
          "cost": 2700,
          "currency": "JPY",
          "walk_km": 1.5,
          "wikivoyage": "Naoshima",
          "note": "要先上網預約 15:00 的時段；最終入館 16:00，週一休館。"
        },
        {
          "start": "16:55",
          "end": "17:20",
          "kind": "transit",
          "name": "巴士：地中美術館 → 宮浦港",
          "lat": 34.457,
          "lng": 133.9741,
          "cost": 200,
          "currency": "JPY",
          "walk_km": 0.3,
          "note": "出發前查末班車時間。"
        },
        {
          "start": "17:35",
          "end": "18:15",
          "kind": "sight",
          "name": "草間彌生《紅南瓜》（宮浦港）",
          "lat": 34.456,
          "lng": 133.9738,
          "cost": 0,
          "currency": "JPY",
          "walk_km": 0.8,
          "wikivoyage": "Naoshima"
        }
      ]
    },
    {
      "day": 3,
      "base": "倉敷",
      "stay": {
        "name": "倉敷市區",
        "lat": 34.59,
        "lng": 133.77,
        "cost": 8000,
        "currency": "JPY"
      },
      "items": [
        {
          "start": "09:30",
          "end": "09:45",
          "kind": "transit",
          "name": "町營巴士：宮浦港 → つつじ荘",
          "lat": 34.4465,
          "lng": 133.997,
          "cost": 200,
          "currency": "JPY",
          "walk_km": 0.3
        },
        {
          "start": "10:10",
          "end": "11:30",
          "kind": "sight",
          "name": "倍樂生之家美術館",
          "lat": 34.4478,
          "lng": 133.9925,
          "cost": 1300,
          "currency": "JPY",
          "walk_km": 1.8,
          "wikivoyage": "Naoshima",
          "note": "全年無休，星期一也能看；票價是估的，要再查。"
        },
        {
          "start": "11:55",
          "end": "12:10",
          "kind": "transit",
          "name": "町營巴士：つつじ荘 → 宮浦港",
          "lat": 34.457,
          "lng": 133.9741,
          "cost": 200,
          "currency": "JPY",
          "walk_km": 1.0
        },
        {
          "start": "12:25",
          "end": "13:15",
          "kind": "food",
          "name": "宮浦港午餐：在地魚料理（選熟食）",
          "lat": 34.458,
          "lng": 133.975,
          "cost": 1500,
          "currency": "JPY",
          "walk_km": 0.3,
          "note": "不吃生魚：點煮魚、烤魚或炸魚定食。"
        },
        {
          "start": "13:30",
          "end": "13:50",
          "kind": "transit",
          "name": "渡輪：直島宮浦港 → 宇野港",
          "lat": 34.4925,
          "lng": 133.9535,
          "cost": 370,
          "currency": "JPY",
          "walk_km": 0.4,
          "note": "時間是估的，出發前查四國汽船時刻表。"
        },
        {
          "start": "14:20",
          "end": "15:30",
          "kind": "transit",
          "name": "JR：宇野站 → 倉敷站（茶屋町、岡山方向轉車）",
          "lat": 34.602,
          "lng": 133.7658,
          "cost": 800,
          "currency": "JPY",
          "walk_km": 0.5,
          "note": "時間和票價是估的，轉車班次要再查。"
        },
        {
          "start": "15:55",
          "end": "17:25",
          "kind": "sight",
          "name": "倉敷美觀地區老街散步",
          "lat": 34.596,
          "lng": 133.7717,
          "cost": 0,
          "currency": "JPY",
          "walk_km": 2.5,
          "wikivoyage": "Kurashiki"
        },
        {
          "start": "17:45",
          "end": "18:45",
          "kind": "food",
          "name": "倉敷老街晚餐：町家裡的在地料理",
          "lat": 34.5965,
          "lng": 133.7725,
          "cost": 2000,
          "currency": "JPY",
          "walk_km": 0.8,
          "wikivoyage": "Kurashiki",
          "note": "星期一有些店公休，先訂位；請店家不要出生魚。"
        }
      ]
    },
    {
      "day": 4,
      "base": "尾道",
      "stay": {
        "name": "尾道市區",
        "lat": 34.41,
        "lng": 133.2,
        "cost": 7500,
        "currency": "JPY"
      },
      "items": [
        {
          "start": "10:00",
          "end": "12:00",
          "kind": "sight",
          "name": "大原美術館",
          "lat": 34.5962,
          "lng": 133.7706,
          "cost": 2000,
          "currency": "JPY",
          "walk_km": 1.5,
          "wikivoyage": "Kurashiki",
          "note": "原則上週一休館，所以排在星期二。"
        },
        {
          "start": "12:15",
          "end": "13:10",
          "kind": "food",
          "name": "倉敷老街午餐",
          "lat": 34.5955,
          "lng": 133.7725,
          "cost": 1500,
          "currency": "JPY",
          "walk_km": 0.4
        },
        {
          "start": "13:50",
          "end": "15:05",
          "kind": "transit",
          "name": "JR 山陽本線：倉敷站 → 尾道站",
          "lat": 34.4048,
          "lng": 133.1932,
          "cost": 1340,
          "currency": "JPY",
          "walk_km": 1.2,
          "note": "時間和票價是估的，出發前再查。"
        },
        {
          "start": "15:35",
          "end": "17:15",
          "kind": "sight",
          "name": "尾道坡道老街、貓之細道、千光寺",
          "lat": 34.4107,
          "lng": 133.199,
          "cost": 0,
          "currency": "JPY",
          "walk_km": 3.0,
          "wikivoyage": "Onomichi",
          "note": "坡道和階梯多，穿好走的鞋。"
        },
        {
          "start": "17:40",
          "end": "18:30",
          "kind": "food",
          "name": "尾道拉麵（本通商店街）",
          "lat": 34.406,
          "lng": 133.1985,
          "cost": 1000,
          "currency": "JPY",
          "walk_km": 1.2,
          "wikivoyage": "Onomichi",
          "note": "有些拉麵店賣完就提早關門，先查好營業時間。"
        }
      ]
    },
    {
      "day": 5,
      "base": "松山",
      "stay": {
        "name": "松山市區",
        "lat": 33.84,
        "lng": 132.76,
        "cost": 7000,
        "currency": "JPY"
      },
      "items": [
        {
          "start": "10:30",
          "end": "11:15",
          "kind": "transit",
          "name": "客船：尾道站前 → 生口島瀨戶田港",
          "lat": 34.305,
          "lng": 133.0865,
          "cost": 1300,
          "currency": "JPY",
          "walk_km": 0.5,
          "note": "沿路看島波海道的島和橋。時間是估的，票價是 2023 年的資料，出發前查瀨戶內 Cruising 時刻表。"
        },
        {
          "start": "11:35",
          "end": "12:35",
          "kind": "food",
          "name": "章魚飯午餐：お食事処 ちどり（耕三寺門前）",
          "lat": 34.3055,
          "lng": 133.0895,
          "cost": 1700,
          "currency": "JPY",
          "walk_km": 0.6,
          "note": "章魚飯是煮熟的。查到的午餐時間 11:00–15:00，週二和第 2 個週一公休。"
        },
        {
          "start": "12:50",
          "end": "14:15",
          "kind": "sight",
          "name": "耕三寺博物館、大理石庭園「未來心之丘」",
          "lat": 34.3057,
          "lng": 133.0905,
          "cost": 1800,
          "currency": "JPY",
          "walk_km": 1.3,
          "note": "查到的開放時間 9:00–17:00，無休。"
        },
        {
          "start": "14:30",
          "end": "15:40",
          "kind": "sight",
          "name": "潮待商店街、向上寺三重塔（看瀨戶內海）",
          "lat": 34.3085,
          "lng": 133.0885,
          "cost": 400,
          "currency": "JPY",
          "walk_km": 1.6,
          "note": "費用是檸檬點心的估價。上向上寺要爬坡。"
        },
        {
          "start": "15:55",
          "end": "16:10",
          "kind": "transit",
          "name": "計程車：瀨戶田 → 瀨戶田巴士站（高速道路）",
          "lat": 34.29,
          "lng": 133.095,
          "cost": 1500,
          "currency": "JPY",
          "walk_km": 0.1,
          "note": "巴士站位置和車資是估的；要先預約計程車。"
        },
        {
          "start": "16:30",
          "end": "17:20",
          "kind": "transit",
          "name": "高速巴士「島波 Liner」：瀨戶田 → 今治站",
          "lat": 34.064,
          "lng": 132.9937,
          "cost": 1500,
          "currency": "JPY",
          "walk_km": 0.2,
          "note": "班次少，時間和票價是估的；先確認這班車再排前面的行程。"
        },
        {
          "start": "17:50",
          "end": "18:30",
          "kind": "transit",
          "name": "JR 特急：今治站 → 松山站",
          "lat": 33.8403,
          "lng": 132.7515,
          "cost": 1800,
          "currency": "JPY",
          "walk_km": 0.3,
          "note": "時間和票價是估的。"
        },
        {
          "start": "19:15",
          "end": "20:15",
          "kind": "food",
          "name": "松山大街道晚餐：鍋燒烏龍麵",
          "lat": 33.839,
          "lng": 132.77,
          "cost": 1000,
          "currency": "JPY",
          "walk_km": 0.8,
          "wikivoyage": "Matsuyama",
          "note": "有些鍋燒烏龍麵老店只賣到下午，先查晚上有開的店。"
        }
      ]
    },
    {
      "day": 6,
      "base": "松山",
      "stay": {
        "name": "松山市區",
        "lat": 33.84,
        "lng": 132.76,
        "cost": 7000,
        "currency": "JPY"
      },
      "items": [
        {
          "start": "10:00",
          "end": "12:15",
          "kind": "sight",
          "name": "松山城天守、城山綠地",
          "lat": 33.8456,
          "lng": 132.7656,
          "cost": 1040,
          "currency": "JPY",
          "walk_km": 2.8,
          "wikivoyage": "Matsuyama",
          "note": "費用含天守 520 和纜車來回 520 日圓，要再查最新票價。"
        },
        {
          "start": "12:40",
          "end": "13:45",
          "kind": "food",
          "name": "松山鯛魚飯（炊煮）：鯛めしや 空と海BlueBlue",
          "lat": 33.84,
          "lng": 132.7715,
          "cost": 1800,
          "currency": "JPY",
          "walk_km": 0.7,
          "note": "不吃生魚：點「松山鯛めし」，不要點「宇和島鯛めし」或雙拼（有生魚片和生蛋）。價格是估的。"
        },
        {
          "start": "14:15",
          "end": "14:40",
          "kind": "transit",
          "name": "路面電車：大街道 → 道後溫泉",
          "lat": 33.8503,
          "lng": 132.7852,
          "cost": 230,
          "currency": "JPY",
          "walk_km": 0.3,
          "note": "票價是估的。"
        },
        {
          "start": "15:00",
          "end": "16:30",
          "kind": "sight",
          "name": "道後溫泉本館（神之湯）",
          "lat": 33.852,
          "lng": 132.7864,
          "cost": 700,
          "currency": "JPY",
          "walk_km": 0.6,
          "wikivoyage": "Matsuyama",
          "note": "國家重要文化財，2024 年 7 月全館重新開放。毛巾自備或現場租。"
        },
        {
          "start": "17:15",
          "end": "18:20",
          "kind": "food",
          "name": "道後商店街晚餐：炸魚漿餅（じゃこ天）和熟食鄉土料理",
          "lat": 33.8512,
          "lng": 132.7858,
          "cost": 2000,
          "currency": "JPY",
          "walk_km": 0.8,
          "note": "點餐時說不吃生魚。"
        },
        {
          "start": "18:40",
          "end": "19:05",
          "kind": "transit",
          "name": "路面電車：道後溫泉 → 大街道",
          "lat": 33.8395,
          "lng": 132.769,
          "cost": 230,
          "currency": "JPY",
          "walk_km": 0.4,
          "note": "票價是估的。"
        }
      ]
    },
    {
      "day": 7,
      "base": "松山",
      "stay": {
        "name": "松山市區",
        "lat": 33.84,
        "lng": 132.76,
        "cost": 7000,
        "currency": "JPY"
      },
      "items": [
        {
          "start": "10:15",
          "end": "10:45",
          "kind": "transit",
          "name": "JR 特急「宇和海」：松山站 → 內子站",
          "lat": 33.5486,
          "lng": 132.646,
          "cost": 1500,
          "currency": "JPY",
          "walk_km": 0.5,
          "note": "時間和票價是估的；有些班次不停內子，要再查。"
        },
        {
          "start": "11:10",
          "end": "12:30",
          "kind": "sight",
          "name": "內子八日市護國老街",
          "lat": 33.5555,
          "lng": 132.653,
          "cost": 0,
          "currency": "JPY",
          "walk_km": 2.2,
          "note": "江戶後期到明治靠木蠟興起的老街，約 600 公尺。內子座整修到 2029 年春天，所以沒有排。"
        },
        {
          "start": "12:45",
          "end": "13:45",
          "kind": "food",
          "name": "內子老街午餐：蕎麥麵",
          "lat": 33.555,
          "lng": 132.6525,
          "cost": 1300,
          "currency": "JPY",
          "walk_km": 0.4,
          "note": "還沒選定店家，先查週五有開的店。順便買晚上吃的便當。"
        },
        {
          "start": "14:00",
          "end": "14:50",
          "kind": "sight",
          "name": "木蠟資料館上芳我邸",
          "lat": 33.5565,
          "lng": 132.6535,
          "cost": 500,
          "currency": "JPY",
          "walk_km": 0.6,
          "note": "查到的開放時間 9:00–16:30，只有年末年初休館。"
        },
        {
          "start": "15:25",
          "end": "17:08",
          "kind": "transit",
          "name": "JR：內子站 → 伊予大洲站（轉車）→ 下灘站",
          "lat": 33.655,
          "lng": 132.5893,
          "cost": 1000,
          "currency": "JPY",
          "walk_km": 1.4,
          "note": "17:08 是 2026 年 7 月時刻表裡下灘站往松山的發車時間；從內子出發和轉車的時間、票價是估的。"
        },
        {
          "start": "17:20",
          "end": "19:20",
          "kind": "sight",
          "name": "下灘站看海和夕陽（帶便當）",
          "lat": 33.655,
          "lng": 132.5893,
          "cost": 1000,
          "currency": "JPY",
          "walk_km": 1.0,
          "note": "費用是便當。車站附近店少；下雨或陰天就早點回松山。"
        },
        {
          "start": "19:38",
          "end": "20:40",
          "kind": "transit",
          "name": "JR 普通車：下灘站 → 松山站",
          "lat": 33.8403,
          "lng": 132.7515,
          "cost": 700,
          "currency": "JPY",
          "walk_km": 0.9,
          "note": "不要錯過這班：下一班 21:40 只到伊予市。這是 2026 年 7 月的時刻表，2027 年 3 月改點後要再查。"
        }
      ]
    }
  ]
};
