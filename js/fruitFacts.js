// 蔬果科普資料：名稱需與抽選池的 name 相同。
const FRUIT_FACTS = {
  蘋果: {
    english: "APPLE",
    image: "apple",
    nutrition: "含有膳食纖維、果膠及維生素 C，吃蘋果有美白效果喔！",
    trivia: "蘋果中有25％的空氣，這就是它們能夠浮在水上的原因。",
  },
  奇異果: {
    english: "KIWI",
    image: "kiwi",
    nutrition: "富含維生素 C，並含有膳食纖維與鉀。",
    trivia: "奇異果放在室溫會慢慢成熟，和蘋果放在一起更容易變軟。",
  },
  西瓜: {
    english: "WATERMELON",
    image: "watermelon",
    nutrition: "水分充足，並含有茄紅素與維生素 A 的前驅物。",
    trivia: "未採摘的西瓜在田間生長時，會自動調整方向，讓帶條紋的一面朝向太陽",
  },

  // ---------- 以下為之後要加入的蔬果（插圖放 img/facts-英文名.svg） ----------
  榴槤: {
    english: "DURIAN",
    image: "durian",
    nutrition: "熱量比一般水果高，含有膳食纖維、鉀與維生素 B 群。",
    trivia: "榴槤味道太強烈，新加坡的捷運和許多飯店都禁止帶榴槤進去！",
  },
  鳳梨: {
    english: "PINEAPPLE",
    image: "pineapple",
    nutrition: "富含維生素 C 與錳，還有能分解蛋白質的鳳梨酵素。",
    trivia: "吃鳳梨覺得嘴巴刺刺的，是因為鳳梨酵素正在分解你嘴裡的蛋白質。",
  },
  大頭菜: {
    english: "KOHLRABI",
    image: "kohlrabi",
    nutrition: "熱量很低，富含維生素 C 與膳食纖維，口感清脆。",
    trivia: "大頭菜圓滾滾的部分其實是膨大的莖，不是根喔！",
  },
  玉米: {
    english: "CORN",
    image: "corn",
    nutrition: "含有膳食纖維與維生素 B 群，黃玉米還有護眼的葉黃素。",
    trivia: "每一根玉米鬚都連著一顆玉米粒，有幾根鬚就有機會長出幾顆粒。",
  },
  芒果: {
    english: "MANGO",
    image: "mango",
    nutrition: "富含維生素 C，以及可在體內轉成維生素 A 的 β-胡蘿蔔素。",
    trivia: "芒果和腰果、漆樹是親戚，所以有些人碰到芒果皮會皮膚發癢。",
  },
  高麗菜: {
    english: "CABBAGE",
    image: "cabbage",
    nutrition: "富含維生素 C、維生素 K 與膳食纖維，熱量很低。",
    trivia: "高麗菜、花椰菜、青花菜和大頭菜，其實都是同一種植物培育出來的。",
  },
  洋蔥: {
    english: "ONION",
    image: "onion",
    nutrition: "含有膳食纖維、維生素 C，以及槲皮素等植化素。",
    trivia: "切洋蔥會流淚，是因為切開時會釋放刺激眼睛的氣體，先冰過再切會好一點。",
  },
  蘿蔔: {
    english: "DAIKON",
    image: "daikon",
    nutrition: "水分多、熱量低，含有維生素 C 與幫助消化的酵素。",
    trivia: "蘿蔔靠近葉子的上段比較甜，尾端比較辣，可以依照料理挑部位用。",
  },
  大蔥: {
    english: "WELSH ONION",
    image: "welsh-onion",
    nutrition: "含有維生素 C、維生素 K，以及帶來辛香味的含硫化合物。",
    trivia: "大蔥的蔥白會這麼長，是因為農夫一邊種一邊培土，讓它照不到陽光。",
  },
  蓮藕: {
    english: "LOTUS ROOT",
    image: "lotus-root",
    nutrition: "富含膳食纖維、維生素 C 與鉀，煮熟後口感鬆軟。",
    trivia: "蓮藕的孔洞是輸送空氣的通道，讓埋在泥巴裡的它也能呼吸。",
  },
  番茄: {
    english: "TOMATO",
    image: "tomato",
    nutrition: "含有茄紅素、維生素 C 與鉀，煮熟後茄紅素更容易吸收。",
    trivia: "美國曾為了番茄是水果還是蔬菜鬧上最高法院，最後判定它算蔬菜。",
  },
  茄子: {
    english: "EGGPLANT",
    image: "eggplant",
    nutrition: "熱量低、含膳食纖維，紫色外皮還有花青素。",
    trivia: "英文叫 eggplant，是因為早期歐洲人看到的品種是白色、像雞蛋的形狀。",
  },
  檸檬: {
    english: "LEMON",
    image: "lemon",
    nutrition: "富含維生素 C，還有讓它酸溜溜的檸檬酸。",
    trivia: "在檸檬上插銅片和鋅片，就能做成一顆會發電的水果電池！",
  },
  青椒: {
    english: "GREEN PEPPER",
    image: "green-pepper",
    nutrition: "維生素 C 含量很高，比許多水果還要多，也含有膳食纖維。",
    trivia: "青椒其實是還沒成熟的甜椒，繼續長下去就會慢慢變紅或變黃。",
  },
};

// 單字不成行：把句尾最後兩個字（連同標點）綁在一起不換行，
// 這樣最後一行至少會有兩個字，不會只剩一個字或一個標點。
const PUNCTUATION = /[，。、！？：；」』）…～!?.,:;)\s]/;
function setTextNoOrphan(element, text) {
  const chars = Array.from(text);
  let cut = chars.length;
  while (cut > 0 && PUNCTUATION.test(chars[cut - 1])) cut--;
  cut = Math.max(0, cut - 2);
  element.textContent = chars.slice(0, cut).join("");
  const tail = document.createElement("span");
  tail.style.whiteSpace = "nowrap";
  tail.textContent = chars.slice(cut).join("");
  element.append(tail);
}

export function createFruitFacts(onReplay, onSeeMore) {
  const get = (id) => document.getElementById(id);
  const score = get("resultScorePanel");
  const panel = get("fruitFactsPanel");
  const replay = get("replayCenter");
  const next = get("btnFactsNext");
  let fruits = [],
    index = 0,
    timer = null;
  // 每次離開結算畫面清除計時器及隱藏卡片。
  function reset() {
    clearTimeout(timer);
    fruits = [];
    index = 0;
    panel.hidden = true;
    panel.inert = true;
    panel.classList.remove("is-revealed", "facts-leaving");
    replay.hidden = true;
    replay.inert = true;
    next.disabled = false;
    score.classList.remove("facts-score-hidden");
    score.inert = true;
  }
  // 依實際抽選順序更新文字與向量插圖，不重新抽選。
  function render() {
    const fruit = fruits[index];
    const facts = FRUIT_FACTS[fruit.name];
    get("factsPage").textContent =
      `${String(index + 1).padStart(2, "0")} / ${String(fruits.length).padStart(2, "0")}`;
    get("factsName").textContent = fruit.name;
    get("factsEnglish").textContent = facts?.english ?? "";
    const image = get("factsImage");
    image.hidden = !facts;
    // 還沒放插圖的蔬果：圖片載入失敗就先隱藏
    image.onerror = () => {
      image.hidden = true;
    };
    if (facts) image.src = `img/facts-${facts.image}.svg`;
    else image.removeAttribute("src");
    image.alt = `${fruit.name}剖面插圖`;
    setTextNoOrphan(
      get("factsNutrition"),
      facts?.nutrition ?? "營養資料尚未建立。",
    );
    setTextNoOrphan(
      get("factsTrivia"),
      facts?.trivia ?? "科普內容尚未建立。",
    );
    [...get("factsDots").children].forEach((dot, i) => {
      dot.hidden = i >= fruits.length;
      dot.classList.toggle("is-current", i === index);
    });
  }
  function start(pickedFruits) {
    if (!pickedFruits.length || !panel.hidden || !replay.hidden) return;
    fruits = pickedFruits.slice();
    index = 0;
    score.inert = true;
    score.classList.add("facts-score-hidden");
    render();
    panel.hidden = false;
    panel.inert = false;
    panel.classList.add("is-revealed");
    next.focus({ preventScroll: true });
  }
  next.addEventListener("click", () => {
    if (panel.inert || next.disabled) return;
    if (index + 1 < fruits.length) {
      index++;
      render();
      return;
    }
    // 最後一頁淡出後，保留裝盤背景，獨立顯示置中按鈕。
    next.disabled = true;
    panel.inert = true;
    panel.classList.add("facts-leaving");
    timer = setTimeout(() => {
      panel.hidden = true;
      panel.classList.remove("is-revealed", "facts-leaving");
      replay.hidden = false;
      replay.inert = false;
      get("btnPlayAgain").focus({ preventScroll: true });
    }, 300);
  });
  get("btnPlayAgain").addEventListener("click", onReplay);
  get("btnReplayMore").addEventListener("click", onSeeMore);
  return { start, reset };
}
