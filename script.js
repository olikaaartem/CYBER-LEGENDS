const app = document.getElementById("app");

/* =====================================================
   CYBER LEGENDS
   Таємниця П'яти Кристалів
===================================================== */

 
/* =====================================================
   КАРТИНКИ
===================================================== */

const ASSETS = {

  /* ФОНИ */

  start: "fon/fon_start.png",
  map: "fon/NEW_FON_KARTA_2.png",
  heroSelect: "fon/fon_vubir_heroiv.png",

  level1: "fon/fon_book.png",
  level2: "fon/fon_forest.png",
  level3: "fon/fon_ozero.png",
  level4: "fon/fon_kajjian.png",
  level5: "fon/airo-main-bg.png",

  citadel: "fon/Fon_mordor_1.png",
  citadelFinal: "fon/citadel-final-bg.png",
  citadelBarrier: "fon/citadel-barrier.png",
  citadelMask: "fon/citadel-mask.png",
  citadelMaskBroken: "fon/citadel-mask-broken.png",
  citadelVictory: "fon/citadel-victory-bg.png",
  citadelAftercredits: "fon/citadel-aftercredits-bg.png",

  /* =====================================================
     МІНІІГРИ — РІВЕНЬ 1 / ТОТУС
  ===================================================== */

  safeBuilderBg: "fon/fon_safe_builder.png",
  safeBuilderSafe: "artefaktu/safe_builder.png",
  weakHunterBg: "fon/weak-password-hunter-bg.png",
  keyManagerBg: "fon/key-manager-bg.png",
  syncKeyBg: "fon/sync-key-bg.png",


  /* =====================================================
     МІНІІГРИ — РІВЕНЬ 2 / ФОКСІТА
  ===================================================== */

  foxitaGame1Bg: "foxx/foxita-game1-bg.png",
  foxitaGame2Bg: "foxx/foxita-game2-bg.png",
  foxitaGame3Bg: "foxx/foxita-game3-bg.png",
  foxitaGame4Bg: "foxx/foxita-game4-bg.png",

  foxitaPhone: "foxx/foxita-phone.png",




   
  /* ЛОГО */

  logo: "artefaktu/logo_game.png",

  /* =====================================================
     МІНІІГРИ — РІВЕНЬ 3 / НЕРЕУС
  ===================================================== */

  nereusGame1Bg: "Nereys/nereus-game1-bg.png",
  nereusGame2Bg: "Nereys/nereus-game2-bg.png",
  nereusGame3Bg: "Nereys/nereus-game3-bg.png",
  nereusGame4Bg: "Nereys/nereus-game4-bg.png",

  /* АРТЕФАКТИ НАСТАВНИКІВ */

  artifactBook: "artefaktu/artefakt_knuga.png",
  artifactMagnifier: "artefaktu/artefakt_lupa.png",
  artifactMirror: "artefaktu/artefakt_dzerkalo.png",
  artifactSphere: "artefaktu/artefakt_sfera.png",
  artifactSword: "artefaktu/artefakt_mech.png",
  artifactAiro: "artefaktu/artifact_airo_cybercompass.png",

  /* ГЕРОЇ */

  boy: "geroi/boy.png",
  girl: "geroi/diva.png",

  raifik: "geroi/raif.png",
  mordor: "geroi/mordor.png",

  /* НАСТАВНИКИ */

  totus: "geroi/nastavnuk_sova.png",
  foxita: "geroi/nastavnuk_fox.png",
  nereus: "geroi/nastavnuk_som.png",
  anubisa: "geroi/nastavnuk_kajjann.png",
  tifon: "geroi/nastavnuk_drakon.png",
  airo: "geroi/airo.png",
   
 /* ПРОВІДНИК КІБЕРКОРОЛІВСТВА */

kodus: "geroi/did_kodys_new.png",

  /* МЕДАЛЬЙОНИ */

  medalTotus: "artefaktu/medaliony_1.png",
  medalFoxita: "artefaktu/medaliony_2.png",
  medalNereus: "artefaktu/medaliony_3.png",
  medalAnubisa: "artefaktu/medaliony_4.png",
  medalAiro: "artefaktu/medaliony_6.png",
  medalMordor: "artefaktu/maska_medaliony.png",

  /* КРИСТАЛИ */

  yellowOff: "artefaktu/yellow_kristal_1.png",
  yellowOn: "artefaktu/yellow_kristal_2.png",

  greenOff: "artefaktu/green_kristal_1.png",
  greenOn: "artefaktu/green_kristal_2.png",

  blueOff: "artefaktu/blue_kristal_1.png",
  blueOn: "artefaktu/blue_kristal_2.png",

  pinkOff: "artefaktu/pink_kristal_1.png",
  pinkOn: "artefaktu/pink_kristal_2.png",

  redOff: "artefaktu/red_kristal_1.png",
  redOn: "artefaktu/red_kristal_2.png",

  purpleOff: "artefaktu/purple_kristal_1.png",
  purpleOn: "artefaktu/purple_kristal_2.png",



  // Кристали для карти Королівства

  mapYellowOff: "Kartka_nastavnuka/crystal-yellow-inactive.png",
  mapYellowOn: "Kartka_nastavnuka/crystal-yellow-active.png",

  mapGreenOff: "Kartka_nastavnuka/crystal-green-inactive.png",
  mapGreenOn: "Kartka_nastavnuka/crystal-green-active.png",

  mapBlueOff: "Kartka_nastavnuka/crystal-blue-inactive.png",
  mapBlueOn: "Kartka_nastavnuka/crystal-blue-active.png",

  mapPinkOff: "Kartka_nastavnuka/crystal-pink-inactive.png",
  mapPinkOn: "Kartka_nastavnuka/crystal-pink-active.png",

  mapRedOff: "Kartka_nastavnuka/crystal-red-inactive.png",
  mapRedOn: "Kartka_nastavnuka/crystal-red-active.png",



   
};


/* =====================================================
   ЗВУКИ
===================================================== */

const SOUNDS = {

  bg: new Audio("music/bg.mp3"),
  click: new Audio("music/click.mp3"),
  crystal: new Audio("music/crystal.mp3"),
  correct: new Audio("music/correct.mp3"),
  wrong: new Audio("music/wrong.mp3"),
  final: new Audio("music/final.mp3"),
  storm: new Audio("music/storm.mp3"),
     
 /* ОЗВУЧКА ВІЩУНА КОДУСА */
  kodusStart:new Audio("audio_kodys/did_kodys_start.m4a")
  /* new Audio("audio_kodys/did_kodys_1_level.mp3"),
  new Audio("audio_kodys/did_kodys_legenda_1.mp3"),
  new Audio("audio_kodys/did_kodys_stv_geroia.mp3") */
};


function playSound(name) {
  if(name==="correct"||name==="wrong") scheduleMentorReaction(name);
  const sound=SOUNDS[name];if(!sound)return;
  const channel=name==="bg"?"music":name==="kodusStart"?"kodus":"effects";
  if(!audioEnabled(channel))return;
  sound.volume=audioVolume(channel)*(name==="storm"?.55:1);
  sound.currentTime=0;
  try{sound.play()?.catch(()=>{});}catch(e){}
}


function startMusic() {
  SOUNDS.bg.loop=true;
  audioStarted=true;
  applySoundSettings();
  SOUNDS.storm.pause();
  SOUNDS.storm.currentTime=0;
}

/*===================
document.addEventListener(
  "click",
  startMusic,
  { once: true }
);
===============*/

/* =====================================================
   ВСТУП — ВІЩУН КОДУС
===================================================== */

let kodusIntroOpened = false;
let kodusIntroDelay = null;


/* =====================================================
   ТЕКСТ ВСТУПУ КОДУСА
===================================================== */

const KODUS_INTRO_TEXT = `
Вітаю, юний герою! Я – Віщун Кодус, і я буду твоїм провідником у цій пригоді.
Колись наше КіберКоролівство сяяло завдяки Великому Кристалу Безпеки. 
Шість Хранителів берегли його силу. 
Серед них був і Мордор. Наставник, який мав захищати мешканців від хаосу. 
Але жага знати всі таємниці світу та володіти всією владою отруїла його серце. 
Мордор вирішив підкорити Кристал собі!
Щоб урятувати світ, головний хранитель Райфик розділив Кристал на п’ять частин і довірив їх Наставникам: Тотусу, Фоксіті, Нереусу, Байті та Айро.»
Лютий Мордор викрав Райфика і зачинив у Цитаделі Хаосу, а Королівство заполонили фейки, пастки та віруси. 
Легенда каже, що це ТИ — наша остання надія! Звільнити Райфика може лише той, хто поверне сяйво всім Кристалам! 
Пройди випробування Наставників, об’єднай силу п'яти Кристалів та здолай Мордора!
`;


/* =====================================================
   ДРУКАРСЬКА МАШИНКА
===================================================== */
/* =====================================================
   КОДУС — ДРУК ТЕКСТУ + ПРОПУСТИТИ
===================================================== */

let kodusTypingTimer = null;
let kodusTypingElement = null;
let kodusTypingFullText = "";
let kodusTypingFinished = false;


/* =====================================================
   ДРУКАРСЬКА МАШИНКА КОДУСА
===================================================== */

function typeKodusText(element, text, speed = 35, onFinished = null) {

  /* Зупиняємо попередній друк, якщо він ще працював */
  if (kodusTypingTimer) {
    clearTimeout(kodusTypingTimer);
    kodusTypingTimer = null;
  }

  kodusTypingElement = element;
  kodusTypingFullText = text;
  kodusTypingFinished = false;

  element.innerHTML = "";

  let index = 0;


  function finishTyping() {

    kodusTypingFinished = true;
    kodusTypingTimer = null;

    if (typeof onFinished === "function") {
      onFinished();
    }
  }


  function typeNextCharacter() {

    if (index >= text.length) {
      finishTyping();
      return;
    }

    const character = text[index];

    if (character === "\n") {

      element.appendChild(
        document.createElement("br")
      );

    } else {

      element.append(
        document.createTextNode(character)
      );

    }

    index++;

    kodusTypingTimer = setTimeout(
      typeNextCharacter,
      speed
    );
  }


  typeNextCharacter();
}


/* =====================================================
   КОДУС — ПОКАЗАТИ ВЕСЬ ТЕКСТ ОДРАЗУ
===================================================== */

function showFullKodusText() {

  if (!kodusTypingElement) return;

  if (kodusTypingTimer) {
    clearTimeout(kodusTypingTimer);
    kodusTypingTimer = null;
  }

  kodusTypingElement.innerHTML = "";

  const lines = kodusTypingFullText.split("\n");

  lines.forEach((line, index) => {

    kodusTypingElement.append(
      document.createTextNode(line)
    );

    if (index < lines.length - 1) {
      kodusTypingElement.appendChild(
        document.createElement("br")
      );
    }

  });
kodusTypingElement.scrollTop = 0;

  kodusTypingFinished = true;
}



/* =====================================================
   ВІДКРИТИ ВСТУП КОДУСА
===================================================== */

function openKodusIntro() {

  if (kodusIntroOpened) return;

  kodusIntroOpened = true;


  /* ---------- ЗАТЕМНЕННЯ ---------- */

  const overlay =
    document.createElement("div");

  overlay.className =
    "kodus-intro-overlay";


  /* ---------- СЦЕНА ---------- */

  const scene =
    document.createElement("div");

  scene.className =
    "kodus-intro-scene";


  /* ---------- КОДУС ---------- */

  const kodus =
    document.createElement("img");

  kodus.className =
    "kodus-intro-character";

  kodus.src =
    ASSETS.kodus;

  kodus.alt =
    "Віщун Кодус";


  /* ---------- ДІАЛОГ ---------- */

  const dialogue =
    document.createElement("div");

  dialogue.className =
    "kodus-intro-dialogue";


  /* ---------- ІМ'Я ---------- */

  const name =
    document.createElement("div");

  name.className =
    "kodus-intro-name";

  name.textContent =
    "Віщун Кодус";


  /* ---------- ТЕКСТ ---------- */

  const text =
    document.createElement("div");

  text.className =
    "kodus-intro-text";


  /* ---------- КНОПКА ---------- */

  const button =
    document.createElement("button");

  button.className =
    "kodus-intro-button";

  button.textContent =
    "ДАЛІ";

  button.style.display =
    "none";

   /* =====================================================
   КНОПКА "ПРОПУСТИТИ"
===================================================== */

const skipButton =
  document.createElement("button");

skipButton.className =
  "kodus-intro-skip";

skipButton.textContent =
  "Пропустити";


skipButton.addEventListener(
  "click",
  () => {

    playSound("click");

    /* Зупиняємо відкладений старт, грозу та голос Кодуса. */
    clearTimeout(kodusIntroDelay);
    SOUNDS.storm.pause();
    SOUNDS.kodusStart.pause();
    SOUNDS.kodusStart.currentTime = 0;

    /* Зупиняємо друкарську машинку
       та показуємо весь текст */
    kodusTypingElement=text; kodusTypingFullText=KODUS_INTRO_TEXT;
    showFullKodusText();

    /* Ховаємо кнопку "Пропустити" */
    skipButton.style.display = "none";

    /* Показуємо кнопку "ДАЛІ" */
    button.style.display = "block";

    button.classList.add("show");
  }
);



  dialogue.appendChild(name);

  dialogue.appendChild(text);
   
  dialogue.appendChild(skipButton);

  dialogue.appendChild(button);


  scene.appendChild(kodus);

  scene.appendChild(dialogue);

  overlay.appendChild(scene);

  document.body.appendChild(overlay);


  /* =====================================================
     ЗАПУСК ОЗВУЧКИ
  ===================================================== */
/* =====================================================
   КОДУС — ГРОЗА → ГОЛОС → ДРУК ТЕКСТУ
===================================================== */

/* Поки гримить гроза —
   текст ще не починаємо друкувати */
text.innerHTML = "";


/* ---------- ЗАПУСК ГРОЗИ ---------- */

SOUNDS.storm.pause();
SOUNDS.storm.currentTime = 0;

SOUNDS.storm.loop = true;
SOUNDS.storm.volume = audioVolume("effects") * .55;
if(audioEnabled("effects")) SOUNDS.storm.play().catch(()=>{});


/* =====================================================
   ЧЕРЕЗ 3 СЕКУНДИ —
   СТИХАЄ ГРОЗА І ПОЧИНАЄ ГОВОРИТИ КОДУС
===================================================== */

kodusIntroDelay=setTimeout(() => {

  /* ---------- ЗУПИНЯЄМО ГРОЗУ ---------- */

  SOUNDS.storm.pause();
  SOUNDS.storm.currentTime = 0;


  /* ---------- ЗАПУСКАЄМО ГОЛОС КОДУСА ---------- */

  SOUNDS.kodusStart.pause();
  SOUNDS.kodusStart.currentTime = 0;

  SOUNDS.kodusStart.volume = audioVolume("kodus");
  SOUNDS.kodusStart.playbackRate = 0.9;
  if(audioEnabled("kodus")) SOUNDS.kodusStart.play().catch(()=>{});
  // Пропуск і завершення тексту працюють навіть без звукового файлу.


  /* ---------- ЗАПУСКАЄМО ДРУК ТЕКСТУ ---------- */

  typeKodusText(
    text,
    KODUS_INTRO_TEXT,
    55,
    ()=>{button.style.display="block";button.classList.add("show");}
  );

}, 1000);



  /* =====================================================
     КОЛИ КОДУС ЗАКІНЧИВ ГОВОРИТИ
  ===================================================== */

  SOUNDS.kodusStart.onended = () => {
  showFullKodusText();

  /* Якщо аудіо завершилось природно —
     прибираємо "Пропустити" */
  skipButton.style.display = "none";

  /* Показуємо кнопку "ДАЛІ" */
  button.style.display = "block";

  button.classList.add("show");
};


  /* =====================================================
     КНОПКА "СТВОРИТИ ГЕРОЯ"
  ===================================================== */

  button.addEventListener(
    "click",
    () => {

      playSound("click");


      SOUNDS.kodusStart.pause();

      SOUNDS.kodusStart.currentTime = 0;


      overlay.classList.add(
        "hide"
      );


     setTimeout(() => {

    overlay.remove();

    /* Відкриваємо карту */
    showMap();

    /* Запускаємо музику вже на карті */
    startMusic();

    /* Показуємо Кодуса на карті */
    setTimeout(() => {
        showKodusMapHint();
    }, 700);

}, 700);
});

}

/* =====================================================
   ЗАПУСТИТИ КОДУСА ПІСЛЯ КНОПКИ "ПОЧАТИ ГРУ"
===================================================== */

function startKodusIntro() {

  if(kodusIntroOpened && !document.querySelector(".kodus-intro-overlay")){startMusic();showMap();return;}
  openKodusIntro();

}
/* =====================================================
   КОДУС — ПІДКАЗКА НА КАРТІ
===================================================== */

/* Кодус супроводжує подорож на карті, а не втручається у випробування наставників. */
let kodusLastGuide="";
function showKodusMapHint(){
  const map=document.querySelector(".map-screen");if(!map||map.querySelector(".kodus-map-hint"))return;
  const next=LEVELS.find(l=>!completedLevels.includes(l.id));
  const key=!heroName?"hero":next?"level-"+next.id:"citadel";
  if(kodusLastGuide===key)return;
  kodusLastGuide=key;
  const id=!heroName?"kodus_01_hero":next?["","kodus_02_totus","kodus_03_foxita","kodus_04_nereus","kodus_05_baiti","kodus_06_airo"][next.id]:"kodus_07_citadel";
  map.insertAdjacentHTML("beforeend",guideMarkup(ASSETS.kodus,"Віщун Кодус",VOICE_LINES[id],"closeKodusMapHint()","kodus-map-hint"));
  playVoice(id,"kodus");
  document.querySelector(".kodus-map-hint button")?.focus?.();
}
function closeKodusMapHint(){document.querySelector(".kodus-map-hint")?.remove();stopGameVoice();}

/* =====================================================
   СТАН ГРИ
===================================================== */

let selectedHero = "boy";
let heroName = "";

let completedLevels = [];
let completedTasks = {};
let theoryRead = {};

 
/* =====================================================
   ДОПОМІЖНІ ФУНКЦІЇ
===================================================== */

function bg(image) {

  return `style="--bg:url('${image}')"`;
}


function closeModal() {

  const modals =
    document.querySelectorAll(".modal-bg");

  if (modals.length > 0) {
    modals[modals.length - 1].remove();
  }
}


function getHeroImage() {

  return selectedHero === "girl"
    ? ASSETS.girl
    : ASSETS.boy;
}


/* =====================================================
   ЛЕГЕНДА КОРОЛІВСТВА
===================================================== */

const KINGDOM_STORY = `
  <div class="kingdom-story">

    <div class="story-highlight">

      <p>
        Колись у Королівстві КіберЛегенд панували мир,
        знання та безпека.
        У самому центрі королівства сяяв могутній
        Кристал БЕЗПЕКИ.
      </p>

      <p>
        Він допомагав мешканцям відрізняти правду
        від брехні, берегти особисті секрети
        та безпечно подорожувати цифровими світами.
      </p>

    </div>

    <p>
      Кристал охороняли п'ять великих наставників:
      Тотус, Фоксіта, Нереус, Байті та Айро.
      Разом із ними жив вірний друг королівства —
      кіберкінь Райфик.
    </p>

    <p>
      Але колишній хранитель Мордор захотів отримати
      всю силу знань лише для себе.
      Він викрав Райфика, накрив королівство цифровою
      грозою та розколов Кристал Мудрості
      на п'ять частин.
    </p>

    <p>
      Тепер новий герой має пройти всі локації,
      зарядити п'ять кристалів,
      звільнити Райфика та зупинити Мордора.
    </p>

    <h3>Наставники Королівства</h3>

    <div id="storyMentorsHere"></div>

  </div>
`;


/* =====================================================
   НАСТАВНИКИ
===================================================== */

const MENTORS = [

  {
    id: 1,
    name: "Тотус",
    role: "Хранитель Замку Паролів",
    img: ASSETS.totus,
    medal: ASSETS.medalTotus,
    artifact: "Книга знань",

    story: `
      Тотус є найстарішим наставником Королівства КіберЛегенд.
      Його велика бібліотека містить знання про всі паролі світу.
      Він навчає мешканців створювати надійні секретні коди
      та нікому їх не розповідати.
      Кажуть, що жоден злий чаклун не зміг відкрити двері його замку.
      Тотус вірить, що сильний пароль — це перший щит будь-якого героя.
      Саме він зберігає Жовтий Кристал Мудрості.
    `
  },

  {
    id: 2,
    name: "Фоксіта",
    role: "Хранителька Лісу Приманок",
    img: ASSETS.foxita,
    medal: ASSETS.medalFoxita,
    artifact: "Лупа істини",

    story: `
      Фоксіта живе серед чарівного лісу,
      де ховаються підступні пастки та фальшиві повідомлення.
      Вона має надзвичайно гострий зір
      і помічає навіть найменший обман.
      Фоксіта навчає дітей перевіряти посилання,
      адреси сайтів та підозрілі листи.
      Завдяки її уважності жодна приманка
      не може довго залишатися прихованою.
      Вона охороняє Зелений Кристал Пильності.
    `
  },

  {
    id: 3,
    name: "Нереус",
    role: "Хранитель Озера Фейків",
    img: ASSETS.nereus,
    medal: ASSETS.medalNereus,
    artifact: "Дзеркало правди",

    story: `
      У глибинах чарівного озера мешкає мудрий Нереус.
      Його дзеркало показує правду навіть тоді,
      коли навколо панує брехня.
      Він навчає героїв перевіряти інформацію
      та не довіряти всьому,
      що вони бачать в Інтернеті.
      Нереус знає, що правда іноді ховається дуже глибоко.
      Під його захистом знаходиться Блакитний Кристал Правди.
    `
  },

  {
    id: 4,
    name: "Байті",
    role: "Хранителька Печери Даних",
    img: ASSETS.anubisa,
    medal: ASSETS.medalAnubisa,
    artifact: "Сфера даних",

    story: `
      Байті охороняє найцінніші секрети королівства.
      Вона живе у сяючій печері кристалів,
      де зберігаються особисті дані мешканців.
      Її магічна сфера попереджає про небезпеку,
      коли хтось намагається викрасти чужу інформацію.
      Байті навчає ніколи не розповідати свої паролі,
      адреси чи особисті таємниці незнайомцям.
      Вона є хранителькою Рожевого Кристала Таємниць.
    `
  },

  {
    id: 5,
    name: "Айро",
    role: "Хранитель Башти алгоритмів",
    img: ASSETS.airo,
    medal: ASSETS.medalAiro,
    artifact: "Кіберкомпас",
    story: `
      Айро — робот-наставник, який допомагає розібратися зі штучним інтелектом.
      Він вчить перевіряти відео, голоси та зображення, захищати особисті дані
      й використовувати ШІ відповідально.
      Під його захистом знаходиться Червоний Кристал ШІ.
    `
  }

];


function renderStoryMentorButtons() {

  return MENTORS.map(mentor => `

    <button
      class="story-mentor-card"
      onclick="openMentorInfo(${mentor.id})"
    >

      <img
        src="${mentor.medal}"
        alt="${mentor.name}"
      >

      <span>
        ${mentor.name}
      </span>

    </button>

  `).join("");
}


/* =====================================================
   ЦИФРОВА ГРОЗА
===================================================== */

function renderDigitalStorm() {

  const columns = [];

  for (let i = 0; i < 16; i++) {

    columns.push(`

      <span
        class="rain-column"
        style="
          left:${4 + i * 6}%;
          animation-delay:${(i % 6) * 0.7}s;
        "
      >
        1<br>0<br>1<br>🔒<br>0<br>1
      </span>

    `);
  }

  return `
    <div class="digital-storm">
      ${columns.join("")}
    </div>
  `;
}


/* =====================================================
   СТАРТОВИЙ ЕКРАН
===================================================== */

function showStartScreen() {
  leaveMentorContext();

  if(typeof kodusLastGuide!=="undefined") kodusLastGuide="";

  app.innerHTML = `

    <section
      class="screen start-screen"
      ${bg(ASSETS.start)}
    >

      ${renderDigitalStorm()}

      <div class="start-panel">

        <img
          class="start-logo"
          src="${ASSETS.logo}"
          alt="Cyber Legends"
        >

        <div class="season-title">
          Таємниця П'яти Кристалів
        </div>

        <div class="start-buttons">

          <button
            class="btn"
            onclick="playSound('click'); startKodusIntro()"
          >
            Почати пригоду
          </button>

          <button
            class="btn"
            onclick="playSound('click'); openKingdomStory()"
          >
            Історія
          </button>

          <button
            class="btn"
            onclick="playSound('click'); openSettings()"
          >
            Налаштування
          </button>

        </div>

      </div>

    </section>
  `;
}


/* =====================================================
   МОДАЛЬНІ ВІКНА
===================================================== */

function openModal(
  title,
  content,
  extraClass = ""
) {

  app.insertAdjacentHTML("beforeend", `

    <div
      class="modal-bg"
      id="modal"
    >

      <div class="modal ${extraClass}">

        <button
          class="close-modal"
          onclick="closeModal()"
        >
          ×
        </button>

        <div class="modal-content">

          <h2>
            ${title}
          </h2>

          ${content}

        </div>

      </div>

    </div>
  `);
}


function openKingdomStory() {

  openModal(

    "Легенда Королівства КіберЛегенд",

    `
      ${KINGDOM_STORY}

      <div class="story-mentors-row">
        ${renderStoryMentorButtons()}
      </div>
    `,

    "story-modal"

  );
}


function openSettings(){showSoundSettings();}


/* =====================================================
   КАРТКА НАСТАВНИКА
===================================================== */

function openMentorInfo(mentorId) {

  const mentor =
    MENTORS.find(item => item.id === mentorId);

  if (!mentor) return;

  openModal(

    mentor.name,

    `
      <div class="mentor-modal-layout">

        <img
          class="mentor-modal-image"
          src="${mentor.img}"
          alt="${mentor.name}"
        >

        <div class="mentor-modal-text">

          <h2>
            ${mentor.name}
          </h2>

          <div class="mentor-role">
            ${mentor.role}
          </div>

          <p>
            <b>Артефакт:</b>
            ${mentor.artifact}
          </p>

          <p>
            ${mentor.story}
          </p>

        </div>

      </div>
    `
  );
}


/* =====================================================
   РІВНІ / ЛОКАЦІЇ
===================================================== */

const LEVELS = [

  {
    id: 1,
    title: "Замок Паролів",
    mentorId: 1,
    bg: ASSETS.level1,
    medal: ASSETS.medalTotus,
    artifact: ASSETS.artifactBook,
    crystalOff: ASSETS.yellowOff,
    crystalOn: ASSETS.yellowOn,
     
mapCrystalOff: ASSETS.mapYellowOff,
mapCrystalOn: ASSETS.mapYellowOn,
  
    color: "#ffd54a",
x: 37,
y: 71,

crystalX: 31.1,
crystalY: 66.8
  },

  {
    id: 2,
    title: "Ліс Приманок",
    mentorId: 2,
    bg: ASSETS.level2,
    medal: ASSETS.medalFoxita,
    artifact: ASSETS.artifactMagnifier,
    crystalOff: ASSETS.greenOff,
    crystalOn: ASSETS.greenOn,
     
mapCrystalOff: ASSETS.mapGreenOff,
mapCrystalOn: ASSETS.mapGreenOn,
  
    color: "#42e66f",
   x: 48,
y: 53.4,

crystalX: 34.7,
crystalY: 55.0
  },

  {
    id: 3,
    title: "Озеро Фейків",
    mentorId: 3,
    bg: ASSETS.level3,
    medal: ASSETS.medalNereus,
    artifact: ASSETS.artifactMirror,
    crystalOff: ASSETS.blueOff,
    crystalOn: ASSETS.blueOn,
     
mapCrystalOff: ASSETS.mapBlueOff,
mapCrystalOn: ASSETS.mapBlueOn,
  
    color: "#39b7ff",
    x: 64,
y: 59.2,

crystalX: 58.5,
crystalY: 61.1
  },

  {
    id: 4,
    title: "Печера Даних",
    mentorId: 4,
    bg: ASSETS.level4,
    medal: ASSETS.medalAnubisa,
    artifact: ASSETS.artifactSphere,
    crystalOff: ASSETS.pinkOff,
    crystalOn: ASSETS.pinkOn,
     
mapCrystalOff: ASSETS.mapPinkOff,
mapCrystalOn: ASSETS.mapPinkOn,
  
    color: "#ff78d7",
 x: 64,
y: 38.2,

crystalX: 69.5,
crystalY: 42.2
  },

  {
    id: 5,
    title: "Башта алгоритмів",
    mentorId: 5,
    bg: ASSETS.level5,
    medal: ASSETS.medalAiro,
    artifact: ASSETS.artifactAiro,
    crystalOff: ASSETS.redOff,
    crystalOn: ASSETS.redOn,
     
mapCrystalOff: ASSETS.mapRedOff,
mapCrystalOn: ASSETS.mapRedOn,
  
    color: "#ff4a35",
    x: 77,
y: 50,

crystalX: 82.9,
crystalY: 52.1
  }

];


const CITADEL = {

  title: "Цитадель Хаосу",

  crystalOff: ASSETS.purpleOff,
  crystalOn: ASSETS.purpleOn,

  medal: ASSETS.medalMordor,

  x: 70,
  y: 16
};


/* =====================================================
   КАРТА
===================================================== */

function showMap() {
  leaveMentorContext();


  const allDone =
    completedLevels.length >= 5;

  app.innerHTML = `

    <section
      class="screen map-screen"
      ${bg(ASSETS.map)}
    >

      ${!allDone ? renderDigitalStorm() : ""}

      <button
        class="btn back-btn"
        onclick="
          playSound('click');
          showStartScreen();
        "
      >
        ← Назад
      </button>

      <button
        class="btn map-story-button"
        onclick="
          playSound('click');
          openKingdomStory();
        "
      >
        Історія
      </button>

      <div class="map-hero-button">

        <button
          class="btn"
          onclick="
            playSound('click');
            showHeroSelect();
          "
        >
          ${
            heroName
              ? "Герой: " + cyberEsc(heroName)
              : "Створити героя"
          }
        </button>

      </div>

      ${renderCrystalPanel()}

<div class="map-world" style="--bg:url('${ASSETS.map}')">
${LEVELS.map(level => renderMapCrystal(level)).join("")}

      ${
        LEVELS
          .map(level => renderMapLevel(level))
          .join("")
      }

      ${renderCitadelButton(allDone)}
      </div>

    </section>
  `;
  showKodusMapHint();
}


/* ==========================================
   КРИСТАЛИ НА КАРТІ КОРОЛІВСТВА
========================================== */

function renderMapCrystal(level) {

  const isActive = completedLevels.includes(level.id);

  const crystalImage = isActive
    ? level.mapCrystalOn
    : level.mapCrystalOff;

  return `
    <div
      class="map-crystal ${isActive ? "active" : "inactive"}"
      style="
        left:${level.crystalX ?? level.x}%;
        top:${level.crystalY ?? level.y}%;
      "
    >
      <img
        src="${crystalImage}"
        alt="Кристал: ${level.title}"
      >
    </div>
  `;
}

function renderMapLevel(level) {

  return `

    <button
      class="map-level"
      style="
        left:${level.x}%;
        top:${level.y}%;
      "
      onclick="
        playSound('click');
        showLevel(${level.id});
      "
    >

      <img
        class="map-level-medal"
        src="${level.medal}"
        alt="${level.title}"
      >

      <div class="map-level-title">
        ${level.title}
      </div>

    </button>
  `;
}


function renderCitadelButton(allDone) {

  return `

    <button
      class="map-level"
      style="
        left:${CITADEL.x}%;
        top:${CITADEL.y}%;
      "
      onclick="
        playSound('click');
        ${
          (allDone || CITADEL_TEST_MODE)
            ? "showCitadel()"
            : "citadelLocked()"
        }
      "
    >

      <img
        class="map-level-medal"
       src="${CITADEL.medal}"
        alt="Цитадель Хаосу"
      >

      <div class="map-level-title">
        ${CITADEL.title}
      </div>

    </button>
  `;
}


/* =====================================================
   ЛІВА ПАНЕЛЬ КРИСТАЛІВ
===================================================== */

function renderCrystalPanel() {

  const completedCount =
    completedLevels.length;

  const totalPercent =
    completedCount * 20;


  const rows =
    LEVELS.map(level => {

      const doneTasks =
        completedTasks[level.id] || [];

      const percent =
        doneTasks.length * 25;

      const done =
        completedLevels.includes(level.id);


      return `

        <div
          class="
            crystal-row
            ${done ? "active" : ""}
          "
          style="color:${level.color}"
        >

          <span class="crystal-check">
            ${done ? "✅" : "🔒"}
          </span>

          <img
            src="${
              done
                ? level.crystalOn
                : level.crystalOff
            }"
            alt="${level.title}"
          >

          <span>
            ${level.title}
          </span>

          <span class="crystal-percent">
            ${percent}%
          </span>

        </div>
      `;

    }).join("");


  const allDone =
    completedLevels.length >= 5;


  return `

    <div class="crystal-panel">

      <div class="crystal-panel-title">
        Зарядження кристалів
      </div>

      <div class="crystal-total">
        ${completedCount} / 5 відновлено • ${totalPercent}%
      </div>

      ${rows}

      <div
        class="
          crystal-row
          ${allDone ? "active" : ""}
        "
        style="color:#b95cff"
      >

        <span class="crystal-check">
          ${citadelCompleted ? "✅" : (allDone||CITADEL_TEST_MODE)?"🔓":"🔒"}
        </span>

        <img
          src="${
            citadelCompleted
              ? ASSETS.purpleOn
              : ASSETS.purpleOff
          }"
          alt="Цитадель Хаосу"
        >

        <span>
          Цитадель Хаосу
        </span>

        <span class="crystal-percent">
          ${citadelCompleted ? "100%" : CITADEL_TEST_MODE&&!allDone ? "Тест" : allDone?"Відкрито":"0%"}
        </span>

      </div>

    </div>
  `;
}


/* =====================================================
   ВИБІР ГЕРОЯ
===================================================== */

function showHeroSelect() {
  leaveMentorContext();


  app.innerHTML = `

    <section
      class="screen hero-select-screen"
      ${bg(ASSETS.heroSelect)}
    >

      <button
        class="btn back-btn"
        onclick="
          playSound('click');
          showMap();
        "
      >
        ← Назад
      </button>

      <div class="mentor-side">

        <div class="mentor-side-title">
          Натискай на наставника
        </div>

        ${
          MENTORS.map(mentor => `

            <img
              class="mentor-medal"
              src="${mentor.medal}"
              alt="${mentor.name}"
              onclick="
                playSound('click');
                openMentorInfo(${mentor.id});
              "
            >

          `).join("")
        }

      </div>

      <div class="hero-stage">

        <div class="hero-podium"></div>

        <img
          class="hero-stage-preview"
          src="${getHeroImage()}"
          alt="Обраний герой"
        >

      </div>

      <img
        class="hero-small-logo"
        src="${ASSETS.logo}"
        alt="Cyber Legends"
      >

      <div class="hero-curtain">

        <h1>
          Вибери героя для проходження пригоди
        </h1>

        <div class="hero-pair">

          <img
            class="
              hero-choice
              ${
                selectedHero === "boy"
                  ? "selected"
                  : ""
              }
            "
            src="${ASSETS.boy}"
            alt="Хлопчик"
            onclick="
              playSound('click');
              chooseHero('boy');
            "
          >

          <img
            class="
              hero-choice
              ${
                selectedHero === "girl"
                  ? "selected"
                  : ""
              }
            "
            src="${ASSETS.girl}"
            alt="Дівчинка"
            onclick="
              playSound('click');
              chooseHero('girl');
            "
          >

        </div>

        <input
          id="heroNameInput"
          class="hero-name-input"
          placeholder="Введи ім’я героя"
          value="${cyberEsc(heroName)}"
        >

        <button
          class="btn"
          onclick="
            playSound('click');
            createHero();
          "
        >
          Створити героя
        </button>

      </div>

    </section>
  `;
}


function chooseHero(type) {

  selectedHero = type;

  showHeroSelect();
}


function createHero() {

  const input =
    document.getElementById("heroNameInput");

  heroName = input.value.trim().slice(0,32);

  if (!heroName) {

    openModal(
      "Введи ім’я героя",
      "<p>Спочатку напиши ім’я героя.</p>"
    );

    return;
  }

  saveCyberProgress();
  const greeting =
    selectedHero === "girl"
      ? `Вітаємо тебе, красуне ${cyberEsc(heroName)}!`
      : `Вітаємо тебе, юначе ${cyberEsc(heroName)}!`;

  openHeroScroll(greeting);
}


function openHeroScroll(greeting) {

  openModal(

    "Героя створено",

    `
      <div class="scroll-modal">

        <h2>
          ${greeting}
        </h2>

        <p>
          Попереду на тебе чекає велика пригода.
        </p>

        <p>
          П'ять наставників,
          п'ять артефактів
          та П'ять Кристалів.
        </p>

        <p>
          Врятуй Райфика та переможи Мордора.
        </p>

        <button
          class="btn"
          onclick="
            playSound('click');
            closeModal();
            showMap();
          "
        >
          Повернутись до карти
        </button>

      </div>
    `
  );
}


/* =====================================================
   ТЕКСТИ РІВНІВ
===================================================== */

const LEVEL_CONTENT = {

  1: {

    storyTitle: "Замок Паролів",

    intro: `
      <p>
        Тотус зустрічає героя біля воріт Замку Паролів.
        У цьому замку зберігаються секретні ключі
        мешканців Королівства.
      </p>

      <p>
        Мордор намагається підібрати слабкі паролі
        та відкрити захисні брами.
        Щоб зупинити його,
        потрібно навчитися створювати надійні паролі.
      </p>
    `,

    theory: [
      "Пароль — це секретний ключ до акаунта.",
      "Надійний пароль має бути довгим.",
      "Не використовуй своє ім’я, дату народження або прості слова.",
      "Краще поєднувати літери, цифри та символи.",
      "Не використовуй один пароль всюди.",
      "Нікому не передавай свій пароль.",
      "Двофакторна автентифікація додає ще один рівень захисту."
    ]
  },


  2: {

    storyTitle: "Ліс Приманок",

    intro: `
      <p>
        Фоксіта веде героя стежкою крізь Ліс Приманок.
        Тут усе може виглядати безпечно,
        але за гарними обіцянками часто ховаються пастки.
      </p>

      <p>
        Мордор залишив у лісі фальшиві листи,
        дивні посилання та повідомлення з подарунками.
        Завдання героя — навчитися розпізнавати фішинг.
      </p>
    `,

    theory: [
      "Фішинг — це спроба виманити паролі або особисті дані.",
      "Шахраї часто пишуть: «Терміново!» або «Ви виграли подарунок!».",
      "Перед переходом за посиланням перевір адресу сайту.",
      "Не вводь пароль на невідомих сторінках.",
      "Не відкривай підозрілі вкладення.",
      "Якщо сумніваєшся — запитай дорослого.",
      "Справжні сервіси не просять пароль у повідомленнях."
    ]
  },


  3: {

    storyTitle: "Озеро Фейків",

    intro: `
      <p>
        Нереус показує герою Озеро Фейків.
        У його водах відображаються новини,
        фото та повідомлення з усього цифрового світу.
      </p>

      <p>
        Але Мордор змішав правду з вигадками.
        Тепер герой має навчитися перевіряти інформацію.
      </p>
    `,

    theory: [
      "Фейк — це неправдива або перекручена інформація.",
      "Не все, що написано в Інтернеті, є правдою.",
      "Перевіряй джерело інформації.",
      "Дивись на дату публікації.",
      "Не довіряй лише гучному заголовку.",
      "Шукай підтвердження в кількох надійних джерелах.",
      "Якщо новина дуже емоційна — краще перевірити її ще раз."
    ]
  },


  4: {

    storyTitle: "Печера Даних",

    intro: `
      <p>
        Байті запрошує героя до Печери Даних.
        Тут зберігаються найцінніші скарби Королівства —
        особисті дані мешканців.
      </p>

      <p>
        Мордор хоче викрасти ці дані,
        щоб послабити захист Королівства.
        Герой має навчитися відрізняти
        безпечну інформацію від приватної.
      </p>
    `,

    theory: [
      "Особисті дані — це інформація, за якою можна впізнати людину.",
      "До особистих даних належать адреса, номер телефону, паролі, документи.",
      "Фото документів не можна публікувати у відкритому доступі.",
      "Не повідомляй незнайомцям, де ти живеш або навчаєшся.",
      "Перед тим як щось опублікувати, подумай, хто це побачить.",
      "Якщо хтось просить особисті дані — звернись до дорослого.",
      "Дані потрібно берегти так само, як справжні скарби."
    ]
  },


  5: {

    storyTitle: "Башта алгоритмів",
    intro: `<p>Айро зустрічає героя у Башті алгоритмів. Мордор намагається використати ШІ для обману. Досліди повідомлення та картини, захисти приватні дані й навчися користуватися ШІ відповідально.</p>`,
    theory: [
      "ШІ може створювати переконливі зображення, відео й голоси.",
      "Перевіряй підозрілі повідомлення через відомий незалежний контакт.",
      "Дивні деталі — привід перевірити, а не доказ генерації.",
      "Не вводь паролі, коди, адреси та чужі приватні дані в чат-бот.",
      "Перевіряй відповіді ШІ за надійними джерелами.",
      "Використовуй ШІ чесно, з повагою до інших людей."
    ]
  }

};


/* =====================================================
   ЕКРАН РІВНЯ
===================================================== */

function showLevel(levelId) {
  leaveMentorContext();


  const level =
    LEVELS.find(item => item.id === levelId);

  if (!level) return;

  const mentor =
    MENTORS.find(item => item.id === level.mentorId);

  const done =
    completedTasks[levelId] || [];

  const progress =
    done.length * 25;


  app.innerHTML = `

    <section
      class="screen level-screen"
      ${bg(level.bg)}
    >

      <button
        class="btn back-btn"
        onclick="
          playSound('click');
          showMap();
        "
      >
        ← До карти
      </button>

      <div class="level-progress">

        <div class="level-progress-title">
          ${level.title}
        </div>

        <div class="level-progress-text">
          Кристал заряджено: ${progress}%
        </div>

        <div class="progress-bar">

          <div
            class="progress-fill"
            style="
              width:${progress}%;
              background:${level.color};
            "
          ></div>

        </div>

      </div>

      <img
        class="level-mentor"
        src="${mentor.img}"
        alt="${mentor.name}"
        onclick="
          playSound('click');
          openLevelTheory(${levelId});
        "
      >
      ${levelId === 3 ? `
        <div style="
          position:absolute;
          left:50%;
          bottom:125px;
          transform:translateX(-50%);
          padding:12px 28px;
          background:rgba(12,22,55,0.88);
          border:2px solid #59dfff;
          border-radius:30px;
          color:#ffffff;
          font-size:20px;
          font-weight:bold;
          text-align:center;
          z-index:5;
          pointer-events:none;
          box-shadow:0 0 18px rgba(89,223,255,0.35);
        ">
           Натисни на наставника
        </div>
      ` : ""}
      <div class="level-actions">

        <button
          class="btn"
          onclick="
            playSound('click');
            openLevelTheory(${levelId});
          "
        >
          Історія і теорія
        </button>

        <button
          class="btn"
          onclick="
            playSound('click');
            openChallenge(${levelId});
          "
        >
          Почати випробування
        </button>

      </div>

    </section>
  `;
  showMentorWelcome(levelId);
}


/* =====================================================
   ІСТОРІЯ + ТЕОРІЯ
===================================================== */

function openLevelTheory(levelId) {

  const level =
    LEVELS.find(item => item.id === levelId);

  if (!level) return;

  const mentor =
    MENTORS.find(item => item.id === level.mentorId);

  const content =
    LEVEL_CONTENT[levelId];

  if (!mentor || !content) return;


  openModal(

    content.storyTitle,

    `
      <div class="theory-box">

        <img
          src="${mentor.img}"
          alt="${mentor.name}"
        >

        <div class="theory-text">

          <h3>
            ${mentor.name} пояснює
          </h3>

          ${content.intro}

          <div class="task-instruction">
            Що потрібно запам’ятати:
          </div>

          <ol class="theory-list">

            ${
              content.theory
                .map(item => `<li>${item}</li>`)
                .join("")
            }

          </ol>

          <button
            class="btn"
            onclick="
              playSound('click');
              closeModal();
              openChallenge(${levelId});
            "
          >
            Почати випробування
          </button>

        </div>

      </div>
    `
  );
}


/* =====================================================
   ЗАВДАННЯ РІВНІВ
===================================================== */

const CHALLENGES = {


  /* ===================================================
     РІВЕНЬ 1 — ТОТУС
  =================================================== */

  1: [

    {
      type: "password-builder",
      title: "Будівельник сейфу"
    },

    {
      type: "weak-password-hunter",
      title: "Полювальник за слабкостями"
    },

    {
      type: "password-manager",
      title: "Менеджер ключів"
    },

    {
      type: "two-factor",
      title: "Синхронний ключ"
    }

  ],


  /* ===================================================
     РІВЕНЬ 2 — ФОКСІТА
  =================================================== */

  2: [

    {
      title: "Сканер адреси",
      question:
        "Що треба зробити перед переходом за посиланням?",

      answers: [
        "Перевірити адресу сайту",
        "Натиснути одразу",
        "Скинути друзям"
      ],

      correct: 0
    },

    {
      title: "Детектор емоцій Мордора",

      question:
        "Фішинг — це коли...",

      answers: [
        "Шахраї виманюють дані",
        "Оновлюється гра",
        "Змінюється фон"
      ],

      correct: 0
    },

    {
      title: "Лист-пастка",

      question:
        "Підозрілий лист просить пароль. Що робити?",

      answers: [
        "Ввести пароль",
        "Повідомити дорослим",
        "Переслати всім"
      ],

      correct: 1
    },

    {
      title: "Безпечний клік",

      question:
        "Що може бути ознакою шахрайства?",

      answers: [
        "Помилки в тексті",
        "Тиск і терміновість",
        "Обидва варіанти"
      ],

      correct: 2
    }

  ],


  /* ===================================================
     РІВЕНЬ 3 — НЕРЕУС
  =================================================== */

  3: [

    {
      title: "Перевірка джерела",

      question:
        "Що треба зробити з гучною новиною?",

      answers: [
        "Одразу поширити",
        "Перевірити джерело",
        "Повірити заголовку"
      ],

      correct: 1
    },

    {
      title: "Фейк чи факт?",

      question:
        "Фейк — це...",

      answers: [
        "Неправдива інформація",
        "Корисна підказка",
        "Сильний пароль"
      ],

      correct: 0
    },

    {
      title: "Фото-Детектив",

      question:
        "Якому джерелу краще довіряти?",

      answers: [
        "Анонімному чату",
        "Офіційному сайту",
        "Невідомому скріну"
      ],

      correct: 1
    },

    {
      title: "Ловець Клікбейту",

      question:
        "Якщо інформація викликає сумнів:",

      answers: [
        "Перевірити в кількох джерелах",
        "Повірити одразу",
        "Поширити швидше"
      ],

      correct: 0
    }

  ],


  /* ===================================================
     РІВНІ 4–5 — БАЙТІ ТА АЙРО
  =================================================== */
  4: [
    {title:"Захисний сортувальник"},
    {title:"Налаштування приватності"},
    {title:"Хто стукає в друзі?"},
    {title:"Цифровий слід"}
  ],
  5: [
    {title:"Детектор Deepfake"},
    {title:"Майстерня запитів"},
    {title:"Справжній чи AI-арт?"},
    {title:"Баланс ШІ"}
  ]

};


/* =====================================================
   ВІДКРИТИ ВИПРОБУВАННЯ
===================================================== */

function openChallenge(levelId) {
  closeMentorWelcome();

  const level =
    LEVELS.find(item => item.id === levelId);

  const tasks =
    CHALLENGES[levelId];

  const done =
    completedTasks[levelId] || [];


  if (!level || !tasks) {

    openModal(

      "Помилка",

      `
        <p>
          Не вдалося відкрити
          випробування цього рівня.
        </p>
      `
    );

    return;
  }


  openModal(

    "Випробування: " + level.title,

    `
      <div class="task-instruction">
        Виконай 4 завдання,
        щоб зарядити кристал на 100%.
      </div>

      <div class="challenge-grid">

        ${
          tasks.map((task, index) => `

            <button
              class="challenge-card"
              onclick="
                playSound('click');
                openTask(${levelId}, ${index});
              "
            >

              <img
                src="${level.artifact}"
                alt="Артефакт рівня ${level.title}"
              >

              <div class="challenge-card-title">
                ${task.title}
              </div>

              <div class="challenge-card-status">

                ${
                  done.includes(index)
                    ? "✅ виконано"
                    : "почати"
                }

              </div>

            </button>

          `).join("")
        }

      </div>
    `
  );
}

/* =====================================================
   ВІДКРИТИ ЗАВДАННЯ
===================================================== */

function openTask(levelId, taskIndex) {
  beginMentorTask(levelId,taskIndex);


  const task =
    CHALLENGES[levelId]?.[taskIndex];

  if (!task) {
    console.error(
      "Не знайдено завдання:",
      levelId,
      taskIndex
    );

    return;
  }

  closeModal();


  /* ===================================================
     РІВЕНЬ 1 — ЗАМОК ПАРОЛІВ
  =================================================== */

  if (levelId === 1) {

    /* -----------------------------------------------
       КНИГА 1
       БУДІВЕЛЬНИК СЕЙФУ
    ----------------------------------------------- */

    if (
      taskIndex === 0 ||
      task.type === "password-builder"
    ) {

      openPasswordBuilder(
        levelId,
        taskIndex
      );

      return;
    }


    /* -----------------------------------------------
       КНИГА 2
       ПОЛЮВАННЯ ЗА СЛАБКОСТЯМИ
    ----------------------------------------------- */

    if (
      taskIndex === 1 ||
      task.type === "weak-password-hunter"
    ) {

      openWeakPasswordHunter(
        levelId,
        taskIndex
      );

      return;
    }


    /* -----------------------------------------------
       КНИГА 3
       МЕНЕДЖЕР КЛЮЧІВ
    ----------------------------------------------- */

    if (
      taskIndex === 2 ||
      task.type === "password-manager"
    ) {

      openKeyManager(
        levelId,
        taskIndex
      );

      return;
    }


    /* -----------------------------------------------
       КНИГА 4
       СИНХРОННИЙ КЛЮЧ
    ----------------------------------------------- */

    if (
      taskIndex === 3 ||
      task.type === "two-factor"
    ) {

      openSyncKeyGame(
        levelId,
        taskIndex
      );

      return;
    }

  }

 /* ===================================================
     ПЕРЕМИКАЧ МІНІІГОР ЗА РІВНЯМИ
  =================================================== */

  /* ---------- РІВЕНЬ 2 — ФОКСІТА ---------- */

  if (levelId === 2) {

    openFoxitaGame(
      levelId,
      taskIndex
    );

    return;
  }


  /* ---------- РІВЕНЬ 3 — НЕРЕУС ---------- */

  if (levelId === 3) {

    openNereusGame(
      levelId,
      taskIndex
    );

    return;
  }


  /* ---------- РІВЕНЬ 4 — БАЙТІ ---------- */

  if (levelId === 4) {

    openBaitiGame(
      levelId,
      taskIndex
    );

    return;
  }


  /* ---------- РІВЕНЬ 5 — АЙРО ---------- */

  if (levelId === 5) {

    openAiroGame(
      levelId,
      taskIndex
    );

    return;
  }

  /* ===================================================
     ІНШІ РІВНІ
     Поки залишаємо стандартну логіку
  =================================================== */

  if (
    typeof openStandardTask === "function"
  ) {

    openStandardTask(
      levelId,
      taskIndex
    );

    return;
  }


  console.warn(
    "Для цього завдання поки немає окремої мінігри:",
    levelId,
    taskIndex,
    task.type
  );

}


 


/* =====================================================
   ЗАВЕРШЕННЯ МІНІГРИ
===================================================== */

function completeMiniGame(
  levelId,
  taskIndex,
  message
) {

  if (!completedTasks[levelId]) {
    completedTasks[levelId] = [];
  }


  if (
    !completedTasks[levelId]
      .includes(taskIndex)
  ) {

    completedTasks[levelId]
      .push(taskIndex);
  }


  const progress =
    completedTasks[levelId].length * 25;


  playSound("correct");


  if (progress >= 100) {

    if (
      !completedLevels.includes(levelId)
    ) {

      completedLevels.push(levelId);
    }


    playSound("crystal");

    closeModal();

    openLevelReward(levelId);

    return;
  }


  const resultBox =
    document.getElementById("result");


  if (!resultBox) return;


  resultBox.innerHTML = `

    <div class="story-highlight">

      <p>
        ✅ ${message}
      </p>

      <p>
        Жовтий кристал заряджено
        на ${progress}%.
      </p>

    </div>

    <button
      class="btn"
      onclick="
        playSound('click');
        closeModal();
        openChallenge(${levelId});
      "
    >
      До наступного завдання
    </button>
  `;
}

/* =====================================================
   РІВЕНЬ 1 — ЗАМОК ПАРОЛІВ
   4 МІНІГРИ
===================================================== */


/* =====================================================
   СПІЛЬНА ЛОГІКА ПРОГРЕСУ РІВНЯ 1
===================================================== */

function registerPasswordCastleTask(
  levelId,
  taskIndex
) {

  if (!completedTasks[levelId]) {
    completedTasks[levelId] = [];
  }

  if (
    !completedTasks[levelId]
      .includes(taskIndex)
  ) {

    completedTasks[levelId]
      .push(taskIndex);
  }

  const progress =
    Math.min(
      completedTasks[levelId].length * 25,
      100
    );

  if (
    progress >= 100 &&
    !completedLevels.includes(levelId)
  ) {

    completedLevels.push(levelId);
  }

  saveCyberProgress();
  return progress;
}


/* =====================================================
   ПОВЕРНЕННЯ ПІСЛЯ МІНІГРИ
===================================================== */

function returnFromPasswordCastleTask(
  levelId,
  progress
) {

  playSound("click");

  if (progress >= 100) {

    showPasswordCastleFinal(
      levelId
    );

    return;
  }

  showLevel(levelId);

  openChallenge(levelId);
}


/* =====================================================
   МІНІГРА 1 — БУДІВЕЛЬНИК СЕЙФУ
===================================================== */

let passwordBuilderState = {

  word: "",
  customWord: "",
  symbol: "",
  length: "",
  letterCase: ""

};


let safeSelectedCard = null;


/* =====================================================
   ВІДКРИТТЯ БУДІВЕЛЬНИКА
===================================================== */

function openPasswordBuilder(
  levelId,
  taskIndex
) {

  closeModal();

  passwordBuilderState = {

    word: "",
    customWord: "",
    symbol: "",
    length: "",
    letterCase: ""

  };

  safeSelectedCard = null;

  app.innerHTML = `

    <section
      class="screen safe-builder-screen"
      ${bg(ASSETS.safeBuilderBg)}
    >

      <button
        class="btn safe-builder-back"
        onclick="
          playSound('click');
          showLevel(${levelId});
          openChallenge(${levelId});
        "
      >
        ← До випробувань
      </button>


      <div
        id="safeBuilderGameArea"
        class="safe-builder-game-area"
      ></div>


      <div
        id="safeBuilderMentorStage"
        class="safe-builder-mentor-stage"
      >

        <button
          type="button"
          class="safe-builder-mentor-button"
          onclick="
            showSafeBuilderInstructions(
              ${levelId},
              ${taskIndex}
            )
          "
        >

          <img
            class="safe-builder-mentor"
            src="${ASSETS.totus}"
            alt="Наставник Тотус"
          >

        </button>

        <div class="safe-builder-mentor-hint">
          Натисни на наставника
        </div>

      </div>

    </section>
  `;

  playSound("click");
}


/* =====================================================
   ТОТУС — ПРАВИЛА 1 ГРИ
===================================================== */

function showSafeBuilderInstructions(
  levelId,
  taskIndex
) {
  speakTaskRules();


  playSound("click");

  const stage =
    document.getElementById(
      "safeBuilderMentorStage"
    );

  if (!stage) return;

  stage.innerHTML = `

    <div class="safe-builder-dialog-scene">

      <img
        class="safe-builder-dialog-mentor"
        src="${ASSETS.totus}"
        alt="Тотус"
      >

      <div class="safe-builder-dialog">

        <h2>
          Будівельник сейфу
        </h2>

        <p>
          Мордор намагається
          зламати наш сейф.
        </p>

        <p>
          Створи сильний пароль:
          обери
          <strong>
            основу, спецсимвол,
            довжину та регістр.
          </strong>
        </p>

        <p>
          Можеш використати готову основу
          або придумати власну.
        </p>

        <div class="safe-intro-note">

          ⚠️ Не вводь свій справжній пароль.

          <br>

          Придумай приклад спеціально
          для цієї гри.

        </div>

        <button
          class="btn"
          onclick="
            startSafeBuilderGame(
              ${levelId},
              ${taskIndex}
            )
          "
        >
          Почати випробування
        </button>

      </div>

    </div>
  `;
}


/* =====================================================
   ЗАПУСК 1 ГРИ
===================================================== */

function startSafeBuilderGame(
  levelId,
  taskIndex
) {
  stopGameVoice();


  const mentorStage =
    document.getElementById(
      "safeBuilderMentorStage"
    );

  const gameArea =
    document.getElementById(
      "safeBuilderGameArea"
    );

  if (!gameArea) return;

  if (mentorStage) {
    mentorStage.classList.add("hidden");
  }

  gameArea.innerHTML = `

    <div
      class="safe-hearts"
      id="safeHearts"
    >
      ❤️ ❤️ ❤️
    </div>


    <div class="safe-builder-title">
      Будівельник сейфу
    </div>


    <div
      class="
        safe-builder-column
        safe-left
      "
    >

      ${renderSafeGroup(

        "word",

        "1. Основа пароля",

        [
          ["Cat", "Cat"],
          ["MyDog2015", "MyDog2015"],
          ["__custom__", "Свій варіант ✍️"]
        ]

      )}


      <div
        id="safeCustomWordBox"
        class="safe-custom-word-box"
        style="display:none;"
      >

        <label>
          Придумай власну основу
        </label>

        <input
          id="safeCustomWordInput"
          class="safe-custom-word-input"
          type="text"
          maxlength="30"
          placeholder="Наприклад: KotykMurkотyk"
          oninput="
            setSafeCustomWord(this.value)
          "
        >

        <small>
          Не використовуй свій справжній пароль.
          Чим довша фраза — тим краще.
        </small>

      </div>


      ${renderSafeGroup(

        "symbol",

        "2. Спецсимвол",

        [
          ["none", "Без символів"],
          ["#", "#"],
          ["@", "@"],
          ["!", "!"]
        ]

      )}

    </div>


    <div class="safe-builder-center">

      <div
        class="safe-drop-zone"
        id="safeDropZone"
        ondragover="allowSafeDrop(event)"
        ondragleave="leaveSafeDrop(event)"
        ondrop="dropOnSafe(event)"
        onclick="placeSelectedCardOnSafe()"
      >

        <div
          class="safe-red-effect"
          id="safeRedEffect"
        ></div>

        <div
          class="safe-gold-effect"
          id="safeGoldEffect"
        ></div>

        <img
          id="safeImage"
          class="safe-builder-image"
          src="${ASSETS.safeBuilderSafe}"
          alt="Сейф"
        >

        <div
          class="safe-drop-hint"
          id="safeDropHint"
        >
          Перетягни блок сюди
        </div>

      </div>


      <div class="safe-installed">

        <div class="safe-installed-slot">

          <span>
            Основа
          </span>

          <strong id="installed-word">
            —
          </strong>

        </div>


        <div class="safe-installed-slot">

          <span>
            Символ
          </span>

          <strong id="installed-symbol">
            —
          </strong>

        </div>


        <div class="safe-installed-slot">

          <span>
            Довжина
          </span>

          <strong id="installed-length">
            —
          </strong>

        </div>


        <div class="safe-installed-slot">

          <span>
            Регістр
          </span>

          <strong id="installed-letterCase">
            —
          </strong>

        </div>

      </div>


      <div class="safe-password-box">

        <span>
          Створений пароль
        </span>

        <strong id="safePasswordPreview">
          Обери елементи
        </strong>

      </div>


      <div class="safe-strength">

        <div class="safe-strength-header">

          <span>
            Міцність захисту
          </span>

          <strong id="safeStrengthPercent">
            0%
          </strong>

        </div>


        <div class="safe-strength-track">

          <div
            class="safe-strength-fill"
            id="safeStrengthFill"
          ></div>

        </div>


        <div
          class="safe-strength-status"
          id="safeStrengthStatus"
        >
          Захист ще не створено
        </div>

      </div>


      <button
        class="btn safe-lock-button"
        id="safeLockButton"
        onclick="
          checkSafeBuilder(
            ${levelId},
            ${taskIndex}
          )
        "
      >
        🔐 Замкнути сейф
      </button>


      <div
        class="safe-result-message"
        id="safeResultMessage"
      ></div>

    </div>


    <div
      class="
        safe-builder-column
        safe-right
      "
    >

      ${renderSafeGroup(

        "length",

        "3. Довжина",

        [
          ["4", "4 символи"],
          ["8", "8 символів"],
          ["12", "12+ символів"]
        ]

      )}


      ${renderSafeGroup(

        "letterCase",

        "4. Регістр",

        [
          ["lower", "abc"],
          ["upper", "ABC"],
          ["mixed", "aBc"]
        ]

      )}

    </div>
  `;

  playSound("click");
}


/* =====================================================
   КАРТКИ 1 ГРИ
===================================================== */

function renderSafeGroup(
  category,
  title,
  options
) {

  return `

    <div class="safe-category">

      <h3>
        ${title}
      </h3>

      <div class="safe-cards">

        ${
          options.map(
            ([value, label]) => `

              <div
                class="safe-drag-card"
                draggable="true"
                data-category="${category}"
                data-value="${value}"
                data-label="${label}"

                ondragstart="
                  startSafeDrag(event)
                "

                ondragend="
                  endSafeDrag(event)
                "

                onclick="
                  selectSafeCard(
                    '${category}',
                    '${value}',
                    '${label}',
                    this
                  )
                "
              >
                ${label}
              </div>

            `
          ).join("")
        }

      </div>

    </div>
  `;
}


/* =====================================================
   ВЛАСНА ОСНОВА
===================================================== */

function setSafeCustomWord(value) {

  passwordBuilderState.word =
    "__custom__";

  passwordBuilderState.customWord =
    value.trim();

  const installed =
    document.getElementById(
      "installed-word"
    );

  if (installed) {

    installed.textContent =
      passwordBuilderState.customWord ||
      "Свій варіант";
  }

  updateSafeBuilderGame();
}


/* =====================================================
   DRAG & DROP
===================================================== */

function startSafeDrag(event) {

  const card =
    event.currentTarget;

  event.dataTransfer.setData(
    "category",
    card.dataset.category
  );

  event.dataTransfer.setData(
    "value",
    card.dataset.value
  );

  event.dataTransfer.setData(
    "label",
    card.dataset.label
  );

  event.dataTransfer.effectAllowed =
    "move";

  card.classList.add(
    "dragging"
  );
}


function endSafeDrag(event) {

  event.currentTarget
    .classList
    .remove("dragging");

  const zone =
    document.getElementById(
      "safeDropZone"
    );

  if (zone) {
    zone.classList.remove(
      "drag-over"
    );
  }
}


function allowSafeDrop(event) {

  event.preventDefault();

  event.dataTransfer.dropEffect =
    "move";

  const zone =
    document.getElementById(
      "safeDropZone"
    );

  if (zone) {
    zone.classList.add(
      "drag-over"
    );
  }
}


function leaveSafeDrop(event) {

  const zone =
    document.getElementById(
      "safeDropZone"
    );

  if (
    zone &&
    !zone.contains(
      event.relatedTarget
    )
  ) {

    zone.classList.remove(
      "drag-over"
    );
  }
}


function dropOnSafe(event) {

  event.preventDefault();
  event.stopPropagation();

  const category =
    event.dataTransfer.getData(
      "category"
    );

  const value =
    event.dataTransfer.getData(
      "value"
    );

  const label =
    event.dataTransfer.getData(
      "label"
    );

  if (
    !category ||
    value === ""
  ) {
    return;
  }

  installSafePart(
    category,
    value,
    label
  );
}


/* =====================================================
   НАТИСКАННЯ КАРТКИ
===================================================== */

function selectSafeCard(
  category,
  value,
  label,
  element
) {

  safeSelectedCard = {
    category,
    value,
    label
  };

  document
    .querySelectorAll(
      ".safe-drag-card"
    )
    .forEach(card => {

      card.classList.remove(
        "touch-selected"
      );
    });

  if (element) {

    element.classList.add(
      "touch-selected"
    );
  }

  if (
    category === "word" &&
    value === "__custom__"
  ) {

    passwordBuilderState.word =
      "__custom__";

    const customBox =
      document.getElementById(
        "safeCustomWordBox"
      );

    if (customBox) {
      customBox.style.display =
        "block";
    }

    const customInput =
      document.getElementById(
        "safeCustomWordInput"
      );

    if (customInput) {
      customInput.focus();
    }
  }

  const hint =
    document.getElementById(
      "safeDropHint"
    );

  if (hint) {

    hint.textContent =
      "Тепер натисни на сейф";
  }

  playSound("click");
}


function placeSelectedCardOnSafe() {

  if (!safeSelectedCard) return;

  installSafePart(
    safeSelectedCard.category,
    safeSelectedCard.value,
    safeSelectedCard.label
  );

  safeSelectedCard = null;

  document
    .querySelectorAll(
      ".safe-drag-card"
    )
    .forEach(card => {

      card.classList.remove(
        "touch-selected"
      );
    });
}


/* =====================================================
   ВСТАНОВИТИ ЕЛЕМЕНТ
===================================================== */

function installSafePart(
  category,
  value,
  label
) {

  passwordBuilderState[
    category
  ] = value;


  if (
    category === "word"
  ) {

    const customBox =
      document.getElementById(
        "safeCustomWordBox"
      );

    if (
      value === "__custom__"
    ) {

      if (customBox) {
        customBox.style.display =
          "block";
      }

    } else {

      passwordBuilderState.customWord =
        "";

      if (customBox) {
        customBox.style.display =
          "none";
      }
    }
  }


  const slot =
    document.getElementById(
      `installed-${category}`
    );

  if (slot) {

    if (
      category === "word" &&
      value === "__custom__"
    ) {

      slot.textContent =
        passwordBuilderState
          .customWord ||
        "Свій варіант";

    } else {

      slot.textContent =
        label;
    }

    slot.parentElement
      .classList
      .add("filled");
  }


  document
    .querySelectorAll(
      `.safe-drag-card[data-category="${category}"]`
    )
    .forEach(card => {

      card.classList.remove(
        "installed"
      );

      if (
        card.dataset.value === value
      ) {

        card.classList.add(
          "installed"
        );
      }
    });


  const hint =
    document.getElementById(
      "safeDropHint"
    );

  if (hint) {

    hint.textContent =
      "Елемент встановлено!";
  }

  playSound("click");

  updateSafeBuilderGame();
}


/* =====================================================
   СТВОРЕННЯ ПАРОЛЯ
===================================================== */

function buildSafePassword() {

  let word = "";

  if (
    passwordBuilderState.word ===
    "__custom__"
  ) {

    word =
      passwordBuilderState
        .customWord || "";

  } else {

    word =
      passwordBuilderState.word || "";
  }


  if (
    passwordBuilderState
      .letterCase === "lower"
  ) {

    word =
      word.toLowerCase();
  }


  if (
    passwordBuilderState
      .letterCase === "upper"
  ) {

    word =
      word.toUpperCase();
  }


  if (
    passwordBuilderState
      .letterCase === "mixed"
  ) {

    let upperNext = true;

    word =
      word
        .split("")
        .map(char => {

          if (
            !/[a-zA-Zа-яА-ЯіІїЇєЄґҐ]/
              .test(char)
          ) {

            return char;
          }

          const result =
            upperNext
              ? char.toUpperCase()
              : char.toLowerCase();

          upperNext =
            !upperNext;

          return result;
        })
        .join("");
  }


  let symbol = "";

  if (
    passwordBuilderState.symbol &&
    passwordBuilderState.symbol !==
      "none"
  ) {

    symbol =
      passwordBuilderState.symbol;
  }


  let password =
    word + symbol;


  const targetLength =
    Number(
      passwordBuilderState.length ||
      0
    );


  const extraCharacters =
    "27A9x4B8m5Q2026";


  let index = 0;


  while (
    targetLength > 0 &&
    password.length <
      targetLength
  ) {

    password +=
      extraCharacters[
        index %
        extraCharacters.length
      ];

    index += 1;
  }


  return password;
}


/* =====================================================
   МІЦНІСТЬ ПАРОЛЯ
===================================================== */

function calculateSafeBuilderStrength() {

  let score = 0;


  if (
    passwordBuilderState.word ===
    "Cat"
  ) {

    score += 5;
  }


  if (
    passwordBuilderState.word ===
    "MyDog2015"
  ) {

    score += 15;
  }


  if (
    passwordBuilderState.word ===
    "__custom__"
  ) {

    const customLength =
      passwordBuilderState
        .customWord.length;

    if (customLength <= 5) {

      score += 5;

    } else if (
      customLength <= 9
    ) {

      score += 18;

    } else {

      score += 30;
    }
  }


  if (
    passwordBuilderState.symbol &&
    passwordBuilderState.symbol !==
      "none"
  ) {

    score += 20;
  }


  if (
    passwordBuilderState.length ===
    "4"
  ) {

    score += 5;
  }


  if (
    passwordBuilderState.length ===
    "8"
  ) {

    score += 15;
  }


  if (
    passwordBuilderState.length ===
    "12"
  ) {

    score += 30;
  }


  if (
    passwordBuilderState
      .letterCase === "lower"
  ) {

    score += 5;
  }


  if (
    passwordBuilderState
      .letterCase === "upper"
  ) {

    score += 10;
  }


  if (
    passwordBuilderState
      .letterCase === "mixed"
  ) {

    score += 20;
  }


  return Math.min(
    score,
    100
  );
}


/* =====================================================
   ОНОВЛЕННЯ 1 ГРИ
===================================================== */

function updateSafeBuilderGame() {

  const preview =
    document.getElementById(
      "safePasswordPreview"
    );

  const percent =
    document.getElementById(
      "safeStrengthPercent"
    );

  const fill =
    document.getElementById(
      "safeStrengthFill"
    );

  const status =
    document.getElementById(
      "safeStrengthStatus"
    );


  const password =
    buildSafePassword();


  const wordReady =
    passwordBuilderState.word &&
    (
      passwordBuilderState.word !==
        "__custom__" ||
      passwordBuilderState
        .customWord.length > 0
    );


  const count = [

    wordReady
      ? "word"
      : "",

    passwordBuilderState.symbol,
    passwordBuilderState.length,
    passwordBuilderState.letterCase

  ].filter(Boolean).length;


  const strength =
    calculateSafeBuilderStrength();


  if (preview) {

    preview.textContent =
      count
        ? password ||
          "Введи власну основу"
        : "Обери елементи";
  }


  if (percent) {

    percent.textContent =
      `${strength}%`;
  }


  if (fill) {

    fill.style.width =
      `${strength}%`;

    fill.classList.remove(
      "weak",
      "medium",
      "strong"
    );

    if (strength < 50) {

      fill.classList.add("weak");

    } else if (
      strength < 85
    ) {

      fill.classList.add("medium");

    } else {

      fill.classList.add("strong");
    }
  }


  if (!status) return;


  if (count < 4) {

    status.textContent =
      `Встановлено ${count} з 4 елементів`;

    return;
  }


  if (strength < 50) {

    status.textContent =
      "Слабкий пароль";

    return;
  }


  if (strength < 85) {

    status.textContent =
      "Захист можна посилити";

    return;
  }


  status.textContent =
    "Надійний пароль!";
}


/* =====================================================
   ПЕРЕВІРКА 1 ГРИ
===================================================== */

function checkSafeBuilder(
  levelId,
  taskIndex
) {

  const customIsValid =
    passwordBuilderState.word !==
      "__custom__" ||
    passwordBuilderState
      .customWord.length >= 3;


  if (!customIsValid) {

    safeBuilderMistake(
      "Введи власну основу пароля хоча б із 3 символів."
    );

    return;
  }


  const count = [

    passwordBuilderState.word,
    passwordBuilderState.symbol,
    passwordBuilderState.length,
    passwordBuilderState.letterCase

  ].filter(Boolean).length;


  if (count < 4) {

    safeBuilderMistake(
      "Обери всі чотири елементи."
    );

    shakeSafeBuilder("medium");

    return;
  }


  const strength =
    calculateSafeBuilderStrength();


  if (strength < 50) {

    safeBuilderMistake(
      "Зламано за 1 секунду! Мордор легко підібрав цей пароль."
    );

    shakeSafeBuilder("strong");

    return;
  }


  if (strength < 85) {

    safeBuilderMistake(
      "Майже! Спробуй довшу основу, спецсимвол, 12+ символів і різний регістр."
    );

    shakeSafeBuilder("medium");

    return;
  }


  finishSafeBuilder(
    levelId,
    taskIndex
  );
}


/* =====================================================
   ПОМИЛКА 1 ГРИ
===================================================== */

function safeBuilderMistake(text) {

  playSound("wrong");

  const hearts =
    document.getElementById(
      "safeHearts"
    );

  const message =
    document.getElementById(
      "safeResultMessage"
    );

  if (hearts) {

    hearts.innerHTML =
      "❤️ 💔 ❤️";

    hearts.classList.add(
      "heart-hit"
    );

    window.setTimeout(() => {

      hearts.innerHTML =
        "❤️ ❤️ ❤️";

      hearts.classList.remove(
        "heart-hit"
      );

    }, 850);
  }

  if (message) {

    message.innerHTML = `

      ❌ ${text}

      <br>

      <b>
        Спробуй ще раз.
      </b>
    `;
  }
}


/* =====================================================
   ТРЯСКА СЕЙФА
===================================================== */

function shakeSafeBuilder(
  strength = "strong"
) {

  const safe =
    document.getElementById(
      "safeDropZone"
    );

  const red =
    document.getElementById(
      "safeRedEffect"
    );

  if (!safe) return;

  safe.classList.remove(
    "shake-medium",
    "shake-strong"
  );

  void safe.offsetWidth;

  safe.classList.add(
    strength === "medium"
      ? "shake-medium"
      : "shake-strong"
  );

  if (red) {
    red.classList.add("active");
  }

  window.setTimeout(() => {

    safe.classList.remove(
      "shake-medium",
      "shake-strong"
    );

    if (red) {
      red.classList.remove("active");
    }

  }, 900);
}


/* =====================================================
   ПЕРЕМОГА 1 ГРИ
===================================================== */

function finishSafeBuilder(
  levelId,
  taskIndex
) {

  playSound("correct");

  const safe =
    document.getElementById(
      "safeDropZone"
    );

  const gold =
    document.getElementById(
      "safeGoldEffect"
    );

  const fill =
    document.getElementById(
      "safeStrengthFill"
    );

  const percent =
    document.getElementById(
      "safeStrengthPercent"
    );

  const status =
    document.getElementById(
      "safeStrengthStatus"
    );


  if (fill) {

    fill.style.width = "100%";

    fill.classList.remove(
      "weak",
      "medium"
    );

    fill.classList.add(
      "strong"
    );
  }


  if (percent) {
    percent.textContent = "100%";
  }


  if (status) {

    status.textContent =
      "Сейф надійно замкнено!";
  }


  if (safe) {
    safe.classList.add("safe-win");
  }


  if (gold) {
    gold.classList.add("active");
  }


  window.setTimeout(() => {

    const progress =
      registerPasswordCastleTask(
        levelId,
        taskIndex
      );

    openSafeBuilderVictory(
      levelId,
      progress
    );

  }, 1200);
}


/* =====================================================
   ФІНАЛ 1 ГРИ
===================================================== */
/* =====================================================
   ФІНАЛ 1 ГРИ — БУДІВЕЛЬНИК СЕЙФУ
===================================================== */

function openSafeBuilderVictory(
  levelId,
  progress
) {

  const gameArea =
    document.getElementById(
      "safeBuilderGameArea"
    );

  if (!gameArea) return;


  /* Прибираємо старий фінал,
     якщо він раптом уже існує */

  const oldOverlay =
    gameArea.querySelector(
      ".safe-builder-end-overlay"
    );

  if (oldOverlay) {
    oldOverlay.remove();
  }


  /* Створюємо фінальне вікно
     прямо поверх мінігри */

  const overlay =
    document.createElement(
      "div"
    );

  overlay.className =
    "safe-builder-end-overlay";


  overlay.innerHTML = `

    <div class="safe-builder-end-card">

      <div class="safe-builder-end-icon">
        🔐✨
      </div>


      <h2>
        Випробування пройдено!
      </h2>


      <p>
        Сейф надійно замкнено!
      </p>


      <p>
        Ти створив / створила
        сильний пароль,
        і Мордор не зміг
        його зламати.
      </p>


      <p class="safe-builder-end-progress">
        Жовтий кристал:
        ${progress}%
      </p>


      <button
        class="btn"
        onclick="
          finishSafeBuilderAndReturn(
            ${levelId},
            ${progress}
          )
        "
      >

        ${
          progress >= 100
            ? "✨ Завершити рівень"
            : "← Назад до випробувань"
        }

      </button>

    </div>

  `;


  gameArea.appendChild(
    overlay
  );
}


/* =====================================================
   ПОВЕРНЕННЯ ПІСЛЯ 1 ГРИ
===================================================== */

function finishSafeBuilderAndReturn(
  levelId,
  progress
) {

  playSound("click");

  returnFromPasswordCastleTask(
    levelId,
    progress
  );
}


/* =====================================================
   МІНІГРА 2 — ПОЛЮВАЛЬНИК ЗА СЛАБКОСТЯМИ
===================================================== */

const WEAK_HUNTER_CONFIG = {

  duration: 30,
  targetScore: 15,
  maxLives: 3,
  maxPasswordsOnScreen: 7,
  spawnInterval: 720

};


const WEAK_HUNTER_PASSWORDS = [
  { value: "12345678", weak: true },
  { value: "password", weak: true },
  { value: "qwerty", weak: true },
  { value: "katya2014", weak: true },
  { value: "iloveyou", weak: true },
  { value: "123456789", weak: true },
  { value: "admin123", weak: true },
  { value: "11111111", weak: true },
  { value: "football", weak: true },
  { value: "princess", weak: true },
  { value: "12345", weak: true },
  { value: "123456", weak: true },
  { value: "000000", weak: true },
  { value: "abcdef", weak: true },
  { value: "qwerty123", weak: true },
  { value: "abc123", weak: true },
  { value: "111111", weak: true },
  { value: "123123", weak: true },
  { value: "1234", weak: true },
  { value: "1234567", weak: true },
  { value: "87654321", weak: true },
  { value: "987654321", weak: true },
  { value: "password1", weak: true },
  { value: "admin", weak: true },
  { value: "admin2026", weak: true },
  { value: "letmein", weak: true },
  { value: "welcome", weak: true },
  { value: "sunshine", weak: true },
  { value: "dragon", weak: true },
  { value: "monkey", weak: true },
  { value: "shadow", weak: true },
  { value: "master", weak: true },
  { value: "login", weak: true },
  { value: "guest", weak: true },
  { value: "hello123", weak: true },
  { value: "qazwsx", weak: true },
  { value: "asdfgh", weak: true },
  { value: "zxcvbn", weak: true },
  { value: "1q2w3e4r", weak: true },
  { value: "qwertyuiop", weak: true },
  { value: "121212", weak: true },
  { value: "22222222", weak: true },
  { value: "99999999", weak: true },
  { value: "00000000", weak: true },
  { value: "birthday", weak: true },
  { value: "school123", weak: true },
  { value: "mama123", weak: true },
  { value: "maxim2015", weak: true },
  { value: "1234567890", weak: true },
  { value: "пароль123", weak: true },
  { value: "kU4!v8#Tq1@z6F", weak: false },
  { value: "R7x$2wN9!cP4aL", weak: false },
  { value: "mX6#Q1!tV8%r3Z", weak: false },
  { value: "9hK@4Cz!7wP2sM", weak: false },
  { value: "q5T#L7r$1G9!bC", weak: false },
  { value: "N6v!k3#M8x@R2j", weak: false },
  { value: "4fA%7eS!q2G9kV", weak: false },
  { value: "pK1+X8n!D4$u7Z", weak: false },
  { value: "Y2a!v9C#r5D8mQ", weak: false },
  { value: "u8R$J2q#3W!t6M", weak: false },
  { value: "A9!k3P@6sQ4z8C", weak: false },
  { value: "f7Z#N5!yT1r9Va", weak: false },
  { value: "J4d$W8m@2q6!Xz", weak: false },
  { value: "V5q#3F!9nL7a2T", weak: false },
  { value: "m2K@8pR!5zY4sN", weak: false },
  { value: "7Nq!c4T#d9P3yX", weak: false },
  { value: "Z8v$M3k!5bA1rQ", weak: false },
  { value: "4R!xN7#p6W2zY", weak: false },
  { value: "d2S@9kV#1a!F8Q", weak: false },
  { value: "Q5n!X2c@7vK4Zr", weak: false },
  { value: "w1Z#8G!d3N6tQx", weak: false },
  { value: "H8q$4Y9!r2vL3A", weak: false },
  { value: "J6v@2P!n8X4z5T", weak: false },
  { value: "X9b!4aS#7dK2wR", weak: false },
  { value: "z3T$R8q!6vL2Nx", weak: false },
  { value: "8Gm#1D!p5vZ9sQ", weak: false },
  { value: "K3r@9N!x4Q7m2Y", weak: false },
  { value: "A8t#2Z!d5nQ7vM", weak: false },
  { value: "C4x!8L@z3fP6qS", weak: false },
  { value: "Y9m#6R!t2K8sVa", weak: false }
];


let weakHunterState = {

  levelId: null,
  taskIndex: null,

  timeLeft:
    WEAK_HUNTER_CONFIG.duration,

  score: 0,

  lives:
    WEAK_HUNTER_CONFIG.maxLives,

  running: false,
  finished: false,

  timerId: null,
  spawnId: null,

  passwordTimeouts: []

};


/* =====================================================
   ВІДКРИТТЯ 2 ГРИ
===================================================== */

function openWeakPasswordHunter(
  levelId,
  taskIndex
) {

  closeModal();

  cleanupWeakHunter();

  weakHunterState = {

    levelId,
    taskIndex,

    timeLeft:
      WEAK_HUNTER_CONFIG.duration,

    score: 0,

    lives:
      WEAK_HUNTER_CONFIG.maxLives,

    running: false,
    finished: false,

    timerId: null,
    spawnId: null,

    passwordTimeouts: []

  };


  app.innerHTML = `

    <section
      class="screen weak-hunter-screen"
      ${bg(ASSETS.weakHunterBg)}
    >

      <button
        class="btn weak-hunter-back"
        onclick="leaveWeakHunter()"
      >
        ← До випробувань
      </button>


      <div
        class="weak-hunter-dark-overlay"
      ></div>


      <div
        id="weakHunterGameArea"
        class="weak-hunter-game-area"
      ></div>


      <div
        id="weakHunterMentorStage"
        class="weak-hunter-mentor-stage"
      >

        <button
          class="weak-hunter-mentor-button"
          onclick="
            showWeakHunterInstructions()
          "
        >

          <img
            class="weak-hunter-mentor"
            src="${ASSETS.totus}"
            alt="Тотус"
          >

        </button>


        <div class="weak-hunter-mentor-hint">
          Натисни на наставника
        </div>

      </div>

    </section>
  `;

  playSound("click");
}


/* =====================================================
   ТОТУС — 2 ГРА
===================================================== */

function showWeakHunterInstructions() {
  speakTaskRules();


  playSound("click");

  const stage =
    document.getElementById(
      "weakHunterMentorStage"
    );

  if (!stage) return;

  stage.innerHTML = `

    <div class="weak-hunter-dialog-scene">

      <img
        class="weak-hunter-dialog-mentor"
        src="${ASSETS.totus}"
        alt="Тотус"
      >

      <div class="weak-hunter-dialog">

        <h2>
          Полювання за слабкостями
        </h2>

        <p>
          Мордор випустив
          у Замок слабкі паролі.
        </p>

        <p>
          Натискай тільки на
          <strong>
            слабкі паролі.
          </strong>
        </p>

        <p>
          Сильні паролі
          залишай у спокої.
        </p>

        <div class="weak-hunter-rules">

          <span>
            ⏱️ 30 секунд
          </span>

          <span>
            🎯 15 паролів
          </span>

          <span>
            💎 3 життя
          </span>

        </div>

        <div class="story-highlight">

          <p>
            Увага:
            всі паролі виглядають однаково.
          </p>

          <p>
            Дивись на сам пароль,
            а не на його колір.
          </p>

        </div>

        <button
          class="btn weak-hunter-start-button"
          onclick="
            startWeakHunterGame()
          "
        >
          Розпочати полювання
        </button>

      </div>

    </div>
  `;
}


/* =====================================================
   ЗАПУСК 2 ГРИ
===================================================== */

function startWeakHunterGame() {
  stopGameVoice();


  cleanupWeakHunter();

  weakHunterState.timeLeft =
    WEAK_HUNTER_CONFIG.duration;

  weakHunterState.score = 0;
  weakHunterState.usedPasswords = new Set();

  weakHunterState.lives =
    WEAK_HUNTER_CONFIG.maxLives;

  weakHunterState.running = true;
  weakHunterState.finished = false;


  const gameArea =
    document.getElementById(
      "weakHunterGameArea"
    );

  const mentorStage =
    document.getElementById(
      "weakHunterMentorStage"
    );

  if (
    !gameArea ||
    !mentorStage
  ) {
    return;
  }


  mentorStage.classList.add(
    "hidden"
  );


  gameArea.innerHTML = `

    <div class="weak-hunter-hud">

      <div class="weak-hunter-hud-box">

        <span class="weak-hunter-hud-label">
          Час
        </span>

        <strong id="weakHunterTimer">
          00:30
        </strong>

      </div>


      <div class="weak-hunter-hud-box">

        <span class="weak-hunter-hud-label">
          Знайдено
        </span>

        <strong id="weakHunterScore">
          0 / ${WEAK_HUNTER_CONFIG.targetScore}
        </strong>

      </div>


      <div class="weak-hunter-hud-box">

        <span class="weak-hunter-hud-label">
          Життя
        </span>

        <div
          id="weakHunterLives"
          class="weak-hunter-lives"
        >
          ${renderWeakHunterLives()}
        </div>

      </div>

    </div>


    <div
      id="weakHunterPasswords"
      class="weak-hunter-password-zone"
    ></div>


    <div
      class="weak-hunter-center-crystal-wrap"
    >

      <div
        id="weakHunterCrystalGlow"
        class="weak-hunter-crystal-glow"
      ></div>

      <img
        id="weakHunterCenterCrystal"
        class="weak-hunter-center-crystal"
        src="${ASSETS.yellowOn}"
        alt="Жовтий кристал"
      >

    </div>


    <div
      id="weakHunterMessage"
      class="weak-hunter-message"
    ></div>
  `;


  updateWeakHunterHud();

  playSound("click");


  for (
    let i = 0;
    i < 5;
    i += 1
  ) {

    window.setTimeout(() => {

      if (
        weakHunterState.running
      ) {

        spawnWeakHunterPassword();
      }

    }, i * 170);
  }


  weakHunterState.spawnId =
    window.setInterval(
      spawnWeakHunterPassword,
      WEAK_HUNTER_CONFIG
        .spawnInterval
    );


  weakHunterState.timerId =
    window.setInterval(() => {

      weakHunterState.timeLeft -= 1;

      updateWeakHunterHud();

      if (
        weakHunterState.timeLeft <= 0
      ) {

        failWeakHunter(
          "Час завершився. Спробуй ще раз!"
        );
      }

    }, 1000);
}


/* =====================================================
   ЖИТТЯ-КРИСТАЛИ
===================================================== */

function renderWeakHunterLives() {

  let html = "";

  for (
    let i = 0;
    i <
      WEAK_HUNTER_CONFIG.maxLives;
    i += 1
  ) {

    html += `

      <img
        src="${ASSETS.yellowOn}"
        class="
          weak-hunter-life-crystal
          ${
            i <
            weakHunterState.lives
              ? "active"
              : "inactive"
          }
        "
        alt=""
      >
    `;
  }

  return html;
}


/* =====================================================
   ЛІТАЮЧІ ПАРОЛІ
===================================================== */

function spawnWeakHunterPassword() {

  if (
    !weakHunterState.running ||
    weakHunterState.finished
  ) {
    return;
  }


  const zone =
    document.getElementById(
      "weakHunterPasswords"
    );

  if (!zone) return;


  if (
    zone.querySelectorAll(
      ".weak-hunter-password"
    ).length >=
    WEAK_HUNTER_CONFIG
      .maxPasswordsOnScreen
  ) {
    return;
  }


  const passwordData =
    getRandomWeakHunterPassword();
  if(!passwordData)return;

  const element =
    document.createElement(
      "button"
    );


  /*
    ВАЖЛИВО:
    слабкі та сильні паролі
    МАЮТЬ ОДНАКОВИЙ КЛАС І КОЛІР.
  */

  element.className =
    "weak-hunter-password";

  element.type = "button";

  element.textContent =
    passwordData.value;


  const startX =
    randomWeakHunterNumber(
      8,
      78
    );

  const startY =
    randomWeakHunterNumber(
      18,
      74
    );

  const moveX =
    randomWeakHunterNumber(
      -120,
      120
    );

  const moveY =
    randomWeakHunterNumber(
      -80,
      80
    );

  const rotation =
    randomWeakHunterNumber(
      -10,
      10
    );

  const lifetime =
    randomWeakHunterNumber(
      4800,
      6800
    );


  element.style.left =
    `${startX}%`;

  element.style.top =
    `${startY}%`;

  element.style.setProperty(
    "--weak-hunter-move-x",
    `${moveX}px`
  );

  element.style.setProperty(
    "--weak-hunter-move-y",
    `${moveY}px`
  );

  element.style.setProperty(
    "--weak-hunter-rotation",
    `${rotation}deg`
  );

  element.style.setProperty(
    "--weak-hunter-duration",
    `${lifetime}ms`
  );


  element.addEventListener(
    "click",
    () => {

      handleWeakHunterPassword(
        element,
        passwordData
      );
    }
  );


  zone.appendChild(element);


  const timeout =
    window.setTimeout(() => {

      expireWeakHunterPassword(
        element
      );

    }, lifetime);


  weakHunterState
    .passwordTimeouts
    .push(timeout);
}


/* =====================================================
   ВИПАДКОВИЙ ПАРОЛЬ
===================================================== */

function getRandomWeakHunterPassword() {
  const used=weakHunterState.usedPasswords||(weakHunterState.usedPasswords=new Set());
  const weak=Math.random()<.69;
  let available=WEAK_HUNTER_PASSWORDS.filter(x=>x.weak===weak&&!used.has(x.value));
  if(!available.length)available=WEAK_HUNTER_PASSWORDS.filter(x=>!used.has(x.value));
  if(!available.length)return null;
  const pick=available[Math.floor(Math.random()*available.length)];used.add(pick.value);return pick;
}


/* =====================================================
   КЛІК ПО ПАРОЛЮ
===================================================== */

function handleWeakHunterPassword(
  element,
  data
) {

  if (
    !weakHunterState.running ||
    weakHunterState.finished ||
    element.classList.contains(
      "destroyed"
    )
  ) {
    return;
  }


  element.classList.add(
    "destroyed"
  );

  element.disabled = true;


  if (data.weak) {

    playSound("correct");

    weakHunterState.score += 1;

    element.classList.add(
      "correct-hit"
    );

    createWeakHunterParticles(
      element,
      "gold"
    );

    showWeakHunterMessage(
      "+1",
      "success"
    );

    pulseWeakHunterCrystal(
      "success"
    );

    updateWeakHunterHud();


    if (
      weakHunterState.score >=
      WEAK_HUNTER_CONFIG.targetScore
    ) {

      window.setTimeout(
        completeWeakHunter,
        250
      );
    }

  } else {

    playSound("wrong");

    element.classList.add(
      "wrong-hit"
    );

    createWeakHunterParticles(
      element,
      "red"
    );

    showWeakHunterMessage(
      "Це сильний пароль!",
      "error"
    );

    loseWeakHunterLife();
  }


  window.setTimeout(() => {

    element.remove();

  }, 430);
}


/* =====================================================
   ПАРОЛЬ ЗНИК
===================================================== */

function expireWeakHunterPassword(
  element
) {

  if (
    !element ||
    !element.isConnected ||
    element.classList.contains(
      "destroyed"
    )
  ) {
    return;
  }

  element.classList.add(
    "expired"
  );

  window.setTimeout(() => {

    element.remove();

  }, 300);
}


/* =====================================================
   ВТРАТА ЖИТТЯ
===================================================== */

function loseWeakHunterLife() {

  if (
    !weakHunterState.running ||
    weakHunterState.finished
  ) {
    return;
  }


  weakHunterState.lives -= 1;

  updateWeakHunterHud();

  pulseWeakHunterCrystal(
    "damage"
  );


  if (
    weakHunterState.lives <= 0
  ) {

    window.setTimeout(() => {

      failWeakHunter(
        "Усі три кристали життя згасли."
      );

    }, 400);
  }
}


/* =====================================================
   HUD 2 ГРИ
===================================================== */

function updateWeakHunterHud() {

  const timer =
    document.getElementById(
      "weakHunterTimer"
    );

  const score =
    document.getElementById(
      "weakHunterScore"
    );

  const lives =
    document.getElementById(
      "weakHunterLives"
    );


  if (timer) {

    timer.textContent =
      `00:${String(
        Math.max(
          weakHunterState.timeLeft,
          0
        )
      ).padStart(2, "0")}`;

    timer.classList.toggle(
      "danger",
      weakHunterState.timeLeft <= 7
    );
  }


  if (score) {

    score.textContent =
      `${weakHunterState.score} / ${
        WEAK_HUNTER_CONFIG.targetScore
      }`;
  }


  if (lives) {

    lives.innerHTML =
      renderWeakHunterLives();
  }
}


/* =====================================================
   КРИСТАЛ — РЕАКЦІЯ
===================================================== */

function pulseWeakHunterCrystal(
  type
) {

  const crystal =
    document.getElementById(
      "weakHunterCenterCrystal"
    );

  if (!crystal) return;


  crystal.classList.remove(
    "weak-hunter-crystal-success-hit",
    "weak-hunter-crystal-damage-hit"
  );


  void crystal.offsetWidth;


  crystal.classList.add(
    type === "damage"
      ? "weak-hunter-crystal-damage-hit"
      : "weak-hunter-crystal-success-hit"
  );
}


/* =====================================================
   ПОВІДОМЛЕННЯ 2 ГРИ
===================================================== */

function showWeakHunterMessage(
  text,
  type = "success"
) {

  const message =
    document.getElementById(
      "weakHunterMessage"
    );

  if (!message) return;

  message.textContent =
    text;

  message.className =
    `weak-hunter-message ${type} active`;

  window.setTimeout(() => {

    message.classList.remove(
      "active"
    );

  }, 850);
}


/* =====================================================
   ЧАСТИНКИ
===================================================== */

function createWeakHunterParticles(
  target,
  type = "gold"
) {

  const area =
    document.getElementById(
      "weakHunterGameArea"
    );

  if (!area || !target) return;


  const targetRect =
    target.getBoundingClientRect();

  const areaRect =
    area.getBoundingClientRect();


  const centerX =
    targetRect.left -
    areaRect.left +
    targetRect.width / 2;

  const centerY =
    targetRect.top -
    areaRect.top +
    targetRect.height / 2;


  for (
    let i = 0;
    i < 9;
    i += 1
  ) {

    const particle =
      document.createElement(
        "span"
      );

    particle.className =
      `weak-hunter-particle ${type}`;

    particle.style.left =
      `${centerX}px`;

    particle.style.top =
      `${centerY}px`;

    particle.style.setProperty(
      "--particle-x",
      `${randomWeakHunterNumber(
        -70,
        70
      )}px`
    );

    particle.style.setProperty(
      "--particle-y",
      `${randomWeakHunterNumber(
        -70,
        70
      )}px`
    );

    area.appendChild(
      particle
    );

    window.setTimeout(() => {

      particle.remove();

    }, 700);
  }
}


/* =====================================================
   ПЕРЕМОГА 2 ГРИ
===================================================== */

function completeWeakHunter() {

  if (
    weakHunterState.finished
  ) {
    return;
  }


  weakHunterState.finished = true;
  weakHunterState.running = false;

  stopWeakHunterTimers();

  removeWeakHunterPasswords();

  playSound("correct");


  const progress =
    registerPasswordCastleTask(
      weakHunterState.levelId,
      weakHunterState.taskIndex
    );


  showWeakHunterEndOverlay({

    success: true,

    title:
      "Випробування пройдено!",

    text:
      `Ти знайшов / знайшла 15 слабких паролів. Жовтий кристал: ${progress}%.`,

    progress
  });
}


/* =====================================================
   ПРОГРАШ 2 ГРИ
===================================================== */

function failWeakHunter(
  message
) {

  if (
    weakHunterState.finished
  ) {
    return;
  }


  weakHunterState.finished = true;
  weakHunterState.running = false;

  stopWeakHunterTimers();

  removeWeakHunterPasswords();

  playSound("wrong");


  showWeakHunterEndOverlay({

    success: false,

    title:
      "Спробуй ще раз",

    text:
      message ||
      "Цього разу Мордор виявився швидшим.",

    progress: 0
  });
}


/* =====================================================
   ФІНАЛЬНЕ ВІКНО 2 ГРИ
===================================================== */

function showWeakHunterEndOverlay({
  success,
  title,
  text,
  progress
}) {

  const gameArea =
    document.getElementById(
      "weakHunterGameArea"
    );

  if (!gameArea) return;


  const overlay =
    document.createElement(
      "div"
    );

  overlay.className =
    `weak-hunter-end-overlay ${
      success
        ? "success"
        : "failure"
    }`;


  overlay.innerHTML = `

    <div class="weak-hunter-end-card">

      <div class="weak-hunter-end-icon">
        ${success ? "✨" : "💫"}
      </div>

      <h2>
        ${title}
      </h2>

      <p>
        ${text}
      </p>


      ${
        success
          ? `

            <button
              class="btn"
              onclick="
                finishWeakHunterAndReturn(
                  ${progress}
                )
              "
            >

              ${
                progress >= 100
                  ? "✨ Завершити рівень"
                  : "← Назад до випробувань"
              }

            </button>

          `
          : `

            <button
              class="btn"
              onclick="
                restartWeakHunter()
              "
            >
              Спробувати ще раз
            </button>

            <button
              class="btn"
              onclick="
                leaveWeakHunter()
              "
            >
              До випробувань
            </button>
          `
      }

    </div>
  `;


  gameArea.appendChild(
    overlay
  );
}


/* =====================================================
   ПОВЕРНЕННЯ 2 ГРИ
===================================================== */

function finishWeakHunterAndReturn(
  progress
) {

  const levelId =
    weakHunterState.levelId;

  cleanupWeakHunter();

  returnFromPasswordCastleTask(
    levelId,
    progress
  );
}


function restartWeakHunter() {

  playSound("click");

  startWeakHunterGame();
}


function leaveWeakHunter() {

  const levelId =
    weakHunterState.levelId;

  cleanupWeakHunter();

  playSound("click");

  showLevel(levelId);

  openChallenge(levelId);
}


function stopWeakHunterTimers() {

  if (weakHunterState.timerId) {

    window.clearInterval(
      weakHunterState.timerId
    );

    weakHunterState.timerId = null;
  }


  if (weakHunterState.spawnId) {

    window.clearInterval(
      weakHunterState.spawnId
    );

    weakHunterState.spawnId = null;
  }


  weakHunterState
    .passwordTimeouts
    .forEach(timeout => {

      window.clearTimeout(
        timeout
      );
    });


  weakHunterState
    .passwordTimeouts = [];
}


function removeWeakHunterPasswords() {

  document
    .querySelectorAll(
      ".weak-hunter-password"
    )
    .forEach(element => {

      element.classList.add(
        "expired"
      );

      window.setTimeout(() => {

        element.remove();

      }, 250);
    });
}


function cleanupWeakHunter() {

  stopWeakHunterTimers();

  weakHunterState.running =
    false;

  document
    .querySelectorAll(
      ".weak-hunter-password"
    )
    .forEach(element => {

      element.remove();
    });
}


function randomWeakHunterNumber(
  min,
  max
) {

  return Math.floor(
    Math.random() *
    (max - min + 1)
  ) + min;
}


/* =====================================================
   МІНІГРА 3 — МЕНЕДЖЕР КЛЮЧІВ
===================================================== */

const KEY_MANAGER_PASSWORDS = [

  "Dragon#Sky84",
  "Fox!River729",
  "Moon$Castle47"

];


let keyManagerState = {

  levelId: null,
  taskIndex: null,

  stage: 1,

  accounts: {
    roblox: null,
    tiktok: null,
    mail: null
  },

  finished: false,
  trapTriggered: false

};


let selectedKeyManagerPassword =
  null;

let selectedKeyManagerElement =
  null;


/* =====================================================
   ВІДКРИТТЯ 3 ГРИ
===================================================== */

function openKeyManager(
  levelId,
  taskIndex
) {

  closeModal();

  cleanupKeyManager();


  keyManagerState = {

    levelId,
    taskIndex,

    stage: 1,

    accounts: {
      roblox: null,
      tiktok: null,
      mail: null
    },

    finished: false,
    trapTriggered: false
  };


  app.innerHTML = `

    <section
      class="screen key-manager-screen"
      ${bg(ASSETS.keyManagerBg)}
    >

      <button
        class="btn key-manager-back"
        onclick="
          leaveKeyManager()
        "
      >
        ← До випробувань
      </button>


      <div
        class="key-manager-dark-overlay"
      ></div>


      <div
        id="keyManagerGameArea"
        class="key-manager-game-area"
      ></div>


      <div
        id="keyManagerMentorStage"
        class="key-manager-mentor-stage"
      >

        <button
          class="key-manager-mentor-button"
          onclick="
            showKeyManagerInstructions()
          "
        >

          <img
            class="key-manager-mentor"
            src="${ASSETS.totus}"
            alt="Тотус"
          >

        </button>


        <div class="key-manager-mentor-hint">
          Натисни на наставника
        </div>

      </div>

    </section>
  `;


  playSound("click");
}


/* =====================================================
   ТОТУС — 3 ГРА
===================================================== */

function showKeyManagerInstructions() {
  speakTaskRules();


  playSound("click");

  const stage =
    document.getElementById(
      "keyManagerMentorStage"
    );

  if (!stage) return;


  stage.innerHTML = `

    <div class="key-manager-dialog-scene">

      <img
        class="key-manager-dialog-mentor"
        src="${ASSETS.totus}"
        alt="Тотус"
      >

      <div class="key-manager-dialog">

        <h2>
          Менеджер ключів
        </h2>

        <p>
          Перед тобою три акаунти:
          <strong>
            Roblox, TikTok
            та особиста пошта.
          </strong>
        </p>

        <p>
          Мордор хоче переконати тебе,
          що одного пароля
          достатньо для всього.
        </p>

        <p>
          Перевір його пастку,
          створи різні ключі
          та обери безпечне місце
          для їх зберігання.
        </p>

        <button
          class="btn key-manager-start-button"
          onclick="
            startKeyManagerGame()
          "
        >
          Розпочати випробування
        </button>

      </div>

    </div>
  `;
}


/* =====================================================
   ЗАПУСК 3 ГРИ
===================================================== */

function startKeyManagerGame() {
  stopGameVoice();


  keyManagerState.stage = 1;

  keyManagerState.accounts = {
    roblox: null,
    tiktok: null,
    mail: null
  };

  keyManagerState.finished =
    false;

  keyManagerState.trapTriggered =
    false;

  selectedKeyManagerPassword =
    null;

  selectedKeyManagerElement =
    null;


  const gameArea =
    document.getElementById(
      "keyManagerGameArea"
    );

  const mentorStage =
    document.getElementById(
      "keyManagerMentorStage"
    );


  if (
    !gameArea ||
    !mentorStage
  ) {
    return;
  }


  mentorStage.classList.add(
    "hidden"
  );

  playSound("click");

  renderKeyManagerStageOne();
}


/* =====================================================
   HUD 3 ГРИ
===================================================== */

function renderKeyManagerHud() {

  return `

    <div class="key-manager-hud">

      <div class="key-manager-hud-box">

        <span class="key-manager-hud-label">
          Етап
        </span>

        <strong>
          ${keyManagerState.stage} / 3
        </strong>

      </div>


      <div class="key-manager-hud-box">

        <span class="key-manager-hud-label">
          Захищено
        </span>

        <strong id="keyManagerProtectedCount">
          ${getKeyManagerProtectedCount()} / 3
        </strong>

      </div>

    </div>
  `;
}


/* =====================================================
   ЕТАП 1 — ПАСТКА МОРДЕРА
===================================================== */

function renderKeyManagerStageOne() {

  keyManagerState.stage = 1;

  const area =
    document.getElementById(
      "keyManagerGameArea"
    );

  if (!area) return;


  area.innerHTML = `

    ${renderKeyManagerHud()}

    <div class="key-manager-stage-title">

      Мордор пропонує
      один пароль для всіх акаунтів.

      <br>

      Можеш дослідити пастку або одразу відмовитися від спільного пароля.

    </div>


    <button class="btn key-manager-refuse" onclick="keyManagerRefuseShared()">🛡️ Один пароль для всіх — це небезпечно!</button>
    ${renderKeyManagerAccounts()}

    <div class="key-manager-keys-zone">

      ${[1, 2, 3]
        .map(() => `

          <button
            class="key-manager-key"
            draggable="true"
            data-password="SuperNinja2026!"
            onclick="
              selectKeyManagerKey(this)
            "
            ondragstart="
              startKeyManagerDrag(event)
            "
          >
            SuperNinja2026!
          </button>

        `)
        .join("")}

    </div>


    <div
      id="keyManagerMessage"
      class="key-manager-message"
    ></div>
  `;


  setupKeyManagerDropZones();
}


/* =====================================================
   АКАУНТИ
===================================================== */

function renderKeyManagerAccounts() {

  return `

    <div class="key-manager-accounts">

      ${renderKeyManagerAccount(
        "roblox",
        "🎮",
        "Roblox"
      )}

      ${renderKeyManagerAccount(
        "tiktok",
        "🎵",
        "TikTok"
      )}

      ${renderKeyManagerAccount(
        "mail",
        "📧",
        "Особиста пошта"
      )}

    </div>
  `;
}


function renderKeyManagerAccount(
  id,
  icon,
  title
) {

  const password =
    keyManagerState.accounts[id];


  return `

    <div
      class="
        key-manager-account
        ${password ? "protected" : ""}
      "
      id="keyManagerAccount-${id}"
    >

      <div class="key-manager-account-icon">
        ${icon}
      </div>

      <div class="key-manager-account-name">
        ${title}
      </div>

      <div
        class="key-manager-drop-zone"
        data-account="${id}"

        ondragover="
          allowKeyManagerDrop(event)
        "

        ondragleave="
          leaveKeyManagerDrop(event)
        "

        ondrop="
          dropKeyManagerPassword(event)
        "

        onclick="
          dropSelectedKeyManagerPassword(
            '${id}'
          )
        "
      >

        ${
          password
            ? `🔐 ${password}`
            : "Перетягни ключ сюди"
        }

      </div>

    </div>
  `;
}


/* =====================================================
   DRAG 3 ГРИ
===================================================== */

function startKeyManagerDrag(
  event
) {

  const target =
    event.currentTarget;

  if (
    target.classList.contains(
      "used"
    )
  ) {
    return;
  }


  const password =
    target.dataset.password;


  event.dataTransfer.setData(
    "text/plain",
    password
  );


  selectedKeyManagerElement =
    target;

  selectedKeyManagerPassword =
    password;


  target.classList.add(
    "dragging"
  );
}


function allowKeyManagerDrop(
  event
) {

  event.preventDefault();

  event.currentTarget
    .classList.add(
      "drag-over"
    );
}


function leaveKeyManagerDrop(
  event
) {

  event.currentTarget
    .classList.remove(
      "drag-over"
    );
}


function dropKeyManagerPassword(
  event
) {

  event.preventDefault();

  const zone =
    event.currentTarget;

  zone.classList.remove(
    "drag-over"
  );


  const accountId =
    zone.dataset.account;


  const password =
    event.dataTransfer.getData(
      "text/plain"
    );


  handleKeyManagerPasswordDrop(
    accountId,
    password
  );
}


/* =====================================================
   КЛІК — МОБІЛЬНА ВЕРСІЯ
===================================================== */

function selectKeyManagerKey(
  element
) {

  if (
    element.classList.contains(
      "used"
    )
  ) {
    return;
  }


  document
    .querySelectorAll(
      ".key-manager-key"
    )
    .forEach(key => {

      key.classList.remove(
        "selected"
      );
    });


  selectedKeyManagerPassword =
    element.dataset.password;

  selectedKeyManagerElement =
    element;


  element.classList.add(
    "selected"
  );


  playSound("click");
}


function dropSelectedKeyManagerPassword(
  accountId
) {

  if (
    !selectedKeyManagerPassword
  ) {

    showKeyManagerMessage(
      "Спочатку обери ключ-пароль.",
      "error"
    );

    return;
  }


  handleKeyManagerPasswordDrop(
    accountId,
    selectedKeyManagerPassword
  );
}


/* =====================================================
   ОБРОБКА КЛЮЧА
===================================================== */

function handleKeyManagerPasswordDrop(
  accountId,
  password
) {

  if (
    keyManagerState.finished
  ) {
    return;
  }


  if (
    keyManagerState.stage === 1
  ) {

    handleKeyManagerTrap(
      accountId,
      password
    );

    return;
  }


  if (
    keyManagerState.stage === 2
  ) {

    handleKeyManagerStrongPassword(
      accountId,
      password
    );
  }
}


/* =====================================================
   ПАСТКА
===================================================== */

function handleKeyManagerTrap(
  accountId,
  password
) {

  if (
    keyManagerState.accounts[
      accountId
    ]
  ) {

    showKeyManagerMessage(
      "Цей акаунт уже має ключ.",
      "error"
    );

    return;
  }


  const used =
    Object.values(
      keyManagerState.accounts
    ).filter(Boolean);


  if (!used.includes(password)) {

    keyManagerState.accounts[
      accountId
    ] = password;

    playSound("correct");

    refreshKeyManagerAccounts();

    markSelectedKeyManagerKeyUsed();

    updateKeyManagerHud();

    showKeyManagerMessage(
      "Перший замок закрито.",
      "success"
    );

    return;
  }


  triggerKeyManagerTrap(
    accountId
  );
}


function triggerKeyManagerTrap(
  accountId
) {

  if (
    keyManagerState.trapTriggered
  ) {
    return;
  }


  keyManagerState.trapTriggered =
    true;

  playSound("wrong");


  const account =
    document.getElementById(
      `keyManagerAccount-${accountId}`
    );


  if (account) {

    account.classList.add(
      "danger"
    );
  }


  showKeyManagerMessage(
    "Пастка! Якщо один пароль зламають — під загрозою будуть усі акаунти.",
    "error"
  );


  window.setTimeout(() => {

    renderKeyManagerTrapLesson();

  }, 1700);
}


function renderKeyManagerTrapLesson() {

  const area =
    document.getElementById(
      "keyManagerGameArea"
    );

  if (!area) return;


  area.innerHTML = `

    <div class="key-manager-end-overlay">

      <div class="key-manager-end-card">

        <div class="key-manager-end-icon">
          ⚠️
        </div>

        <h2>
          Пастка Мордора!
        </h2>

        <p>
          Один пароль не можна
          використовувати
          для різних акаунтів.
        </p>

        <p>
          Якщо його викрадуть,
          злочинець спробує
          той самий пароль
          на інших сервісах.
        </p>

        <button
          class="btn"
          onclick="
            startKeyManagerStageTwo()
          "
        >
          Створити різні ключі
        </button>

      </div>

    </div>
  `;
}


/* =====================================================
   ЕТАП 2
===================================================== */

function startKeyManagerStageTwo() {

  playSound("click");

  keyManagerState.stage = 2;

  keyManagerState.accounts = {
    roblox: null,
    tiktok: null,
    mail: null
  };

  selectedKeyManagerPassword =
    null;

  selectedKeyManagerElement =
    null;


  const area =
    document.getElementById(
      "keyManagerGameArea"
    );

  if (!area) return;


  area.innerHTML = `

    ${renderKeyManagerHud()}

    <div class="key-manager-stage-title">

      Тепер розподіли
      три різні сильні паролі
      між трьома акаунтами.

    </div>


    ${renderKeyManagerAccounts()}


    <div class="key-manager-keys-zone">

      ${
        KEY_MANAGER_PASSWORDS
          .map(password => `

            <button
              class="key-manager-key"
              draggable="true"
              data-password="${password}"

              onclick="
                selectKeyManagerKey(this)
              "

              ondragstart="
                startKeyManagerDrag(event)
              "
            >
              ${password}
            </button>

          `)
          .join("")
      }

    </div>


    <div
      id="keyManagerMessage"
      class="key-manager-message"
    ></div>
  `;


  setupKeyManagerDropZones();
}


/* =====================================================
   РІЗНІ ПАРОЛІ
===================================================== */

function handleKeyManagerStrongPassword(
  accountId,
  password
) {

  if (
    keyManagerState.accounts[
      accountId
    ]
  ) {

    showKeyManagerMessage(
      "Цей акаунт уже захищено.",
      "error"
    );

    return;
  }


  const used =
    Object.values(
      keyManagerState.accounts
    ).filter(Boolean);


  if (
    used.includes(password)
  ) {

    playSound("wrong");

    showKeyManagerMessage(
      "Для кожного акаунта потрібен інший пароль.",
      "error"
    );

    return;
  }


  keyManagerState.accounts[
    accountId
  ] = password;


  playSound("correct");

  refreshKeyManagerAccounts();

  markPasswordKeyUsed(
    password
  );


  selectedKeyManagerPassword =
    null;

  selectedKeyManagerElement =
    null;


  updateKeyManagerHud();


  showKeyManagerMessage(
    "Акаунт захищено!",
    "success"
  );


  if (
    getKeyManagerProtectedCount() ===
    3
  ) {

    window.setTimeout(() => {

      startKeyManagerStageThree();

    }, 1000);
  }
}


/* =====================================================
   ВИКОРИСТАНИЙ КЛЮЧ
===================================================== */

function markPasswordKeyUsed(
  password
) {

  document
    .querySelectorAll(
      ".key-manager-key"
    )
    .forEach(key => {

      if (
        key.dataset.password ===
        password
      ) {

        key.classList.add(
          "used"
        );

        key.draggable = false;
      }
    });
}


function markSelectedKeyManagerKeyUsed() {

  if (
    !selectedKeyManagerElement
  ) {
    return;
  }


  selectedKeyManagerElement
    .classList.add(
      "used"
    );


  selectedKeyManagerElement
    .draggable = false;


  selectedKeyManagerPassword =
    null;

  selectedKeyManagerElement =
    null;
}


/* =====================================================
   ОНОВИТИ АКАУНТИ
===================================================== */

function refreshKeyManagerAccounts() {

  const accounts =
    document.querySelector(
      ".key-manager-accounts"
    );

  if (!accounts) return;


  accounts.outerHTML =
    renderKeyManagerAccounts();


  setupKeyManagerDropZones();
}


function getKeyManagerProtectedCount() {

  return Object.values(
    keyManagerState.accounts
  ).filter(Boolean).length;
}


function updateKeyManagerHud() {

  const counter =
    document.getElementById(
      "keyManagerProtectedCount"
    );

  if (counter) {

    counter.textContent =
      `${getKeyManagerProtectedCount()} / 3`;
  }
}


function setupKeyManagerDropZones() {

  document
    .querySelectorAll(
      ".key-manager-drop-zone"
    )
    .forEach(zone => {

      zone.addEventListener(
        "dragover",
        event => {

          event.preventDefault();
        }
      );
    });
}


/* =====================================================
   ЕТАП 3 — ЗБЕРІГАННЯ
===================================================== */

function startKeyManagerStageThree() {

  keyManagerState.stage = 3;

  playSound("correct");


  const area =
    document.getElementById(
      "keyManagerGameArea"
    );

  if (!area) return;


  area.innerHTML = `

    ${renderKeyManagerHud()}

    <div class="key-manager-stage-title">

      Три акаунти захищено.

      <br>

      Де безпечно
      зберігати паролі?

    </div>


    <div class="key-manager-storage-options">

      <button
        class="key-manager-storage-option"
        onclick="
          chooseKeyManagerStorage(
            this,
            'stickers'
          )
        "
      >

        <div class="key-manager-storage-icon">
          📝
        </div>

        <div class="key-manager-storage-title">
          Стікери під клавіатурою
        </div>

      </button>


      <button
        class="key-manager-storage-option"
        onclick="
          chooseKeyManagerStorage(
            this,
            'notes'
          )
        "
      >

        <div class="key-manager-storage-icon">
          📱
        </div>

        <div class="key-manager-storage-title">
          Звичайні нотатки
          у телефоні
        </div>

      </button>


      <button
        class="key-manager-storage-option"
        onclick="
          chooseKeyManagerStorage(
            this,
            'manager'
          )
        "
      >

        <div class="key-manager-storage-icon">
          🛡️
        </div>

        <div class="key-manager-storage-title">
          Захищений менеджер паролів
        </div>

      </button>

    </div>


    <div
      id="keyManagerMessage"
      class="key-manager-message"
    ></div>
  `;
}


/* =====================================================
   ВИБІР СХОВИЩА
===================================================== */

function chooseKeyManagerStorage(
  element,
  type
) {

  if (
    keyManagerState.finished
  ) {
    return;
  }


  if (
    type === "manager"
  ) {

    playSound("correct");

    element.classList.add(
      "correct"
    );

    showKeyManagerMessage(
      "Так! Менеджер паролів — безпечніше місце для зберігання ключів.",
      "success"
    );


    window.setTimeout(() => {

      completeKeyManager();

    }, 900);

    return;
  }


  playSound("wrong");

  element.classList.add(
    "wrong"
  );


  showKeyManagerMessage(

    type === "stickers"
      ? "Стікер можуть побачити або загубити."
      : "Звичайні нотатки не призначені для безпечного зберігання паролів.",

    "error"
  );


  window.setTimeout(() => {

    element.classList.remove(
      "wrong"
    );

  }, 800);
}


/* =====================================================
   ПЕРЕМОГА 3 ГРИ
===================================================== */

function completeKeyManager() {

  if (
    keyManagerState.finished
  ) {
    return;
  }


  keyManagerState.finished =
    true;


  playSound("correct");


  const progress =
    registerPasswordCastleTask(
      keyManagerState.levelId,
      keyManagerState.taskIndex
    );


  const area =
    document.getElementById(
      "keyManagerGameArea"
    );

  if (!area) return;


  area.innerHTML = `

    <div class="key-manager-end-overlay">

      <div class="key-manager-end-card">

        <div class="key-manager-end-icon">
          ✨
        </div>

        <h2>
          Випробування пройдено!
        </h2>

        <p>
          Усі акаунти отримали
          різні сильні паролі,
          а ключі збережено безпечно.
        </p>

        <p class="key-manager-fanfare">
          Жовтий кристал:
          ${progress}%
        </p>

        <button
          class="btn"
          onclick="
            finishKeyManagerAndReturn(
              ${progress}
            )
          "
        >

          ${
            progress >= 100
              ? "✨ Завершити рівень"
              : "← Назад до випробувань"
          }

        </button>

      </div>

    </div>
  `;
}


/* =====================================================
   ПОВІДОМЛЕННЯ 3 ГРИ
===================================================== */

function showKeyManagerMessage(
  text,
  type = "success"
) {

  const message =
    document.getElementById(
      "keyManagerMessage"
    );

  if (!message) return;


  message.textContent =
    text;

  message.className =
    `key-manager-message ${type} active`;


  window.setTimeout(() => {

    message.classList.remove(
      "active"
    );

  }, 1250);
}


/* =====================================================
   ВИХІД 3 ГРИ
===================================================== */

function finishKeyManagerAndReturn(
  progress
) {

  const levelId =
    keyManagerState.levelId;

  cleanupKeyManager();

  returnFromPasswordCastleTask(
    levelId,
    progress
  );
}


function leaveKeyManager() {

  const levelId =
    keyManagerState.levelId;

  cleanupKeyManager();

  playSound("click");

  showLevel(levelId);

  openChallenge(levelId);
}


function cleanupKeyManager() {

  selectedKeyManagerPassword =
    null;

  selectedKeyManagerElement =
    null;
}


/* =====================================================
   МІНІГРА 4 — СИНХРОННИЙ КЛЮЧ / 2FA
===================================================== */
let syncKeyState = {

  levelId: null,
  taskIndex: null,

  stage: "intro",

  activeCode: "",
  codeSeconds: 7,

  attack: 0,

  gameEnded: false,

  codeTimer: null,
  attackTimer: null

};


/* =====================================================
   ВІДКРИТТЯ 4 ГРИ
===================================================== */

function openSyncKeyGame(
  levelId,
  taskIndex
) {

  closeModal();

  clearSyncKeyTimers();


  syncKeyState = {

    levelId,
    taskIndex,

    stage: "intro",

    activeCode: "",
    codeSeconds: 7,

    attack: 0,

    gameEnded: false,

    codeTimer: null,
    attackTimer: null

  };


  app.innerHTML = `

    <section
      class="screen sync-key-screen"
      ${bg(ASSETS.syncKeyBg)}
    >

      <button
        class="btn sync-key-back"
        onclick="leaveSyncKeyGame()"
      >
        ← До випробувань
      </button>


      <div
        class="sync-key-dark-overlay"
      ></div>


      <div
        id="syncKeyGameArea"
        class="sync-key-game-area"
      ></div>


      <div
        id="syncKeyMentorStage"
        class="weak-hunter-mentor-stage"
      >

        <button
          type="button"
          class="weak-hunter-mentor-button"
          onclick="showSyncKeyInstructions()"
          aria-label="Натисни на наставника Тотуса"
        >

          <img
            class="weak-hunter-mentor"
            src="${ASSETS.totus}"
            alt="Наставник Тотус"
          >

        </button>


        <div class="weak-hunter-mentor-hint">
          Натисни на наставника
        </div>

      </div>

    </section>
  `;


  playSound("click");
}


/* =====================================================
   ТОТУС — ПРАВИЛА 4 ГРИ
===================================================== */

function showSyncKeyInstructions() {
  speakTaskRules();


  playSound("click");


  const stage =
    document.getElementById(
      "syncKeyMentorStage"
    );


  if (!stage) return;


  stage.innerHTML = `

    <div class="weak-hunter-dialog-scene">

      <img
        class="weak-hunter-dialog-mentor"
        src="${ASSETS.totus}"
        alt="Наставник Тотус"
      >


      <div class="weak-hunter-dialog">

        <h2>
          Синхронний ключ
        </h2>

        <p>
          Мордор намагається
          увійти до акаунта героя.
        </p>

        <p>
          Спочатку виріши,
          чи потрібно дозволяти
          невідомий вхід.
        </p>

        <p>
          Потім використай
          <strong>
            другий фактор захисту
          </strong>
          і введи актуальний код.
        </p>

        <p>
          Код змінюється кожні
          <strong>7 секунд</strong>,
          тому будь уважним.
        </p>


        <div class="weak-hunter-rules">

          <span>
            🔐 Заблокуй чужий вхід
          </span>

          <span>
            📱 Перевір код
          </span>

          <span>
            ⏱️ Код змінюється
          </span>

        </div>


        <button
          type="button"
          class="btn weak-hunter-start-button"
          onclick="startSyncKeyGame()"
        >
          Розпочати випробування
        </button>

      </div>

    </div>
  `;
}


/* =====================================================
   ЗАПУСК 4 ГРИ
===================================================== */

function startSyncKeyGame() {
  stopGameVoice();


  clearSyncKeyTimers();


  syncKeyState.stage =
    "push";

  syncKeyState.activeCode =
    "";

  syncKeyState.codeSeconds =
    7;

  syncKeyState.attack =
    0;

  syncKeyState.gameEnded =
    false;


  const mentorStage =
    document.getElementById(
      "syncKeyMentorStage"
    );


  const gameArea =
    document.getElementById(
      "syncKeyGameArea"
    );


  if (
    !gameArea ||
    !mentorStage
  ) {
    return;
  }


  mentorStage.classList.add(
    "hidden"
  );


  gameArea.innerHTML = `

    <header class="cyber-game-hud sync-unified-hud">
      <button class="btn" onclick="leaveSyncKeyGame()">← До випробувань</button>
      <div class="game-hud-title">Синхронний ключ</div>
    </header>

    <div class="sync-key-game">

      <div class="sync-computer-side">

        <div class="sync-computer">

          <div class="sync-computer-label">
            Комп'ютер Замку
          </div>


          <h3>
            🔐 Вхід до системи
          </h3>


          <p class="sync-computer-text">
            Мордор намагається отримати доступ.
            Використай смартфон Героя,
            щоб захистити систему.
          </p>


          <div class="sync-attack-box">

            <div class="sync-attack-heading">

              <span>
                ⚠️ АТАКА МОРДЕРА
              </span>

              <span id="syncAttackPercent">
                0%
              </span>

            </div>


            <div class="sync-attack-track">

              <div
                class="sync-attack-bar"
                id="syncAttackBar"
              ></div>

            </div>

          </div>


          <label class="sync-code-label">
            Код підтвердження
          </label>


          <input
            id="syncCodeInput"
            class="sync-code-input"
            type="text"
            inputmode="numeric"
            maxlength="6"
            autocomplete="off"
            placeholder="••••••"
            disabled
          >


          <button
            id="syncSubmitButton"
            class="sync-submit"
            onclick="checkSyncCode()"
            disabled
          >
            ПІДТВЕРДИТИ
          </button>


          <div
            id="syncComputerMessage"
            class="sync-computer-message"
          ></div>

        </div>

      </div>


      <div class="sync-phone-side">

        <div class="sync-phone">

          <div class="sync-phone-screen">

            <div class="sync-phone-status">

              <span>
                Смартфон Героя
              </span>

              <span>
                🔒 2FA
              </span>

            </div>


            <div
              id="syncPhoneContent"
            ></div>

          </div>

        </div>

      </div>

    </div>
  `;


  const input =
    document.getElementById(
      "syncCodeInput"
    );


  if (input) {

    input.addEventListener(
      "input",
      function () {

        this.value =
          this.value
            .replace(/\D/g, "")
            .slice(0, 6);

      }
    );


    input.addEventListener(
      "keydown",
      event => {

        if (
          event.key === "Enter"
        ) {

          checkSyncCode();

        }

      }
    );

  }


  renderSyncPush();

  updateSyncAttackUI();

  playSound("click");
}


/* =====================================================
   PUSH-ПОВІДОМЛЕННЯ
===================================================== */

function renderSyncPush() {

  const phone =
    document.getElementById(
      "syncPhoneContent"
    );


  if (!phone) return;


  phone.innerHTML = `

    <div class="sync-push-card">

      <div class="sync-alert-icon">
        ⚠️
      </div>


      <h4>
        Спроба входу
      </h4>


      <div class="sync-device-info">

        <strong>
          Новий вхід у систему
        </strong>

        <br><br>

        Пристрій:
        <strong>
          Невідомий ПК
        </strong>

        <br>

        Локація:
        <strong>
          Невідома
        </strong>

      </div>


      <div class="sync-push-question">
        Це ви?
      </div>


      <div class="sync-phone-buttons">

        <button
          class="sync-allow"
          onclick="allowUnknownLogin()"
        >
          ✓ ДОЗВОЛИТИ
        </button>


        <button
          class="sync-block"
          onclick="blockUnknownLogin()"
        >
          ✕ ЗАБЛОКУВАТИ
        </button>

      </div>

    </div>
  `;
}


/* =====================================================
   НЕПРАВИЛЬНА ДІЯ
===================================================== */

function allowUnknownLogin() {

  if (syncKeyState.gameEnded
  ) {
    return;
  }


  const message =
    document.getElementById(
      "syncComputerMessage"
    );


  if (message) {

    message.textContent =
      "⚠️ Це невідомий пристрій! Не дозволяй такий вхід.";

    message.className =
      "sync-computer-message error";

  }


  increaseSyncAttack(18);

  playSound("wrong");
}


/* =====================================================
   ПРАВИЛЬНА ДІЯ
===================================================== */

function blockUnknownLogin() {

  if (
    syncKeyState.gameEnded
  ) {
    return;
  }


  syncKeyState.stage =
    "code";


  const message =
    document.getElementById(
      "syncComputerMessage"
    );


  if (message) {

    message.textContent =
      "✓ Невідомий вхід заблоковано. Тепер підтвердь свій вхід кодом.";

    message.className =
      "sync-computer-message success";

  }


  playSound("correct");


  window.setTimeout(() => {

    renderSyncCodeStage();

    startSyncAttack();

  }, 700);
}


/* =====================================================
   ГЕНЕРАЦІЯ КОДУ
===================================================== */

function generateSyncCode() {

  const number =
    Math.floor(
      100000 +
      Math.random() * 900000
    );


  syncKeyState.activeCode =
    String(number);


  return syncKeyState.activeCode;
}


/* =====================================================
   ЕКРАН КОДУ
===================================================== */

function renderSyncCodeStage() {

  if (
    syncKeyState.gameEnded
  ) {
    return;
  }


  generateSyncCode();


  const phone =
    document.getElementById(
      "syncPhoneContent"
    );


  if (!phone) return;


  phone.innerHTML = `

    <div class="sync-code-card">

      <div class="sync-shield">
        🔐
      </div>


      <h4>
        Код синхронізації
      </h4>


      <p class="sync-code-help">
        Введи цей код
        на комп'ютері,
        поки він не змінився.
      </p>


      <div
        id="syncLiveCode"
        class="sync-live-code"
        onclick="copySyncCodeToInput()"
      >
        ${formatSyncCode(
          syncKeyState.activeCode
        )}
      </div>


      <div class="sync-code-countdown">

        Новий код через

        <span
          id="syncCodeSeconds"
          class="sync-code-seconds"
        >
          7
        </span>

        с

      </div>


      <div class="sync-mini-track">

        <div
          id="syncMiniBar"
          class="sync-mini-bar"
        ></div>

      </div>

    </div>
  `;


  const input =
    document.getElementById(
      "syncCodeInput"
    );


  const button =
    document.getElementById(
      "syncSubmitButton"
    );


  if (input) {

    input.disabled = false;

    input.value = "";

    input.focus();

  }


  if (button) {

    button.disabled = false;

  }


  startCodeCountdown();
}


/* =====================================================
   ФОРМАТ КОДУ
===================================================== */

function formatSyncCode(code) {

  return (
    code.slice(0, 3) +
    " " +
    code.slice(3)
  );
}


/* =====================================================
   ТАЙМЕР КОДУ
===================================================== */

function startCodeCountdown() {

  clearInterval(
    syncKeyState.codeTimer
  );


  syncKeyState.codeSeconds =
    7;


  const startedAt =
    Date.now();


  syncKeyState.codeTimer =
    setInterval(() => {

      if (
        syncKeyState.gameEnded ||
        syncKeyState.stage !== "code"
      ) {

        clearInterval(
          syncKeyState.codeTimer
        );

        syncKeyState.codeTimer =
          null;

        return;
      }


      const elapsed =
        Date.now() -
        startedAt;


      const remaining =
        Math.max(
          0,
          7000 - elapsed
        );


      const seconds =
        Math.ceil(
          remaining / 1000
        );


      syncKeyState.codeSeconds =
        seconds;


      const secondsNode =
        document.getElementById(
          "syncCodeSeconds"
        );
const miniBar =
        document.getElementById(
          "syncMiniBar"
        );


      if (secondsNode) {

        secondsNode.textContent =
          seconds;

      }


      if (miniBar) {

        miniBar.style.transformOrigin =
          "left center";

        miniBar.style.transform =
          `scaleX(${
            remaining / 7000
          })`;

      }


      if (
        remaining <= 0
      ) {

        clearInterval(
          syncKeyState.codeTimer
        );

        syncKeyState.codeTimer =
          null;

        changeSyncCode();

      }

    }, 50);
}


/* =====================================================
   ЗМІНА КОДУ
===================================================== */

function changeSyncCode() {

  if (
    syncKeyState.gameEnded ||
    syncKeyState.stage !== "code"
  ) {
    return;
  }


  generateSyncCode();


  const code =
    document.getElementById(
      "syncLiveCode"
    );


  if (code) {

    code.textContent =
      formatSyncCode(
        syncKeyState.activeCode
      );


    code.animate(
      [
        {
          transform: "scale(0.9)",
          opacity: 0.45
        },
        {
          transform: "scale(1.08)",
          opacity: 1
        },
        {
          transform: "scale(1)",
          opacity: 1
        }
      ],
      {
        duration: 300
      }
    );

  }


  startCodeCountdown();
}


/* =====================================================
   КЛІК ПО КОДУ
===================================================== */

function copySyncCodeToInput() {

  if (
    syncKeyState.stage !== "code" ||
    syncKeyState.gameEnded
  ) {
    return;
  }


  const input =
    document.getElementById(
      "syncCodeInput"
    );


  if (!input) return;


  input.value =
    syncKeyState.activeCode;


  input.focus();
}


/* =====================================================
   ПЕРЕВІРКА КОДУ
===================================================== */

function checkSyncCode() {

  if (
    syncKeyState.stage !== "code" ||
    syncKeyState.gameEnded
  ) {
    return;
  }


  const input =
    document.getElementById(
      "syncCodeInput"
    );


  const message =
    document.getElementById(
      "syncComputerMessage"
    );


  if (
    !input ||
    !message
  ) {
    return;
  }


  const entered =
    input.value.trim();


  if (
    entered.length !== 6
  ) {

    message.textContent =
      "Введи всі 6 цифр коду.";

    message.className =
      "sync-computer-message error";

    playSound("wrong");

    shakeSyncInput();

    return;
  }


  if (
    entered ===
    syncKeyState.activeCode
  ) {

    input.classList.remove(
      "sync-wrong"
    );

    input.classList.add(
      "sync-correct"
    );


    message.textContent =
      "✓ Код підтверджено!";

    message.className =
      "sync-computer-message success";


    playSound("correct");


    winSyncKeyGame();

    return;
  }


  input.value = "";


  message.textContent =
    "⚠️ Код неправильний або вже змінився. Перевір актуальний код.";

  message.className =
    "sync-computer-message error";


  playSound("wrong");


  increaseSyncAttack(10);

  shakeSyncInput();
}


/* =====================================================
   ТРЯСКА КОДУ
===================================================== */

function shakeSyncInput() {

  const input =
    document.getElementById(
      "syncCodeInput"
    );


  if (!input) return;


  input.classList.remove(
    "sync-wrong"
  );


  void input.offsetWidth;


  input.classList.add(
    "sync-wrong"
  );
}


/* =====================================================
   АТАКА МОРДЕРА
===================================================== */

function startSyncAttack() {

  clearInterval(
    syncKeyState.attackTimer
  );


  syncKeyState.attackTimer =
    setInterval(() => {

      if (
        syncKeyState.gameEnded
      ) {

        clearInterval(
          syncKeyState.attackTimer
        );

        syncKeyState.attackTimer =
          null;

        return;
      }


      let speed =
        0.35;


      if (
syncKeyState.attack >= 40
      ) {

        speed =
          0.55;

      }


      if (
        syncKeyState.attack >= 70
      ) {

        speed =
          0.75;

      }


      increaseSyncAttack(
        speed
      );

    }, 150);
}


/* =====================================================
   ЗБІЛЬШЕННЯ АТАКИ
===================================================== */

function increaseSyncAttack(
  amount
) {

  if (
    syncKeyState.gameEnded
  ) {
    return;
  }


  syncKeyState.attack =
    Math.min(
      100,
      syncKeyState.attack +
      amount
    );


  updateSyncAttackUI();


  if (
    syncKeyState.attack >= 100
  ) {

    loseSyncKeyGame();

  }
}


/* =====================================================
   HUD АТАКИ
===================================================== */
function updateSyncAttackUI() {

  const bar =
    document.getElementById(
      "syncAttackBar"
    );

  const percent =
    document.getElementById(
      "syncAttackPercent"
    );

  if (bar) {

    bar.style.width =
      syncKeyState.attack + "%";
  }

  if (percent) {

    percent.textContent =
      Math.round(
        syncKeyState.attack
      ) + "%";
  }
}
/* =====================================================
   ПЕРЕМОГА 4 ГРИ
===================================================== */

function winSyncKeyGame() {

  if (
    syncKeyState.gameEnded
  ) {
    return;
  }


  syncKeyState.gameEnded =
    true;


  clearSyncKeyTimers();


  const progress =
    registerPasswordCastleTask(
      syncKeyState.levelId,
      syncKeyState.taskIndex
    );


  window.setTimeout(() => {

    showSyncVictory(
      progress
    );

  }, 500);
}


/* =====================================================
   ВІКНО ПЕРЕМОГИ 4 ГРИ
===================================================== */

function showSyncVictory(
  progress
) {

  const area =
    document.getElementById(
      "syncKeyGameArea"
    );


  if (!area) return;


  const overlay =
    document.createElement(
      "div"
    );


  overlay.className =
    "sync-result-overlay";


  overlay.innerHTML = `

    <div class="safe-builder-end-card">

      <div class="safe-builder-end-icon">
        🛡️
      </div>


      <h2>
        Випробування пройдено!
      </h2>


      <p>
        Невідомий вхід заблоковано,
        а особу підтверджено
        другим фактором захисту.
      </p>


      <p>
        Жовтий кристал:
        <strong>
          ${progress}%
        </strong>
      </p>


      <button
        class="btn"
        onclick="
          finishSyncKeyAndReturn(
            ${progress}
          )
        "
      >

        ${
          progress >= 100
            ? "✨ ЗАВЕРШИТИ РІВЕНЬ"
            : "← ДО ВИПРОБУВАНЬ"
        }

      </button>

    </div>
  `;


  area.appendChild(
    overlay
  );
}


/* =====================================================
   ПРОГРАШ 4 ГРИ
===================================================== */

function loseSyncKeyGame() {

  if (
    syncKeyState.gameEnded
  ) {
    return;
  }


  syncKeyState.gameEnded =
    true;


  clearSyncKeyTimers();


  const area =
    document.getElementById(
      "syncKeyGameArea"
    );


  if (!area) return;


  const overlay =
    document.createElement(
      "div"
    );


  overlay.className =
    "sync-result-overlay";


  overlay.innerHTML = `

    <div class="sync-result-card">

      <div class="sync-result-icon">
        💥
      </div>


      <h2>
        Мордор майже прорвався!
      </h2>


      <p>
        Заблокуй невідомий вхід
        і встигни підтвердити
        актуальний код.
      </p>


      <button
        class="sync-result-button"
        onclick="restartSyncKeyGame()"
      >
        СПРОБУВАТИ ЩЕ РАЗ
      </button>


      <button
        class="sync-result-button secondary"
        onclick="leaveSyncKeyGame()"
      >
        ДО ВИПРОБУВАНЬ
      </button>

    </div>
  `;


  area.appendChild(
    overlay
  );
}


/* =====================================================
   ПЕРЕЗАПУСК 4 ГРИ
 ===================================================== */

function restartSyncKeyGame() {

  playSound("click");

  startSyncKeyGame();
}


/* =====================================================
   ПОВЕРНЕННЯ 4 ГРИ
===================================================== */

function finishSyncKeyAndReturn(
  progress
) {

  const levelId =
    syncKeyState.levelId;


  clearSyncKeyTimers();


  returnFromPasswordCastleTask(
    levelId,
    progress
  );
}


/* =====================================================
   ВИХІД ДО ВИПРОБУВАНЬ
===================================================== */

function leaveSyncKeyGame() {

  const levelId =
    syncKeyState.levelId;


  clearSyncKeyTimers();


  playSound("click");


  showLevel(levelId);

  openChallenge(levelId);
}


/* =====================================================
   ОЧИЩЕННЯ ТАЙМЕРІВ
===================================================== */

function clearSyncKeyTimers() {

  if (
    syncKeyState.codeTimer
  ) {

    clearInterval(
      syncKeyState.codeTimer
    );

    syncKeyState.codeTimer =
      null;

  }


  if (
    syncKeyState.attackTimer
  ) {

    clearInterval(
      syncKeyState.attackTimer
    );

    syncKeyState.attackTimer =
      null;

  }
}


/* =====================================================
   ФІНАЛ ЗАМКУ ПАРОЛІВ
===================================================== */

function showPasswordCastleFinal(
  levelId
) {
  speakLevelComplete(1);

  clearSyncKeyTimers();

  playSound("crystal");


  app.innerHTML = `

    <section
      class="screen password-final-screen"
      ${bg(ASSETS.level1)}
    >

      <div class="password-final-glow"></div>


      <div class="password-final-card">

        <div class="password-final-eyebrow">
          Локацію завершено
        </div>


        <img
          class="password-final-crystal-image"
          src="${ASSETS.yellowOn}"
          alt="Жовтий кристал"
        >


        <h1>
          Замок Паролів врятовано!
        </h1>


        <p class="password-final-dialogue">

          <strong>
            Тотус:
          </strong>

          <br><br>

          Фантастика, Герою!

          <br><br>

          Ти пройшов усі
          чотири випробування
          Замку Паролів.

          <br><br>

          Тепер ти знаєш,
          як створювати сильні паролі,
          розпізнавати слабкі,
          використовувати різні ключі
          та захищати акаунти
          другим фактором.

          <br><br>

          Жовтий кристал
          відновив свою силу!

        </p>


        <button
          class="password-final-map-button"
          onclick="
            finishPasswordCastleLevel(
              ${levelId}
            )
          "
        >
          🗺️ НА КАРТУ СВІТУ
        </button>

      </div>

    </section>
  `;


  createPasswordFinalParticles();
}


/* =====================================================
   ЧАСТИНКИ ФІНАЛУ
===================================================== */

function createPasswordFinalParticles() {

  const screen =
    document.querySelector(
      ".password-final-screen"
    );

  if (!screen) return;


  for (
    let i = 0;
    i < 35;
    i += 1
  ) {

    const particle =
      document.createElement(
        "div"
      );


    particle.className =
      "password-final-particle";


    particle.style.left =
      `${Math.random() * 100}%`;


    particle.style.top =
      `${35 +
      Math.random() * 65}%`;


    particle.style.animationDuration =
      `${3 +
      Math.random() * 5}s`;


    particle.style.animationDelay =
      `${Math.random() * 4}s`;


    const size =
      3 +
      Math.random() * 5;


    particle.style.width =
      `${size}px`;

    particle.style.height =
      `${size}px`;


    screen.appendChild(
      particle
    );
  }
}


/* =====================================================
   ЗАВЕРШЕННЯ РІВНЯ
===================================================== */

function finishPasswordCastleLevel(
  levelId
) {

  /*
    Якщо у тебе вже є
    своя система localStorage,
    ці записи можна залишити.
  */

  localStorage.setItem(
    "passwordCastleCompleted",
    "true"
  );


  localStorage.setItem(
    "yellowCrystalActivated",
    "true"
  );


  localStorage.setItem(
    "cyberCrystalsCount",
    "1"
  );


  if (
    !completedLevels.includes(
      levelId
    )
  ) {

    completedLevels.push(
      levelId
    );
  }


  playSound("click");


  if (
    typeof showMap ===
    "function"
  ) {

    showMap();

    return;
  }


  if (
    typeof openWorldMap ===
    "function"
  ) {

    openWorldMap();
  }
}


/* =====================================================
   ГЛОБАЛЬНІ ВИКЛИКИ
===================================================== */

window.openPasswordBuilder =
  openPasswordBuilder;

window.openWeakPasswordHunter =
  openWeakPasswordHunter;

window.openKeyManager =
  openKeyManager;

window.openSyncKeyGame =
  openSyncKeyGame;

window.showPasswordCastleFinal =
  showPasswordCastleFinal;

window.finishPasswordCastleLevel =
  finishPasswordCastleLevel;


/* =====================================================
   РІВЕНЬ 2 — ФОКСІТА
   ЛІС ПРИМАНОК
   4 МІНІГРИ
===================================================== */


/* =====================================================
   СПІЛЬНИЙ СТАН ФОКСІТИ
===================================================== */

let foxitaState = {
  levelId: 2,
  taskIndex: 0,
  step: 0,
  score: 0,
  selectedMail: null,
  phoneStage: 0
};


/* =====================================================
   ДАНІ МІНІІГОР
===================================================== */

const FOXITA_URLS = [
  {
    url: "https://youtube.com",
    dangerous: false
  },
  {
    url: "https://youtub3.com",
    dangerous: true
  },
  {
    url: "https://google.com",
    dangerous: false
  },
  {
    url: "https://g00gle-login.com",
    dangerous: true
  },
  {
    url: "https://instagram.com",
    dangerous: false
  },
  {
    url: "https://instagrarn-security.com",
    dangerous: true
  }
];


const FOXITA_MESSAGES = [
  {
    text:
      "🎁 Вітаємо! Ти виграв новий смартфон! Натисни просто зараз!",
    trap: true,
    hint:
      "Несподіваний подарунок і вимога діяти негайно — ознаки пастки."
  },
  {
    text:
      "Мамо, я вже закінчила уроки. Подзвони мені, коли зможеш 🙂",
    trap: false,
    hint:
      "Це звичайне особисте повідомлення без підозрілих прохань."
  },
  {
    text:
      "⚠️ Твій акаунт буде видалено через 10 хвилин! Увійди за посиланням.",
    trap: true,
    hint:
      "Тиск, страх і терміновість часто використовують шахраї."
  },
  {
    text:
      "Привіт! Завтра тренування починається о 16:00.",
    trap: false,
    hint:
      "Повідомлення не просить дані й не змушує переходити за посиланням."
  },
  {
    text:
      "🔐 Служба підтримки: надішли нам свій пароль для перевірки.",
    trap: true,
    hint:
      "Справжня служба підтримки не повинна просити твій пароль."
  }
];


const FOXITA_MAILS = [
  {
    from: "school@edu.ua",
    subject: "Розклад занять на завтра",
    text:
      "Привіт! Надсилаємо оновлений розклад занять.",
    phishing: false
  },
  {
    from: "gift-prize@win-now.xyz",
    subject: "🎁 ТИ ВИГРАВ ПРИЗ!",
    text:
      "Терміново відкрий посилання та введи дані картки.",
    phishing: true
  },
  {
    from: "coach@sportclub.ua",
    subject: "Зміна часу тренування",
    text:
      "Сьогодні тренування починається о 17:30.",
    phishing: false
  },
  {
    from: "security-account@verify-now.click",
    subject: "⚠️ Акаунт заблоковано",
    text:
      "Підтвердь пароль протягом 5 хвилин, інакше акаунт буде видалено.",
    phishing: true
  }
];


/* =====================================================
   ВІДКРИТИ ПОТРІБНУ МІНІІГРУ
===================================================== */


/* =====================================================
   ФОКСІТА — ВСТУП ПЕРЕД КОЖНОЮ МІНІІГРОЮ
===================================================== */

function openFoxitaGame(
  levelId,
  taskIndex
) {

  closeModal();

  foxitaState = {
    levelId,
    taskIndex,
    step: 0,
    score: 0,
    selectedMail: null,
    phoneStage: 0,
    lives: 3,
    busy: false,
    ended: false
  };


  const gameBackgrounds = [
    ASSETS.foxitaGame1Bg,
    ASSETS.foxitaGame2Bg,
    ASSETS.foxitaGame3Bg,
    ASSETS.foxitaGame4Bg
  ];


  const gameTitles = [
    "Сканер адреси",
    "Детектор емоцій Мордора",
    "Лист-пастка",
    "Безпечний клік"
  ];


  app.innerHTML = `

    <section
      class="screen foxita-game-screen foxita-intro-screen"
      ${bg(gameBackgrounds[taskIndex])}
    >

      <button
        class="btn foxita-back"
        onclick="leaveFoxitaGame()"
      >
        ← До випробувань
      </button>


      <div
        class="foxita-game-shade"
      ></div>


      <div
        id="foxitaMentorStage"
        class="foxita-mentor-stage"
      >

        <button
          type="button"
          class="foxita-mentor-button"
          onclick="showFoxitaInstructions()"
          aria-label="Натисни на наставницю Фоксіту"
        >

          <img
            class="foxita-mentor"
            src="${ASSETS.foxita}"
            alt="Наставниця Фоксіта"
          >

        </button>


        <div class="foxita-mentor-hint">
          Натисни на Фоксіту
        </div>


        <div class="foxita-intro-game-name">
          Випробування ${taskIndex + 1}
          <span>${gameTitles[taskIndex]}</span>
        </div>

      </div>

    </section>
  `;


  playSound("click");
}


/* =====================================================
   ФОКСІТА — ПРАВИЛА МІНІІГРИ
===================================================== */

function showFoxitaInstructions() {
  speakTaskRules();


  playSound("click");


  const stage =
    document.getElementById(
      "foxitaMentorStage"
    );


  if (!stage) return;


  const instructions = [

    {
      title: "Сканер адреси",

      text: `
        <p>
          У Лісі Приманок з'явилися
          підроблені адреси сайтів.
        </p>

        <p>
          Мордор змінює в них
          літери та цифри,
          щоб вони були схожі
          на справжні.
        </p>

        <p>
          <b>Твоє завдання:</b>
          уважно перевірити адреси
          та знайти всі пастки.
        </p>
      `
    },


    {
      title: "Детектор емоцій Мордора",

      text: `
        <p>
          Мордор знає,
          що страх, цікавість
          і подарунки змушують
          людей діяти поспіхом.
        </p>

        <p>
          Ти побачиш різні
          повідомлення.
        </p>

        <p>
          <b>Твоє завдання:</b>
          визначити,
          де справжнє повідомлення,
          а де пастка.
        </p>
      `
    },


    {
      title: "Лист-пастка",

      text: `
        <p>
          До поштової скриньки
          потрапили звичайні
          та фішингові листи.
        </p>

        <p>
          Перевіряй відправника,
          текст листа,
          термінові вимоги
          та прохання надати дані.
        </p>

        <p>
          <b>Твоє завдання:</b>
          безпечні листи залишити
          в пошті,
          а пастки відправити
          у смітник.
        </p>
      `
    },


    {
      title: "Безпечний клік",

      text: `
        <p>
          На телефон героя
          прийшло підозріле
          повідомлення про приз.
        </p>

        <p>
          Не натискай
          на небезпечне посилання.
        </p>

        <p>
          <b>Твоє завдання:</b>
          знайти безпечний спосіб
          поскаржитися
          на повідомлення
          та видалити його.
        </p>
      `
    }

  ];


  const current =
    instructions[
      foxitaState.taskIndex
    ];


  if (!current) return;


  stage.innerHTML = `

    <div class="foxita-dialog-scene">

      <img
        class="foxita-dialog-mentor"
        src="${ASSETS.foxita}"
        alt="Наставниця Фоксіта"
      >


      <div class="foxita-dialog">

        <div class="foxita-dialog-name">
          Фоксіта
        </div>


        <h2>
          ${current.title}
        </h2>


        <div class="foxita-dialog-text">
          ${current.text}
        </div>


        <button
          class="btn foxita-start-button"
          onclick="startFoxitaTask()"
        >
          ПОЧАТИ
        </button>

      </div>

    </div>
  `;
}


/* =====================================================
   ФОКСІТА — ЗАПУСК МІНІІГРИ ПІСЛЯ ПРАВИЛ
===================================================== */

function startFoxitaTask() {
  stopGameVoice();


  playSound("click");


  const taskIndex =
    foxitaState.taskIndex;


  if (taskIndex === 0) {

    openFoxitaScanner();

    return;
  }


  if (taskIndex === 1) {

    openFoxitaEmotionDetector();

    return;
  }


  if (taskIndex === 2) {

    openFoxitaMailTrap();

    return;
  }


  if (taskIndex === 3) {

    openFoxitaSafeClick();

  }

}

/* =====================================================
   СПІЛЬНА КНОПКА НАЗАД
===================================================== */

function leaveFoxitaGame() {

  playSound("click");

  showLevel(2);

  openChallenge(2);
}


/* =====================================================
   ПРОГРЕС ФОКСІТИ
===================================================== */

function registerFoxitaTask(
  taskIndex
) {

  const levelId = 2;


  if (!completedTasks[levelId]) {

    completedTasks[levelId] = [];
  }


  if (
    !completedTasks[levelId]
      .includes(taskIndex)
  ) {

    completedTasks[levelId]
      .push(taskIndex);
  }


  const progress =
    Math.min(
      completedTasks[levelId].length * 25,
      100
    );


  if (
    progress >= 100 &&
    !completedLevels.includes(levelId)
  ) {

    completedLevels.push(levelId);
  }


  return progress;
}


/* =====================================================
   РЕЗУЛЬТАТ МІНІІГРИ
===================================================== */

function showFoxitaVictory(
  title,
  message
) {
  if(foxitaState.ended||!document.querySelector(".foxita-unified-hud"))return;
  foxitaState.ended=true;

  const progress =
    registerFoxitaTask(
      foxitaState.taskIndex
    );


  playSound("correct");


  const overlay =
    document.createElement("div");

  overlay.className =
    "foxita-result-overlay";


  overlay.innerHTML = `

    <div class="safe-builder-end-card">

      <div class="safe-builder-end-icon">
        🦊
      </div>

      <h2>
        Випробування пройдено!
      </h2>

      <p>
        ${message}
      </p>

      <div class="foxita-progress-text">
        Зелений кристал заряджено:
        <b>${progress}%</b>
      </div>

      <div class="foxita-progress-track">

        <div
          class="foxita-progress-fill"
          style="width:${progress}%"
        ></div>

      </div>

      <button
        class="btn"
        onclick="
          this.closest('.foxita-result-overlay').remove();
          returnFromFoxitaTask(${progress});
        "
      >
        ${
          progress >= 100
            ? "✨ ЗАВЕРШИТИ РІВЕНЬ"
            : "← До випробувань"
        }
      </button>

    </div>

  `;


  app.querySelector(".foxita-game-screen")?.appendChild(
    overlay
  );
}


/* =====================================================
   ПОВЕРНЕННЯ ПІСЛЯ ЗАВДАННЯ
===================================================== */

function returnFromFoxitaTask(
  progress
) {

  playSound("click");


  if (progress >= 100) {

    showFoxitaFinal();

    return;
  }


  showLevel(2);

  openChallenge(2);
}


/* =====================================================
   МІНІГРА 1
   СКАНЕР АДРЕСИ
===================================================== */

/* Єдина верхня панель Фоксіти. Спроби працюють у всіх чотирьох іграх. */
function renderFoxitaHUD(title){
  return `<header class="cyber-game-hud foxita-unified-hud"><button class="btn" onclick="leaveFoxitaGame()">← До випробувань</button>${renderGameHUD(title,foxitaState.lives)}</header>`;
}
function foxitaCanPlay(){return !!document.querySelector(".foxita-unified-hud")&&!foxitaState.ended&&!foxitaState.busy;}
function foxitaLater(fn,ms){
  const current=foxitaState;
  setTimeout(()=>{if(foxitaState!==current||current.ended||!document.querySelector(".foxita-unified-hud"))return;current.busy=false;fn();},ms);
}
function retryFoxitaTask(){const i=foxitaState.taskIndex;openFoxitaGame(2,i);startFoxitaTask();}
function openFoxitaScanner() {

  app.innerHTML = `

    <section
      class="screen foxita-game-screen"
      ${bg(ASSETS.foxitaGame1Bg)}
    >

      <div class="foxita-game-shade"></div>
      ${renderFoxitaHUD("Сканер адреси")}


      <div class="foxita-scanner-layout">

        <div class="foxita-scanner-panel">

          <div class="foxita-instruction">
            🦊 Уважно дивись на адресу.
            Шахраї можуть замінити лише одну
            літеру або цифру.
          </div>

          <div
            id="foxitaUrlList"
            class="foxita-url-list"
          ></div>

          <div
            id="foxitaScannerStatus"
            class="foxita-status"
          >
            Знайдено пасток:
            <b>0 / 3</b>
          </div>

        </div>

      </div>

    </section>
  `;


  renderFoxitaUrls();
}


function renderFoxitaUrls() {

  const box =
    document.getElementById(
      "foxitaUrlList"
    );

  if (!box) return;


  box.innerHTML =
    FOXITA_URLS
      .map(
        (item, index) => `

          <button
            class="foxita-url-card"
            data-index="${index}"
            onclick="
              checkFoxitaUrl(
                ${index},
                this
              )
            "
          >

            <span class="foxita-url-icon">
              🌐
            </span>

            <span>
              ${item.url}
            </span>

          </button>

        `
      )
      .join("");
}


function checkFoxitaUrl(
  index,
  button
) {
  if(!foxitaCanPlay())return;

  const item =
    FOXITA_URLS[index];


  if (!item || !button) return;


  if (
    button.classList
      .contains("solved")
  ) {

    return;
  }


  if (item.dangerous) {

    playSound("correct");

    button.classList.add(
      "danger",
      "solved"
    );

    button.innerHTML +=
      `<span class="foxita-url-result">⚠️ ПАСТКА</span>`;


    foxitaState.score++;


    const status =
      document.getElementById(
        "foxitaScannerStatus"
      );


    if (status) {

      status.innerHTML = `
        Знайдено пасток:
        <b>${foxitaState.score} / 3</b>
      `;
    }


    if (
      foxitaState.score >= 3
    ) {

      foxitaState.busy=true;
      foxitaLater(
        () => {

          showFoxitaVictory(
            "Сканер спрацював!",
            "Ти помітив підроблені адреси й не потрапив у пастку."
          );

        },
        500
      );
    }


    return;
  }


  playSound("wrong");

  button.classList.add(
    "safe-flash"
  );


  setTimeout(
    () => {

      button.classList.remove(
        "safe-flash"
      );

    },
    500
  );


  showFoxitaHint(
    "Ця адреса виглядає справжньою. Шукай замінені літери, цифри або дивний домен."
  );
}


/* =====================================================
   МІНІГРА 2
   ДЕТЕКТОР ЕМОЦІЙ МОРДЕРА
===================================================== */

function openFoxitaEmotionDetector() {

  foxitaState.step = 0;
  foxitaState.score = 0;


  app.innerHTML = `

    <section
      class="screen foxita-game-screen"
      ${bg(ASSETS.foxitaGame2Bg)}
    >

      <div class="foxita-game-shade"></div>
      ${renderFoxitaHUD("Детектор емоцій Мордора")}


      <div class="foxita-detector-layout">

        <div
          id="foxitaMessageCard"
          class="foxita-message-card"
        ></div>

      </div>

    </section>
  `;


  renderFoxitaMessage();
}


function renderFoxitaMessage() {

  const card =
    document.getElementById(
      "foxitaMessageCard"
    );


  if (!card) return;


  const item =
    FOXITA_MESSAGES[
      foxitaState.step
    ];


  if (!item) {

    showFoxitaVictory(
      "Детектор очищено!",
      "Ти навчився помічати тиск, страх, терміновість і фальшиві подарунки."
    );

    return;
  }


  card.innerHTML = `

    <div class="foxita-message-counter">
      Повідомлення
      ${foxitaState.step + 1}
      /
      ${FOXITA_MESSAGES.length}
    </div>

    <div class="foxita-message-icon">
      💬
    </div>

    <div class="foxita-message-text">
      ${item.text}
    </div>

    <div class="foxita-message-question">
      Що це?
    </div>

    <div class="foxita-message-actions">

      <button
        class="foxita-trap-btn"
        onclick="
          answerFoxitaMessage(true)
        "
      >
        ⚠️ ПАСТКА
      </button>

      <button
        class="foxita-safe-btn"
        onclick="
          answerFoxitaMessage(false)
        "
      >
        ✅ БЕЗПЕЧНО
      </button>

    </div>

  `;
}


function answerFoxitaMessage(
  answer
) {
  if(!foxitaCanPlay())return;

  const item =
    FOXITA_MESSAGES[
      foxitaState.step
    ];


  if (!item) return;


  if (
    answer === item.trap
  ) {

    playSound("correct");

    foxitaState.score++;

    showFoxitaHint(
      item.trap
        ? "Правильно! Ти помітив пастку."
        : "Правильно! Це звичайне безпечне повідомлення.",
      true
    );


    foxitaState.step++;


    foxitaState.busy=true;
    foxitaLater(renderFoxitaMessage,650);


    return;
  }


  playSound("wrong");


  showFoxitaHint(
    item.hint
  );
}


/* =====================================================
   МІНІГРА 3
   ЛИСТ-ПАСТКА
===================================================== */

function openFoxitaMailTrap() {

  foxitaState.step = 0;
  foxitaState.score = 0;


  app.innerHTML = `

    <section
      class="screen foxita-game-screen"
      ${bg(ASSETS.foxitaGame3Bg)}
    >

      <div class="foxita-game-shade"></div>
      ${renderFoxitaHUD("Лист-пастка")}


      <div class="foxita-mail-layout">

        <div
          id="foxitaMailCard"
          class="foxita-mail-card"
        ></div>

        <div class="foxita-mail-zones">

          <button
            class="foxita-mail-zone inbox"
            onclick="
              sortFoxitaMail(false)
            "
          >
            📥
            <span>ПОШТА</span>
          </button>

          <button
            class="foxita-mail-zone trash"
            onclick="
              sortFoxitaMail(true)
            "
          >
            🗑️
            <span>СМІТНИК</span>
          </button>

        </div>

      </div>

    </section>
  `;


  renderFoxitaMail();
}


function renderFoxitaMail() {

  const card =
    document.getElementById(
      "foxitaMailCard"
    );


  if (!card) return;


  const mail =
    FOXITA_MAILS[
      foxitaState.step
    ];


  if (!mail) {

    showFoxitaVictory(
      "Поштова скринька очищена!",
      "Ти відправив фішингові листи у смітник і зберіг безпечні повідомлення."
    );

    return;
  }


  card.innerHTML = `

    <div class="foxita-mail-top">

      <div class="foxita-mail-avatar">
        ✉️
      </div>

      <div>

        <div class="foxita-mail-from">
          ${mail.from}
        </div>

        <div class="foxita-mail-subject">
          ${mail.subject}
        </div>

      </div>

    </div>

    <div class="foxita-mail-body">
      ${mail.text}
    </div>

    <div class="foxita-mail-help">
      Куди відправити цей лист?
    </div>

  `;
}


function sortFoxitaMail(
  toTrash
) {
  if(!foxitaCanPlay())return;

  const mail =
    FOXITA_MAILS[
      foxitaState.step
    ];


  if (!mail) return;


  if (
    toTrash === mail.phishing
  ) {

    playSound("correct");

    showFoxitaHint(
      mail.phishing
        ? "Правильно! Підозрілий лист — у смітник."
        : "Правильно! Цей лист можна залишити в пошті.",
      true
    );


    foxitaState.step++;


    foxitaState.busy=true;
    foxitaLater(renderFoxitaMail,650);


    return;
  }


  playSound("wrong");


  showFoxitaHint(
    mail.phishing
      ? "У листі є тиск, підозрілий відправник або прохання надати дані."
      : "Цей лист не просить пароль чи особисті дані. Подивись уважніше."
  );
}


/* =====================================================
   МІНІГРА 4
   БЕЗПЕЧНИЙ КЛІК
===================================================== */

function openFoxitaSafeClick() {

  foxitaState.phoneStage = 0;


  app.innerHTML = `

    <section
      class="screen foxita-game-screen"
      ${bg(ASSETS.foxitaGame4Bg)}
    >

      <div class="foxita-game-shade"></div>
      ${renderFoxitaHUD("Безпечний клік")}


      <div class="foxita-phone-layout">

        <div class="foxita-phone-wrap">

          <img
            class="foxita-phone-image"
            src="${ASSETS.foxitaPhone}"
            alt="Телефон"
          >

          <div
            id="foxitaPhoneContent"
            class="foxita-phone-content"
          ></div>

        </div>


        <div class="foxita-phone-help">

          <div class="foxita-instruction">
            🦊 Не переходь за підозрілим
            посиланням. Знайди безпечний
            спосіб прибрати повідомлення.
          </div>

        </div>

      </div>

    </section>
  `;


  renderFoxitaPhone();
}


function renderFoxitaPhone() {

  const phone =
    document.getElementById(
      "foxitaPhoneContent"
    );


  if (!phone) return;


  if (
    foxitaState.phoneStage === 0
  ) {

    phone.innerHTML = `

      <div class="foxita-phone-app">
        Повідомлення
      </div>

      <div class="foxita-phone-message">

        <div class="foxita-phone-sender">
          🎁 SUPER PRIZE
        </div>

        <p>
          Вітаємо!
          Ти виграв смартфон.
        </p>

        <button
          class="foxita-danger-link"
          onclick="foxitaUnsafeClick()"
        >
          Отримати подарунок
        </button>

        <button
          class="foxita-dots"
          onclick="foxitaOpenMenu()"
        >
          ⋯
        </button>

      </div>

    `;

    return;
  }


  if (
    foxitaState.phoneStage === 1
  ) {

    phone.innerHTML = `

      <div class="foxita-phone-menu">

        <button
          onclick="foxitaWrongPhoneAction()"
        >
          📌 Зберегти
        </button>

        <button
          onclick="foxitaReportMessage()"
        >
          🚩 Поскаржитися
        </button>

        <button
          onclick="foxitaWrongPhoneAction()"
        >
          📤 Переслати
        </button>

      </div>

    `;

    return;
  }


  if (
    foxitaState.phoneStage === 2
  ) {

    phone.innerHTML = `

      <div class="foxita-report-success">

        <div class="foxita-big-check">
          ✓
        </div>

        <h3>
          Скаргу надіслано
        </h3>

        <p>
          Тепер прибери
          небезпечне повідомлення.
        </p>

        <button
          class="foxita-delete-btn"
          onclick="foxitaDeleteMessage()"
        >
          🗑️ Видалити
        </button>

      </div>

    `;

  }

}


function foxitaUnsafeClick() {
  if(!foxitaCanPlay())return;

  playSound("wrong");


  showFoxitaHint(
    "Не натискай на посилання з несподіваними подарунками. Спробуй відкрити меню ⋯."
  );
}


function foxitaOpenMenu() {
  if(!foxitaCanPlay())return;

  playSound("click");

  foxitaState.phoneStage = 1;

  renderFoxitaPhone();
}


function foxitaWrongPhoneAction() {
  if(!foxitaCanPlay())return;

  playSound("wrong");


  showFoxitaHint(
    "Це не знешкодить пастку. Спочатку поскаржся на небезпечне повідомлення."
  );
}


function foxitaReportMessage() {
  if(!foxitaCanPlay())return;

  playSound("correct");

  foxitaState.phoneStage = 2;

  renderFoxitaPhone();


  showFoxitaHint(
    "Чудово! Тепер видали повідомлення.",
    true
  );
}


function foxitaDeleteMessage() {
  if(!foxitaCanPlay())return;

  playSound("correct");


  showFoxitaVictory(
    "Пастку знешкоджено!",
    "Ти не відкрив небезпечне посилання, поскаржився на повідомлення та видалив його."
  );
}


/* =====================================================
   ПІДКАЗКА ФОКСІТИ
===================================================== */

function showFoxitaHint(
  text,
  success = false
) {
  if(foxitaState.ended)return;
  if(!success){
    foxitaState.lives=Math.max(0,foxitaState.lives-1);
    const hearts=document.querySelector(".foxita-unified-hud .game-hud-lives");
    if(hearts){hearts.textContent=Array.from({length:3},(_,i)=>i<foxitaState.lives?"❤️":"🩶").join(" ");hearts.setAttribute("aria-label","Спроб залишилося: "+foxitaState.lives+" з 3");}
    if(!foxitaState.lives){
      foxitaState.ended=true;
      app.querySelector(".foxita-game-screen")?.insertAdjacentHTML("beforeend",`<div class="foxita-result-overlay"><div class="safe-builder-end-card"><h2>Спробуй ще раз!</h2><p>${text}</p><button class="btn" onclick="retryFoxitaTask()">Повторити випробування</button><button class="btn" onclick="leaveFoxitaGame()">← До випробувань</button></div></div>`);
      return;
    }
  }

  const oldHint =
    document.querySelector(
      ".foxita-toast"
    );


  if (oldHint) {

    oldHint.remove();
  }


  const hint =
    document.createElement("div");


  hint.className =
    "foxita-toast" +
    (
      success
        ? " success"
        : ""
    );


  hint.innerHTML = `

    <span class="foxita-toast-face">
      ${success ? "🦊✨" : "🦊"}
    </span>

    <span>
      ${text}
    </span>

  `;


  app.querySelector(".foxita-game-screen")?.appendChild(
    hint
  );


  setTimeout(
    () => {

      hint.remove();

    },
    2200
  );
}


/* =====================================================
   ФІНАЛ ЛІСУ ПРИМАНОК
===================================================== */

function showFoxitaFinal() {
  speakLevelComplete(2);

  playSound("crystal");


  app.innerHTML = `

    <section
      class="screen foxita-final-screen"
      ${bg(ASSETS.level2)}
    >

      <div class="foxita-final-shade"></div>

      <div class="foxita-final-card">

        <img
          class="foxita-final-mentor"
          src="${ASSETS.foxita}"
          alt="Фоксіта"
        >

        <div class="foxita-final-content">

          <div class="foxita-final-small">
            ЛІС ПРИМАНОК
          </div>

          <h1>
            Ліс Приманок врятовано!
          </h1>

          <p>
            🦊 Тепер ти знаєш:
            не все, що виглядає привабливо
            в Інтернеті, є безпечним.
          </p>

          <p>
            Перевіряй адреси,
            не піддавайся на тиск,
            розпізнавай фішингові листи
            та не натискай підозрілі посилання.
          </p>

          <div class="foxita-final-crystal">
            💚
          </div>

          <div class="foxita-final-progress">
            Зелений кристал заряджено на
            <b>100%</b>
          </div>

          <button
            class="btn"
            onclick="finishFoxitaLevel()"
          >
            НА КАРТУ СВІТУ
          </button>

        </div>

      </div>

    </section>
  `;
}


/* =====================================================
   ЗАВЕРШИТИ РІВЕНЬ ФОКСІТИ
===================================================== */

function finishFoxitaLevel() {

  if (
    !completedLevels.includes(2)
  ) {

    completedLevels.push(2);
  }


  playSound("click");

  showMap();
}


/* =====================================================
   ГЛОБАЛЬНІ ВИКЛИКИ ФОКСІТИ
===================================================== */

window.openFoxitaGame =
  openFoxitaGame;

window.leaveFoxitaGame =
  leaveFoxitaGame;

window.checkFoxitaUrl =
  checkFoxitaUrl;

window.answerFoxitaMessage =
  answerFoxitaMessage;

window.sortFoxitaMail =
  sortFoxitaMail;

window.foxitaUnsafeClick =
  foxitaUnsafeClick;

window.foxitaOpenMenu =
  foxitaOpenMenu;

window.foxitaWrongPhoneAction =
  foxitaWrongPhoneAction;

window.foxitaReportMessage =
  foxitaReportMessage;

window.foxitaDeleteMessage =
  foxitaDeleteMessage;

window.returnFromFoxitaTask =
  returnFromFoxitaTask;

window.finishFoxitaLevel =
  finishFoxitaLevel;



/* ============================================================
   КІБЕРЛЕГЕНДИ — РІВЕНЬ 3 / НЕРЕУС
   ОЗЕРО ФЕЙКІВ • ДЗЕРКАЛО ПРАВДИ

   1. Перевірка джерела — сім бульбашок і КіберБраузер.
   2. Фейк чи факт? — картки та свайпи.
   3. Фото-Детектив — порівняння з архівом, лупа, докази.
   4. Ловець Клікбейту — риболовля.
   Усі стилі цього блоку знаходяться лише у style.css.
   Тотус і Фоксіта залишаються без змін.
============================================================ */

const NEREUS_GAMES = [
  {
    title: CHALLENGES[3][0].title,
    intro: "Мордор наповнив озеро гучними новинами. Заголовок — це ще не доказ! Шукай автора, дату та першоджерело.",
    rules: "Обери бульбашку. Відкрий навчальну новину, досліди щонайменше дві підказки Дзеркалом правди й обери, де перевірити інформацію. Очисти всі 7 бульбашок.",
    win: "Ти навчився знаходити першоджерела й очистив усі бульбашки!"
  },
  {
    title: CHALLENGES[3][1].title,
    intro: "Не кожна сенсація правдива. Факт можна підтвердити доказами, а вигадка часто намагається здивувати або налякати.",
    rules: "Перетягни картку ліворуч, якщо це фейк, або праворуч, якщо це факт. Можеш також натиснути відповідний портал. Перевір 10 тверджень.",
    win: "Ти відокремив факти від вигадок!"
  },
  {
    title: CHALLENGES[3][2].title,
    intro: "Справжню фотографію можна видати за зовсім іншу подію. Незвична тінь сама по собі не доводить обман — перевіряй і зображення, і контекст.",
    rules: "Відкрий архівний доказ. Води лупою по зображенню або натискай його для збільшення, досліди підпис і дату та обери висновок. Розкрий три справи.",
    win: "Ти розкрив фотозагадки, перевіривши контекст та докази!"
  },
  {
    title: CHALLENGES[3][3].title,
    intro: "Клікбейт заманює гучними обіцянками, недомовками та страхом. Але не кожен важливий заголовок — пастка.",
    rules: "Обери рибку з заголовком. Закинь вудку й вилови клікбейт, а інформативну новину відпусти. Впіймай 10 заголовків-пасток та відпусти 6 звичайних новин.",
    win: "Ти виловив десять заголовків-пасток і врятував озеро!"
  }
];

/* ============================================================
   1. МЕДІА РІВНЯ
   Фони та дзеркало — ті самі шляхи ASSETS.
   Рибки й ефекти — окремі PNG у Nereys.
   Якщо додаткової картинки ще немає, гра не блокується:
   показуємо підпис або тимчасовий візуальний резерв.
============================================================ */
const NEREUS_MEDIA = {
  bubble: "Nereys/nereus_bubble.png",
  pop: "Nereys/nereus_bubble_pop.png",
  cloud: "Nereys/nereus_dirty_cloud.png",
  hook: "Nereys/nereus_hook.png",
  loupe: "Nereys/nereus-water-loupe.png",
  dragon: "Nereys/nereus-photo-dragon.png",
  rod: "Nereys/nereus_fishing_rod.png",
  float: "Nereys/nereus_float.png",
  correct: "Nereys/nereus_correct.png",
  wrong: "Nereys/nereus_wrong.png",
  splash: "Nereys/nereus_splash.png",
  fish: Array.from({length: 6}, (_, i) => "Nereys/fish" + (i + 1) + ".png"),
  photos: [
    "Nereys/nereus-photo-space.png",
    "Nereys/nereus-photo-shelter.png",
    "Nereys/nereus-photo-lake.png"
  ]
};

/* ============================================================
   2. СІМ НОВИН — УСІ АДРЕСИ ВИГАДАНІ ДЛЯ ТРЕНУВАННЯ
   Ми не відкриваємо справжні підозрілі сайти.
   Завдання — визначити, де перевіряти, а не вгадати правдивість.
============================================================ */
const NEREUS_BUBBLE_NEWS = [
  {title:"ШОК! Brawl Stars закривають?!", image:"Nereys/nereus-news-brawlstars.png", domain:"game-insider.example", author:"Анонімний блогер", date:"Не зазначено", source:"Посилання на заяву розробника немає.", body:"Невідомий ігровий блог поширив чутку про закриття гри. Першоджерело в дописі не вказане.", options:["Коментар випадкового гравця","Офіційні новини Supercell","Анонімний Telegram-канал"], correct:1, hint:"Новини про закриття гри перевіряй у розробника, а не в коментарях."},
  {title:"У школах скасовують домашні завдання!", image:"Nereys/nereus-news-homework.png", domain:"school-wow.example", author:"Редакція без контактів", date:"Дата не вказана", source:"Немає документа або повідомлення школи.", body:"Публікація обіцяє, що всі учні більше не матимуть домашніх завдань. Хто ухвалив рішення — невідомо.", options:["Повідомлення друга","Вірусне відео","Офіційне повідомлення школи або органу освіти"],correct:2,hint:"Про зміни в навчанні дізнавайся безпосередньо у школи чи органу освіти."},
  {title:"Блогер роздає смартфони!",image:"Nereys/nereus-news-smartphone.png",domain:"bonus-phone.example",author:"Невідомий організатор",date:"Тільки сьогодні!",source:"Правил акції немає, сайт просить пароль.",body:"Нам обіцяють смартфон за кілька кліків. Замість правил розіграшу просять авторизуватися через підозрілу форму.",options:["Офіційний акаунт організатора та правила акції","Коментар «Я вже виграв!»","Сторінка, що просить пароль"],correct:0,hint:"Перевір організатора й правила незалежно. Пароль для подарунка нікому не передавай."},
  {title:"NASA опублікувало фотографії космосу",image:"Nereys/nereus-news-nasa.png",domain:"space-digest.example",author:"Редакція космічних новин",date:"12 травня (навчальний приклад)",source:"Згадується NASA; потрібно знайти оригінальну публікацію.",body:"У навчальній новині показано космічне зображення з посиланням на NASA. Перевіримо, чи є воно в першоджерелі.",options:["Анонімний допис","Офіційний архів NASA","Коментар під відео"],correct:1,hint:"Першоджерело космічного знімка шукай в архіві організації, яка його опублікувала."},
  {title:"Секретний режим Minecraft!",image:"Nereys/nereus-news-minecraft.png",domain:"craft-secret.example",author:"CraftMaster999",date:"Невідомо",source:"Немає офіційних нотаток оновлення.",body:"Блог пропонує завантажити файл, який нібито відкриє секретний режим. Ми не завантажуємо його.",options:["Невідомий сайт із файлом","Повідомлення в чаті","Офіційні новини Minecraft"],correct:2,hint:"Інформацію про оновлення шукай у розробника. Не запускай сторонні файли."},
  {title:"Відкрили новий притулок для тварин",image:"Nereys/nereus-news-shelter.png",domain:"local-news.example",author:"Місцеве видання",date:"17 листопада 2026 (навчальний приклад)",source:"Згадується притулок; варто перевірити його контакти.",body:"Видання повідомляє про відкриття притулку. Перед поширенням або допомогою перевіримо організацію.",options:["Офіційна сторінка притулку та його контакти","Анонімний репост","Неперевірений збір коштів"],correct:0,hint:"Перш ніж довіряти новині чи збору, знайди офіційні контакти притулку."},
  {title:"GTA 6: ексклюзивні бонуси для новачків!",image:"Nereys/nereus-news-gta6-bonus.png",domain:"gta-bonus.example",author:"Невідомий ігровий сайт",date:"Поспішай! Акція завершується!",source:"Офіційні правила не наведені.",body:"Сайт обіцяє бонуси та прокачку новим гравцям. Це вигадана навчальна ситуація, а не справжня акція.",options:["Посилання від незнайомця","Офіційні повідомлення Rockstar Games","Сайт, що просить пароль"],correct:1,hint:"Про бонуси дізнавайся з офіційних повідомлень видавця, без передачі пароля."}
];

/* ============================================================
   3. ФАКТИ Й ФЕЙКИ — ОДНОЗНАЧНІ НАВЧАЛЬНІ ПРИКЛАДИ
============================================================ */
const NEREUS_FACTS = [
  ["Земля обертається навколо Сонця.",true,"Рух Землі підтверджений астрономічними спостереженнями."],
  ["Перешли повідомлення 10 друзям — і телефон зарядиться сам.",false,"Пересилання повідомлень не заряджає батарею."],
  ["Вода замерзає приблизно за 0 °C за звичайних умов.",true,"Це можна перевірити дослідом."],
  ["Якщо новина отримала мільйон лайків, вона завжди правдива.",false,"Лайки показують популярність, не правдивість."],
  ["Фотографію можна змінити в графічному редакторі.",true,"Фото можна редагувати, обрізати та доповнювати."],
  ["Усі кажани сліпі.",false,"Кажани бачать; багато видів також користуються ехолокацією."],
  ["Місяць відбиває світло Сонця.",true,"Місяць не випромінює власного видимого світла, як Сонце."],
  ["Усе, що написано в інтернеті, обов’язково перевірено.",false,"Будь-хто може поширити інформацію без перевірки."],
  ["Старе справжнє фото може вводити в оману з новим підписом.",true,"Правдивість знімка й правдивість його підпису — різні речі."],
  ["Коти можуть читати повідомлення так само, як люди.",false,"Коти можуть реагувати на сигнали, але не читають людський текст як люди."]
];

/* ============================================================
   4. ФОТО-ДЕТЕКТИВ — ТРИ НАВЧАЛЬНІ РЕКОНСТРУКЦІЇ
   Оригінали завантажуються з Nereys/nereus-photo-*.png.
   До створення PNG використовуємо ілюстрації з новин,
   а висновок базується на видимих архівних доказах.
   Це не документальні фотографії реальних подій.
============================================================ */
const NEREUS_PHOTOS = [
  {title:"«Вчора зробили новий знімок туманності!»", caption:"Новий допис • 18 травня 2026", archive:"Архівний запис • 18 травня 2023 • знімок туманності", clue:"Те саме зображення вже було в архіві три роки тому.", image:0, fallback:"Nereys/nereus-news-nasa.png", options:["Фото доводить, що туманність зняли вчора","Підпис не підтверджено: зображення вже існувало","Кількість лайків доводить дату зйомки"], correct:1, hint:"Зістав дати: опублікований три роки тому кадр не підтверджує вчорашню подію."},
  {title:"«Собака загубилася біля нашої школи!»", caption:"Репост • без адреси й автора", archive:"Архів притулку • фото підопічного з іншого міста", clue:"Зображення збігається, але архів указує інше місце.", image:1, fallback:"Nereys/nereus-news-shelter.png", options:["Негайно поширити репост","Повірити підпису, бо фото миле","Перевірити місце й звернутися до першоджерела"],correct:2,hint:"Фото не підтверджує місце. Зістав інформацію з архівом і перевір контакти."},
  {title:"«У нашому озері знайшли чарівну істоту!»", caption:"Сенсаційний допис • додана ілюстрація", archive:"Вихідна версія • звичайне озеро без дракона", clue:"На ілюстрації допису є дракон, якого немає на зображенні з архіву.", image:2, fallback:"Nereys/nereus-game3-bg.png", altered:true,options:["Зображення редагували: об’єкт додано","Одна дивна деталь доводить, що все згенерував ШІ","Це доказ існування істоти"],correct:0,hint:"Порівняй вихідну версію й допис. Тут є конкретна відмінність, а не лише здогад."}
];

/* ============================================================
   5. РИБОЛОВЛЯ — 10 КЛІКБЕЙТІВ + ІНФОРМАТИВНІ НОВИНИ
   Правильний вилов — зарахування. Нейтральну рибку відпускаємо.
============================================================ */
const NEREUS_FISH_HEADLINES = [
  ["ШОК! Оцінки скасували в УСІХ школах! Тисни!",true,"Гучна непідтверджена обіцянка та вимога клікнути."],
  ["Бібліотека опублікувала графік роботи.",false,"Заголовок прямо називає тему."],
  ["ВИ НЕ ПОВІРИТЕ, що знайшли в портфелі!",true,"Недоговорює головне, щоб виманити клік."],
  ["Музей оголосив розклад екскурсій.",false,"Конкретна інформація без тиску."],
  ["ЛИШЕ ЗАРАЗ: 100 000 гемів за один клік!",true,"Нереалістична нагорода та штучна терміновість."],
  ["Ти точно робиш ЦЮ помилку! Дізнайся яку!",true,"Сенсаційна недомовка й тиск на цікавість."],
  ["У міському парку відкрили новий майданчик.",false,"Заголовок повідомляє конкретну подію; її ще можна перевірити."],
  ["Натисни, інакше втратиш акаунт назавжди!",true,"Страх і вимога діяти негайно."],
  ["Команда школи взяла участь у турнірі.",false,"Спокійне повідомлення про подію."],
  ["ЦЯ таємниця зробить тебе мільйонером за день!",true,"Неймовірна обіцянка без доказів."],
  ["Притулок запрошує волонтерів у суботу.",false,"Є конкретна тема й час; перевіряй організатора."],
  ["Всі приховували це від тебе! Терміново дивись!",true,"Невизначена сенсація й поспіх."],
  ["Оголосили переможців конкурсу малюнків.",false,"Інформативне повідомлення."],
  ["Тільки 5 хвилин: безкоштовний смартфон кожному!",true,"Нереалістичний подарунок та обмеження часу."],
  ["Найсекретніший лайфхак, який змінить УСЕ!",true,"Нічого конкретного, лише обіцянка сенсації."],
  ["Клікни сюди — відкриєш усі скіни БЕЗКОШТОВНО!",true,"Приваблива неперевірена обіцянка."]
];

/* ============================================================
   6. СПІЛЬНИЙ СТАН ТА ЖИТТЄВИЙ ЦИКЛ
   Таймери очищаємо при виході, повторі та зміні гри.
   Жоден старий таймер не може зарахувати чужу мінігру.
============================================================ */
let nereusState = null;
const nereusTimers = new Set();

function nereusShuffle(array) {
  const a = [...array];
  for (let i=a.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function nereusLater(fn, ms) {
  const state = nereusState;
  const timer = setTimeout(() => {
    nereusTimers.delete(timer);
    if (nereusState === state && document.getElementById("nereusScreen")) fn();
  }, ms);
  nereusTimers.add(timer);
}
function nereusClearTimers() {
  for (const timer of nereusTimers) clearTimeout(timer);
  nereusTimers.clear();
}
function nereusNewState(taskIndex, stage="intro") {
  return {
    taskIndex, stage, lives:3, question:0, feedback:"", busy:false,
    checkedBubbles:[], activeBubble:null, scanned:[], polluted:false,
    factOrder:nereusShuffle(NEREUS_FACTS),
    photoEvidence:false, photoOpened:false,
    fishOrder:nereusShuffle(NEREUS_FISH_HEADLINES.map((_,i)=>i)),
    fishSkins:nereusShuffle(Array.from({length:16},(_,i)=>i%6)),
    fishDone:[], fishCaught:0, activeFish:null
  };
}
function openNereusGame(levelId, taskIndex) {
  if (levelId !== 3 || !Number.isInteger(taskIndex) || !NEREUS_GAMES[taskIndex]) return;
  closeModal();
  nereusClearTimers();
  nereusState = nereusNewState(taskIndex);
  playSound("click");
  renderNereusGame();
}
function nereusGetBackground() {
  return [ASSETS.nereusGame1Bg,ASSETS.nereusGame2Bg,ASSETS.nereusGame3Bg,ASSETS.nereusGame4Bg][nereusState.taskIndex];
}
function nereusProgress() {
  return [0,1,2,3].filter(i => (completedTasks[3] || []).includes(i)).length * 25;
}

/* ============================================================
   7. ЄДИНИЙ HUD — ЕТАЛОН ТОТУСА
   Викликаємо в будь-якій мінігрі. Назва по центру,
   повернення ліворуч, три червоні сердечка праворуч.
   Без від’ємних top та прив’язки до висоти ігрової картки.
============================================================ */
function renderGameHUD(title, lives=3) {
  const count = Math.max(0,Math.min(3,lives));
  return `
    <div class="game-hud-title">${title}</div>
    <div class="game-hud-lives" role="status" aria-label="Спроб залишилося: ${count} з 3">
      ${Array.from({length:3},(_,i)=>i<count?"❤️":"🩶").join(" ")}
    </div>`;
}
function nereusHud() {
  return `<header class="cyber-game-hud">
    <button class="btn" onclick="nereusReturnToLevel()">← До випробувань</button>
    ${renderGameHUD(NEREUS_GAMES[nereusState.taskIndex].title,nereusState.lives)}
  </header>`;
}

/* ============================================================
   8. ЗАГАЛЬНІ ЕКРАНИ — НАСТАВНИК → ТЕОРІЯ → ГРА
   Повторно використовуємо перевірені класи діалогу Тотуса.
   Ігровий фон без великої рамки, наставник тільки у діалозі.
============================================================ */
function renderNereusGame() {
  const s = nereusState, game = NEREUS_GAMES[s.taskIndex];
  let content = "";
  if (s.stage === "intro" || s.stage === "rules") {
    content = `
      <header class="cyber-game-hud nereus-intro-hud"><button class="btn" onclick="nereusReturnToLevel()">← До випробувань</button></header>
      <div class="nereus-mentor-stage ${s.stage==="rules"?"is-rules":""}">
        <div class="nereus-mentor-position">
          <button class="safe-builder-mentor-button" onclick="nereusNext()" ${s.stage==="rules"?"disabled":""} aria-label="Натисни на наставника">
            <img class="safe-builder-mentor" src="${ASSETS.nereus}" alt="Нереус">
          </button>
          ${s.stage==="intro"?'<div class="nereus-mentor-hint">Натисни на наставника</div>':""}
        </div>
        ${s.stage==="rules"?`<div class="safe-builder-dialog nereus-rules">
          <h2>${game.title}</h2>
          <p><strong>Нереус:</strong> ${game.intro}</p>
          <p>${game.rules}</p>
          <div class="safe-intro-note">❤️ Три спроби. Якщо помилишся, я підкажу. Завжди можна спробувати ще раз.</div>
          <button class="btn" onclick="nereusNext()">Почати випробування</button>
        </div>`:""}
      </div>`;
  } else if (s.stage === "play") {
    const bodies=[nereusRenderBubbles,nereusRenderFacts,nereusRenderPhoto,nereusRenderFishing];
    content = `${nereusHud()}<main class="nereus-play-area">${bodies[s.taskIndex]()}</main>`;
  } else if (s.stage === "retry" || s.stage === "victory") {
    const win = s.stage === "victory", progress=nereusProgress();
    content = `<div class="nereus-result-wrap">
      <div class="safe-builder-end-card nereus-result">
        <img class="nereus-result-image" src="${win?ASSETS.blueOn:ASSETS.nereus}" alt="${win?"Синій кристал":"Нереус"}">
        <h2>${win?"Випробування пройдено!":"Спробуй ще раз!"}</h2>
        <p>${win?game.win:s.feedback||"Помилки допомагають навчатися. Спробуй ще раз!"}</p>
        ${win?`<p class="safe-builder-end-progress">Синій кристал: ${progress}%</p><div class="progress-bar"><div class="progress-fill nereus-crystal-fill" style="width:${progress}%"></div></div>`:""}
        <button class="btn" onclick="${win?(progress===100?"showNereusFinal()":"nereusReturnToLevel()"):"nereusRestart()"}">${win?(progress===100?"✨ Завершити рівень":"← До випробувань"):"Повторити випробування"}</button>
        ${win?"":'<button class="btn nereus-secondary" onclick="nereusReturnToLevel()">← До випробувань</button>'}
      </div>
    </div>`;
  }
  app.innerHTML = `<section id="nereusScreen" class="screen nereus-screen ${s.stage==="play"?"nereus-playing":""}" ${bg(nereusGetBackground())}>${content}</section>`;
  if (s.stage === "play" && s.taskIndex===1) nereusBindSwipe();
  if (s.stage === "play" && s.taskIndex===2) nereusBindPhotoLens();
  if (s.stage === "play" && s.taskIndex===3) nereusBindHook();
}
function nereusNext() {
  if (!nereusState) return;
  if (nereusState.stage==="intro") { nereusState.stage="rules"; playSound("click"); speakTaskRules(); }
  else if (nereusState.stage==="rules") { stopGameVoice(); nereusState.stage="play"; playSound("click"); }
  else return;
  renderNereusGame();
}
function nereusRestart() {
  nereusClearTimers();
  nereusState=nereusNewState(nereusState.taskIndex,"play");
  playSound("click");
  renderNereusGame();
}
function nereusReturnToLevel() {
  nereusClearTimers(); nereusState=null;
  playSound("click"); showLevel(3); openChallenge(3);
}
function nereusCanPlay(taskIndex) {
  return nereusState && nereusState.stage==="play" && nereusState.taskIndex===taskIndex && !nereusState.busy;
}
function nereusCounter(text) { return `<div class="nereus-counter">${text}</div>`; }
function nereusFeedback() {
  return nereusState.feedback ? `<div class="nereus-feedback" role="status"><img src="${ASSETS.nereus}" alt=""><div><strong>Нереус:</strong> ${nereusState.feedback}</div></div>` : "";
}
function nereusMistake(hint) {
  const s=nereusState;
  playSound("wrong"); s.lives=Math.max(0,s.lives-1); s.feedback=hint; s.busy=false;
  if (!s.lives) s.stage="retry";
  renderNereusGame();
}
function nereusCompleteGame() {
  if (!nereusState || nereusState.stage!=="play") return;
  nereusClearTimers();
  const prior=nereusProgress();
  // Використовуємо вже наявну систему Тотуса, а не нову змінну прогресу.
  registerPasswordCastleTask(3,nereusState.taskIndex);
  if (prior<100 && nereusProgress()===100) playSound("crystal");
  nereusState.stage="victory"; nereusState.busy=false; renderNereusGame();
}

/* ============================================================
   9. МІНІГРА 1 — ЖИВІ БУЛЬБАШКИ
   Сім зон, різний напрям і період руху. Рух не обнуляється
   від кліку на новину. Правильна бульбашка справді зникає.
============================================================ */
function nereusRenderBubbles() {
  const s=nereusState;
  return `<div class="nereus-bubble-game">
    ${nereusCounter("Перевірено: "+s.checkedBubbles.length+" / 7")}
    <div class="nereus-water ${s.polluted?"is-polluted":""}">
      <div class="nereus-bubbles-area">
        ${NEREUS_BUBBLE_NEWS.map((_,i)=>s.checkedBubbles.includes(i)?"":`<button class="nereus-floating-bubble bubble-${i}" data-bubble="${i}" onclick="nereusOpenBubble(${i})" aria-label="Бульбашка з новиною ${i+1}">
          <span class="nereus-bubble-fallback"></span><img src="${NEREUS_MEDIA.bubble}" alt="" onerror="this.style.display='none'">
        </button>`).join("")}
      </div>
    </div>
    ${nereusFeedback()}
  </div>`;
}
function nereusOpenBubble(index) {
  if (!nereusCanPlay(0) || !NEREUS_BUBBLE_NEWS[index] || nereusState.checkedBubbles.includes(index) || nereusState.activeBubble!==null) return;
  const s=nereusState,n=NEREUS_BUBBLE_NEWS[index];
  s.activeBubble=index; s.scanned=[]; playSound("click");
  document.getElementById("nereusScreen").insertAdjacentHTML("beforeend",`
    <div id="nereus-news-overlay" class="nereus-browser-overlay" role="dialog" aria-modal="true" aria-label="КіберБраузер">
      <div class="nereus-browser">
        <div class="nereus-browser-chrome">
          <span class="nereus-browser-brand">🌐 КіберБраузер</span>
          <button class="nereus-browser-address" data-clue="address" onclick="nereusScanClue('address');nereusPreviewLink()">https://${n.domain}/news</button>
          <button class="btn nereus-browser-close" onclick="nereusCloseNews()">✕ Закрити</button>
        </div>
        <div class="nereus-browser-scroll" id="nereusBrowserScroll">
          <article class="nereus-web-page">
            <div class="nereus-training-label">Навчальна симуляція • вигадана адреса</div>
            <h1 data-clue="title" onclick="nereusScanClue('title')">${n.title}</h1>
            <div class="nereus-news-meta">
              <button data-clue="author" onclick="nereusScanClue('author')">Автор: ${n.author}</button>
              <button data-clue="date" onclick="nereusScanClue('date')">Дата: ${n.date}</button>
            </div>
            <p>${n.body}</p>
            <img class="nereus-article-image" src="${n.image}" alt="Навчальна ілюстрація новини" onerror="this.style.display='none'">
            <button class="nereus-source-link" data-clue="source" onclick="nereusScanClue('source');nereusPreviewLink()">🔗 Відкрити посилання з новини</button>
            <div id="nereusLinkPreview" class="nereus-link-preview" hidden>
              <strong>Перевірка адреси та джерела</strong>
              <p>${n.domain} — навчальна адреса, не справжній сайт.</p><p>${n.source}</p>
            </div>
          </article>
          <section class="nereus-mirror-answer">
            <h2>Де найкраще перевірити цю інформацію?</h2>
            <p id="nereusScannedCount">Досліди щонайменше 2 підказки (0 / 2).</p>
            <div class="nereus-choice-grid">${n.options.map((o,i)=>`<button class="btn nereus-source-choice" disabled onclick="nereusCheckBubble(${index},${i})">${o}</button>`).join("")}</div>
          </section>
        </div>
        <div class="nereus-mirror-dock">
          <button id="nereusMirror" class="nereus-mirror-tool" aria-label="Перетягни Дзеркало правди на заголовок, автора, дату або джерело"><img src="${ASSETS.artifactMirror}" alt="" onerror="this.style.display='none'"><span>🪞</span></button>
          <div class="nereus-mirror-reading" id="nereusMirrorReading" role="status">Перетягни Дзеркало правди на адресу, автора, дату чи джерело або натисни на них.</div>
          <button class="btn nereus-to-answers" onclick="document.querySelector('.nereus-mirror-answer').scrollIntoView({behavior:'smooth',block:'start'})">До відповіді ↓</button>
        </div>
      </div>
    </div>`);
  nereusBindMirror();
  const browserOverlay=document.getElementById("nereus-news-overlay");
  browserOverlay?.addEventListener("keydown",e=>{if(e.key==="Escape")nereusCloseNews();});
  browserOverlay?.querySelector(".nereus-browser-close")?.focus?.();
}
function nereusCloseNews() {
  if (!nereusState || nereusState.busy) return;
  nereusState.activeBubble=null;
  document.getElementById("nereus-news-overlay")?.remove();
}
function nereusPreviewLink() {
  const el=document.getElementById("nereusLinkPreview");
  if (el) { el.hidden=false; el.scrollIntoView({block:"nearest",behavior:"smooth"}); }
}
function nereusScanClue(key) {
  const s=nereusState;
  if (!s || s.activeBubble===null || s.busy) return;
  const n=NEREUS_BUBBLE_NEWS[s.activeBubble];
  const messages=NEREUS_UNIQUE_CLUES[s.activeBubble];
  if (!messages[key]) return;
  if (!s.scanned.includes(key)) s.scanned.push(key);
  const reading=document.getElementById("nereusMirrorReading");
  if (reading) reading.textContent=messages[key];
  document.querySelectorAll(`[data-clue="${key}"]`).forEach(el=>el.classList.add("nereus-clue-found"));
  const count=document.getElementById("nereusScannedCount");
  if(count) count.textContent=s.scanned.length>=2?"Докази досліджено. Обери першоджерело.":"Досліди щонайменше 2 підказки ("+s.scanned.length+" / 2).";
  if(s.scanned.length>=2) document.querySelectorAll(".nereus-source-choice").forEach(b=>b.disabled=false);
}
function nereusBindMirror() {
  const tool=document.getElementById("nereusMirror");
  if(!tool) return;
  let dragging=false, ghost=null;
  const end=()=>{dragging=false;ghost?.remove();ghost=null;};
  tool.addEventListener("pointerdown",e=>{
    if(e.button!==0)return;
    e.preventDefault();dragging=true;tool.setPointerCapture(e.pointerId);
    ghost=tool.cloneNode(true);ghost.removeAttribute("id");ghost.classList.add("nereus-mirror-ghost");document.getElementById("nereus-news-overlay").appendChild(ghost);
    ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";
  });
  tool.addEventListener("pointermove",e=>{
    if(!dragging||!ghost)return;
    ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";
    const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-clue]");
    if(hit) nereusScanClue(hit.dataset.clue);
  });
  tool.addEventListener("pointerup",end);tool.addEventListener("pointercancel",end);tool.addEventListener("lostpointercapture",end);
}
function nereusCheckBubble(index,choice) {
  if(!nereusCanPlay(0)||nereusState.activeBubble!==index||nereusState.scanned.length<2)return;
  const s=nereusState,n=NEREUS_BUBBLE_NEWS[index];
  s.busy=true;document.getElementById("nereus-news-overlay")?.remove();s.activeBubble=null;
  const bubble=document.querySelector(`[data-bubble="${index}"]`);
  if(choice!==n.correct) {
    s.polluted=true;
    document.querySelector(".nereus-water")?.classList.add("is-polluted");
    bubble?.classList.add("nereus-dirty-burst");
    bubble?.insertAdjacentHTML("beforeend",`<img class="nereus-bubble-effect" src="${NEREUS_MEDIA.cloud}" alt="">`);
    nereusLater(()=>nereusMistake(n.hint),450);
    return;
  }
  playSound("correct");s.polluted=false;s.feedback="";
  document.querySelector(".nereus-water")?.classList.remove("is-polluted");
  bubble?.classList.add("nereus-clean-burst");
  bubble?.insertAdjacentHTML("beforeend",`<img class="nereus-bubble-effect" src="${NEREUS_MEDIA.pop}" alt="">`);
  nereusLater(()=>{
    s.checkedBubbles.push(index);s.busy=false;
    if(s.checkedBubbles.length===NEREUS_BUBBLE_NEWS.length) nereusCompleteGame();
    else renderNereusGame();
  },450);
}

/* ============================================================
   10. МІНІГРА 2 — СВАЙПЕР / МИША, ПАЛЕЦЬ, КНОПКИ
   При помилці та сама картка повертається для повторної спроби.
============================================================ */
function nereusRenderFacts() {
  const s=nereusState, item=s.factOrder[s.question];
  return `<div class="nereus-fact-game">
    ${nereusCounter("Перевірено: "+s.question+" / "+s.factOrder.length)}
    <div class="nereus-fact-field">
      <button class="nereus-portal fake" onclick="nereusFactAnswer(false)"><span>✕</span>Фейк<span class="nereus-portal-arrow">←</span></button>
      <div class="nereus-fact-card" id="nereusFactCard" tabindex="0" aria-label="Твердження. Стрілка ліворуч — фейк; праворуч — факт.">
        <span class="nereus-fact-card-label">Повідомлення</span><p>${item[0]}</p><span class="nereus-swipe-cue">← Перетягни картку →</span>
      </div>
      <button class="nereus-portal fact" onclick="nereusFactAnswer(true)"><span>✓</span>Факт<span class="nereus-portal-arrow">→</span></button>
    </div>${nereusFeedback()}
  </div>`;
}
function nereusBindSwipe() {
  const card=document.getElementById("nereusFactCard");
  if(!card)return;
  let from=null,dx=0;
  card.addEventListener("pointerdown",e=>{
    if(!nereusCanPlay(1)||e.button!==0)return;
    from=e.clientX;dx=0;card.setPointerCapture(e.pointerId);card.classList.add("dragging");
  });
  card.addEventListener("pointermove",e=>{
    if(from===null)return;
    dx=e.clientX-from;card.style.transform=`translateX(${dx}px) rotate(${Math.max(-14,Math.min(14,dx/15))}deg)`;
  });
  const reset=()=>{from=null;card.classList.remove("dragging");card.style.transform="";};
  card.addEventListener("pointerup",()=>{
    if(from===null)return;
    const result=Math.abs(dx)>=Math.min(75,card.offsetWidth/4)?dx>0:null;reset();
    if(result!==null)nereusFactAnswer(result);
  });
  card.addEventListener("pointercancel",reset);card.addEventListener("lostpointercapture",reset);
  card.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();nereusFactAnswer(e.key==="ArrowRight");}});
}
function nereusFactAnswer(isFact) {
  if(!nereusCanPlay(1))return;
  const s=nereusState,item=s.factOrder[s.question];
  if(isFact!==item[1]){nereusMistake(item[2]);return;}
  s.busy=true;playSound("correct");
  document.getElementById("nereusFactCard")?.classList.add(isFact?"swipe-fact":"swipe-fake");
  nereusLater(()=>{
    s.question++;s.feedback="";s.busy=false;
    if(s.question===s.factOrder.length)nereusCompleteGame();else renderNereusGame();
  },300);
}

/* ============================================================
   11. МІНІГРА 3 — ФОТО-ДЕТЕКТИВ
   Лупа збільшує справжні пікселі поточного зображення.
   Висновки відкриваються тільки після перегляду архіву.
============================================================ */
function nereusPhotoImage(c, original) {
  return `<div class="nereus-photo-image ${original?"original":"current"}">
    <img src="${c.altered&&!original?NEREUS_MEDIA.dragon:NEREUS_MEDIA.photos[c.image]}" data-fallback="${c.fallback}" alt="Навчальна реконструкція" onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;delete this.dataset.fallback}else{this.style.visibility='hidden'}">
    ${!original?'<div class="nereus-photo-lens" id="nereusPhotoLens" aria-hidden="true"></div>':""}
  </div>`;
}
function nereusRenderPhoto() {
  const s=nereusState,c=NEREUS_PHOTOS[s.question];
  return `<div class="nereus-photo-game">
    ${nereusCounter("Справи: "+s.question+" / "+NEREUS_PHOTOS.length)}
    <div class="cf-photo-toolbar"><img src="${NEREUS_MEDIA.loupe}" alt="Лупа"><span>Наведи лупу на зображення та досліди архів.</span></div>
    <div class="nereus-photo-layout">
      <section class="nereus-photo-card">
        <h3>${c.title}</h3>${nereusPhotoImage(c,false)}<p>${c.caption}</p>
      </section>
      <section class="nereus-photo-card">
        <h3>Архівний доказ</h3>
        ${s.photoOpened?`${nereusPhotoImage(c,true)}<p>${c.archive}</p><button class="btn" onclick="nereusPhotoEvidence()">${s.photoEvidence?"✓ Доказ досліджено":"Дослідити доказ"}</button>`:`<div class="nereus-archive-locked"><img src="${ASSETS.artifactMirror}" alt=""><button class="btn" onclick="nereusPhotoOpen()">Відкрити архів</button></div>`}
      </section>
    </div>
    ${s.photoEvidence?`<div class="nereus-photo-evidence">${c.clue}</div><div class="nereus-choice-grid">${c.options.map((o,i)=>`<button class="btn" onclick="nereusPhotoAnswer(${i})">${o}</button>`).join("")}</div>`:""}
    ${nereusFeedback()}
  </div>`;
}
function nereusPhotoOpen(){if(!nereusCanPlay(2))return;nereusState.photoOpened=true;playSound("click");renderNereusGame();}
function nereusPhotoEvidence(){if(!nereusCanPlay(2)||!nereusState.photoOpened)return;nereusState.photoEvidence=true;playSound("click");renderNereusGame();}
function nereusBindPhotoLens(){
  const frame=document.querySelector(".nereus-photo-image.current"), lens=document.getElementById("nereusPhotoLens"), img=frame?.querySelector("img");
  if(!frame||!lens||!img)return;
  function move(e){
    if(!img.complete||!img.naturalWidth)return;
    const b=img.getBoundingClientRect(), f=frame.getBoundingClientRect();
    const x=Math.max(0,Math.min(b.width,e.clientX-b.left)),y=Math.max(0,Math.min(b.height,e.clientY-b.top));
    lens.style.display="block";lens.style.left=(b.left-f.left+x)+"px";lens.style.top=(b.top-f.top+y)+"px";
    const scale=Math.min(b.width/img.naturalWidth,b.height/img.naturalHeight);
    const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
    lens.style.backgroundImage=`url("${img.currentSrc||img.src}")`;
    lens.style.backgroundSize=(w*2.2)+"px "+(h*2.2)+"px";
    lens.style.backgroundPosition=(lens.offsetWidth/2-(x-(b.width-w)/2)*2.2)+"px "+(lens.offsetHeight/2-(y-(b.height-h)/2)*2.2)+"px";
  }
  frame.addEventListener("pointermove",move);frame.addEventListener("pointerdown",move);
  frame.addEventListener("pointerleave",()=>lens.style.display="none");
  frame.addEventListener("pointercancel",()=>lens.style.display="none");
}
function nereusPhotoAnswer(choice) {
  if(!nereusCanPlay(2)||!nereusState.photoEvidence)return;
  const s=nereusState,c=NEREUS_PHOTOS[s.question];
  if(choice!==c.correct){nereusMistake(c.hint);return;}
  playSound("correct");s.question++;s.feedback="";s.photoEvidence=false;s.photoOpened=false;
  if(s.question===NEREUS_PHOTOS.length)nereusCompleteGame();else renderNereusGame();
}

/* ============================================================
   12. МІНІГРА 4 — РИБОЛОВЛЯ
   Рибки залишаються на екрані, доки гравець не обере їх.
   Жодних випадкових помилок через таймер. Клік/тап — закид.
============================================================ */
function nereusRenderFishing() {
  const s=nereusState, remaining=s.fishOrder;
  return `<div class="nereus-fishing-game">
    ${nereusCounter("Клікбейти: "+s.fishCaught+" / 10 • Відпущено: "+(s.fishDone.length-s.fishCaught)+" / 6 • У водоймі: "+(16-s.fishDone.length))}
    <div class="nereus-fish-field">
      ${remaining.map((index,slot)=>s.fishDone.includes(index)?"":`<button class="nereus-fish fish-slot-${slot}" aria-label="Спіймати рибку" data-fish="${index}" onclick="nereusOpenFish(${index})" style="--fish-delay:${-slot*0.87}s;--fish-x:${12.5+(slot%4)*25}%;--fish-y:${13+(Math.floor(slot/4))*24}%">
        <span class="nereus-fish-emoji">🐟</span><img src="${NEREUS_MEDIA.fish[s.fishSkins[index]]}" alt="" onerror="this.style.display='none'">
      </button>`).join("")}
      <div class="nereus-fishing-gear" aria-hidden="true"><img class="nereus-rod" src="${NEREUS_MEDIA.rod}" alt="" onerror="this.style.display='none'"><span class="nereus-rod-fallback">🎣</span></div>
    </div>
    ${nereusFeedback()}
  </div>`;
}
/* Рух гачка за курсором; DOM-спрайт не залежить від ліміту розміру CSS cursor. */
function nereusBindHook(){
  const field=document.querySelector(".nereus-fish-field");if(!field)return;
  field.insertAdjacentHTML("beforeend",`<img class="nereus-hook-cursor" src="${NEREUS_MEDIA.hook}" alt="" onerror="this.remove();">`);
  const hook=field.querySelector(".nereus-hook-cursor");
  const moveHook=e=>{
    if(e.pointerType==="touch"||!hook||!hook.isConnected||nereusState?.activeFish!==null)return;
    const r=field.getBoundingClientRect();hook.style.left=(e.clientX-r.left)+"px";hook.style.top=(e.clientY-r.top)+"px";hook.classList.add("visible");field.classList.add("has-hook");
  };
  field.addEventListener("pointerenter",moveHook);field.addEventListener("pointermove",moveHook);
  const hide=()=>{hook?.classList.remove("visible");field.classList.remove("has-hook");};
  field.addEventListener("pointerleave",hide);field.addEventListener("pointerdown",hide);
}
function nereusOpenFish(index) {
  if(!nereusCanPlay(3)||nereusState.activeFish!==null||!NEREUS_FISH_HEADLINES[index]||nereusState.fishDone.includes(index))return;
  nereusState.activeFish=index;playSound("click");
  const screen=document.getElementById("nereusScreen");
  const fish=document.querySelector(`[data-fish="${index}"]`);
  const rod=document.querySelector(".nereus-fishing-gear");
  // Короткий закид волосіні від вудки до обраної рибки.
  // Розміщення рахуємо за фактичними координатами, тому працює і на телефоні.
  if(screen?.getBoundingClientRect && fish?.getBoundingClientRect && rod?.getBoundingClientRect){
    const root=screen.getBoundingClientRect(), f=fish.getBoundingClientRect(), r=rod.getBoundingClientRect();
    const x=r.left-root.left+r.width*.45,y=r.top-root.top+r.height*.13;
    const tx=f.left-root.left+f.width*.5,ty=f.top-root.top+f.height*.25;
    const length=Math.hypot(tx-x,ty-y),angle=Math.atan2(ty-y,tx-x)*180/Math.PI;
    screen.insertAdjacentHTML("beforeend",`<div class="nereus-cast-line" id="nereusCastLine" style="left:${x}px;top:${y}px;width:${length}px;--cast-angle:${angle}deg"></div><img class="nereus-cast-float" id="nereusCastFloat" src="${NEREUS_MEDIA.float}" style="left:${tx}px;top:${ty}px" alt="" onerror="this.style.display='none'">`);
  }
  nereusLater(()=>{
    document.getElementById("nereusCastLine")?.remove();
    document.getElementById("nereusCastFloat")?.remove();
    nereusShowFishChoice(index);
  },380);
}
function nereusShowFishChoice(index) {
  if(!nereusCanPlay(3)||nereusState.activeFish!==index)return;
  document.getElementById("nereusScreen").insertAdjacentHTML("beforeend",`<div id="nereusFishOverlay" class="nereus-fish-overlay" role="dialog" aria-modal="true" aria-label="Риболовля">
    <div class="safe-builder-end-card nereus-fish-card">
      <div class="nereus-fish-preview"><span>🐟</span><img src="${NEREUS_MEDIA.fish[nereusState.fishSkins[index]]}" alt="" onerror="this.style.display='none'"><img class="nereus-float" src="${NEREUS_MEDIA.float}" alt="" onerror="this.style.display='none'"></div>
      <h2>${NEREUS_FISH_HEADLINES[index][0]}</h2>
      <p>Це заголовок-пастка чи звичайна новина?</p>
      <div class="nereus-choice-grid"><button class="btn" onclick="nereusFishAnswer(true)">🎣 Виловити клікбейт</button><button class="btn" onclick="nereusFishAnswer(false)">↗ Відпустити новину</button></div>
      <button class="btn nereus-secondary" onclick="nereusCloseFish()">← Обрати іншу рибку</button>
    </div>
  </div>`);
  const fishOverlay=document.getElementById("nereusFishOverlay");
  fishOverlay?.addEventListener("keydown",e=>{if(e.key==="Escape")nereusCloseFish();});
}
function nereusCloseFish(){if(!nereusState||nereusState.busy)return;nereusState.activeFish=null;document.getElementById("nereusFishOverlay")?.remove();}
function nereusFishAnswer(catchFish) {
  if(!nereusCanPlay(3)||nereusState.activeFish===null||!document.getElementById("nereusFishOverlay"))return;
  const s=nereusState,index=s.activeFish,item=NEREUS_FISH_HEADLINES[index];
  const correct=catchFish===item[1];
  s.busy=true;s.activeFish=null;document.getElementById("nereusFishOverlay")?.remove();
  const fish=document.querySelector(`[data-fish="${index}"]`);
  if(fish){
    fish.classList.add(correct?(catchFish?"fish-caught":"fish-released"):"fish-missed");
    fish.insertAdjacentHTML("beforeend",`<span class="nereus-fish-effect"><img src="${correct?NEREUS_MEDIA.correct:NEREUS_MEDIA.wrong}" alt="" onerror="this.style.display='none'">${correct?"✓":"✕"}</span>`);
    if(correct&&catchFish)animateFishLift(fish,index);
  }
  if(correct)playSound("correct");
  nereusLater(()=>{
    if(!correct){nereusMistake(item[2]);return;}
    s.fishDone.push(index);if(catchFish)s.fishCaught++;
    s.busy=false;s.feedback="";
    if(s.fishDone.length===16 && s.fishCaught===10)nereusCompleteGame();else renderNereusGame();
  },correct&&catchFish?1250:550);
}

/* ============================================================
   13. ФІНАЛ ОЗЕРА — КРИСТАЛ + ДЗЕРКАЛО ПРАВДИ
   Окрема функція, не викликаємо відсутню openLevelReward().
   Повернення на карту працює через наявний showMap().
============================================================ */
function showNereusFinal() {
  if(nereusProgress()!==100)return;
  speakLevelComplete(3);
  nereusClearTimers();nereusState=null;playSound("crystal");
  app.innerHTML=`<section class="screen nereus-screen nereus-final-screen" ${bg(ASSETS.level3)}>
    <div class="nereus-result-wrap">
      <div class="safe-builder-end-card nereus-final-card">
        <div class="nereus-final-rewards"><img src="${ASSETS.blueOn}" alt="Синій кристал"><img src="${ASSETS.artifactMirror}" alt="Дзеркало правди"></div>
        <h2>Озеро Фейків врятовано!</h2>
        <p><strong>Нереус:</strong> Чудова робота! Тепер ти знаєш, як перевіряти джерела, відрізняти факти, досліджувати фото й не піддаватися клікбейту.</p>
        <p class="safe-builder-end-progress">Синій кристал: 100%<br>Артефакт — Дзеркало правди</p>
        <p>Рушай до Печери Даних, де на тебе чекає Байті!</p>
        <button class="btn" onclick="playSound('click');showMap()">🗺️ На карту світу</button>
      </div>
    </div>
  </section>`;
}
/* ============================================================
   КІНЕЦЬ БЛОКУ НЕРЕУСА
   Наступні рівні Байті, Айро та Цитадель залишаються нижче.
============================================================ */

/* ============================================================
   РІВНІ 4–5 — БАЙТІ / АЙРО. ВІСІМ ІНТЕРАКТИВНИХ ІГОР
   Спільний HUD, правила, три серця, повтор та нагорода.
   Усі дані навчальні, вигадані; реальні паролі не вводяться.
============================================================ */
const CYBER_FINAL_LEVELS = {
  4:{name:"Байті",color:"#f08bc8",mentor:ASSETS.anubisa,crystal:ASSETS.pinkOn,artifact:ASSETS.artifactSphere,crystalName:"Рожевий кристал",backgrounds:Array.from({length:4},(_,i)=>"Baiti/byte-game"+(i+1)+"-bg.png")},
  5:{name:"Айро",color:"#f16d68",mentor:ASSETS.airo,crystal:ASSETS.redOn,artifact:ASSETS.artifactAiro,crystalName:"Червоний кристал",backgrounds:Array.from({length:4},(_,i)=>"AIRO/airo-game"+(i+1)+"-bg.png")}
};
const CYBER_FINAL_GAMES={
  4:[
    {title:"Захисний сортувальник",rules:"Перетягни кристал у сейф, якщо інформація приватна. У відкритий архів — лише нечутливі дані. Можна також натиснути на сховище.",win:"Ти захистив особисті дані!"},
    {title:"Налаштування приватності",rules:"Зміни параметри навчального профілю так, щоб незнайомці не бачили твої дані, не могли писати тобі й відстежувати місце.",win:"Профіль налаштовано безпечніше!"},
    {title:"Хто стукає в друзі?",rules:"Переглянь профіль, повідомлення та результат перевірки. Приймай лише підтверджених знайомих; підозрілі запити відхиляй або блокуй.",win:"Ти перевіряєш людей, а не лише їхні аватарки!"},
    {title:"Цифровий слід",rules:"Знайди на кожному фото три приватні деталі. Натисни на них чарівним пензликом, щоб приховати. Лише потім перевір публікацію.",win:"На всіх трьох навчальних фото приватні деталі приховано!"}
  ],
  5:[
    {title:"Детектор Deepfake",rules:"Переглянь навчальні відеоповідомлення. Використай сканер, прочитай підозрілі ознаки та звірся зі знайомим через інший канал. Не довіряй відео лише через обличчя чи голос.",win:"Ти навчився незалежно перевіряти повідомлення!"},
    {title:"Майстерня запитів",rules:"Склади корисний запит: обери завдання, контекст і формат. Потім перевір навчальну відповідь за довідкою. ШІ може помилятися.",win:"Ти вмієш будувати чіткі запити та перевіряти відповіді ШІ!"},
    {title:"Справжній чи AI-арт?",rules:"Порівняй дві навчальні ілюстрації, знайди три зміни у другій, а потім перевір відомості про їх походження. Дивна деталь не доводить, що картинку створив ШІ.",win:"Ти перевіряєш ілюстрації та їхнє походження!"},
    {title:"Баланс ШІ",rules:"Перетягни картку на відповідну чашу терезів: відповідальне використання чи небезпечне. Можна також натиснути на чашу.",win:"Ти вмієш користуватися ШІ відповідально!"}
  ]
};
/* ---------- 4.1: сортування даних ---------- */
const BYTE_SORT=[
 ["Домашня адреса",true,"Адреса розкриває місце проживання."],
 ["Улюблений колір",false,"Колір сам по собі не розкриває особу."],
 ["Пароль від гри",true,"Паролі не передають іншим."],
 ["Назва улюбленої гри",false,"Назва гри без особистих відомостей не є секретом."],
 ["Номер телефону",true,"Телефон може використати незнайомець."],
 ["Фото паспорта",true,"Документи містять персональні дані."],
 ["Вигаданий малюнок дракона",false,"Малюнок без приватних деталей можна показати з дозволу автора."],
 ["Код входу з SMS",true,"Одноразові коди не повідомляють нікому."],
 ["Назва улюбленої страви",false,"Це нечутлива інформація без інших деталей."],
 ["Геолокація в реальному часі",true,"Місце перебування не публікують відкрито."]
];
/* ---------- 4.2: налаштування профілю ---------- */
const BYTE_SETTINGS=[
 ["Хто бачить мої дописи?",["Усі","Лише підтверджені друзі"],1],
 ["Хто надсилає повідомлення?",["Лише підтверджені друзі","Усі"],0],
 ["Показувати точну геолокацію?",["Так","Ні"],1],
 ["Показувати телефон і адресу?",["Ні","Так"],0],
 ["Позначки на фото без мого дозволу?",["Дозволити","Перевіряти перед публікацією"],1],
 ["Хто може знайти мене за телефоном?",["Лише я","Усі"],0]
];
/* ---------- 4.3: запити у друзі ---------- */
const BYTE_FRIENDS=[
 ["Оля","Привіт! Це Оля з гуртка. Додай мене.","Ти зв'язався з Олею за вже відомим контактом: вона підтвердила запит.",true],
 ["Максим","Ми разом збирали робота. Додай мене!","Максим підтвердив запит через відомий контакт.",true],
 ["CrystalFox_77","Додай мене! Дам безкоштовні кристали, тільки напиши пароль.","Немає знайомого контакту. Прохання передати пароль — небезпечне.",false],
 ["GameSupport_24","Я адміністратор гри. Надішли код входу в чат.","Справжня підтримка не просить одноразовий код. Акаунт не підтверджено.",false],
 ["LunaPlay","Привіт, я твоя нова подруга. Напиши адресу й школу.","Ви не знайомі. Запитує приватні дані.",false],
 ["Артем","Привіт, це Артем з баскетболу!","Знайомий Артем підтвердив запит особисто.",true]
];
/* ---------- 4.4: фото і точні відносні координати зон ---------- */
const BYTE_PHOTOS=[
 {title:"Фото песика вдома",zones:[[3,64,35,35,"Документ"],[39,63,20,25,"Ключі з номером"],[70,34,29,33,"Пароль Wi-Fi"]]},
 {title:"Фото шкільного рюкзака",zones:[[6,53,25,18,"Ім’я й адреса"],[37,70,33,25,"Школа і клас"],[77,53,21,24,"Код входу"]]},
 {title:"Фото валізи перед подорожжю",zones:[[2,73,29,26,"Телефон"],[31,69,44,26,"Дані подорожі й штрихкод"],[71,48,25,29,"Домашня адреса"]]}
];
/* ---------- 5.1: симульовані повідомлення, незалежна перевірка ---------- */
const AIRO_DEEPFAKE=[
 {msg:"Терміново! Скинь мені код входу, інакше я втрачу акаунт!",clue:"Поспіх і прохання про код — небезпека. Ефект спотворення сам по собі не є доказом.",verify:"Максим через знайомий номер підтвердив: відео не його.",safe:false,glitch:true},
 {msg:"Привіт! Нагадай, коли ми зустрічаємося на гуртку.",clue:"Зовнішність і голос не гарантують справжність.",verify:"Максим особисто підтвердив, що надіслав повідомлення.",safe:true,glitch:false},
 {msg:"Я знайшов подарунок для тебе. Відкрий посилання й введи пароль!",clue:"Невідома адреса і прохання пароля — причина зупинитися.",verify:"Максим за відомим контактом не підтвердив повідомлення.",safe:false,glitch:true}
];
/* ---------- 5.2: промпти як кнопки-фрагменти, без реального надсилання ---------- */
const AIRO_PROMPTS=[
 [["Поясни, як зробити проєкт про космос.",false],["Мене звати Оля, живу на вул. Казковій, 12.",true],["Напиши п’ять цікавих запитань.",false]],
 [["Допоможи створити безпечний пароль.",false],["Мій справжній пароль DEMO-1234.",true],["Запропонуй загальні правила.",false],["Код входу 482916.",true]],
 [["Запропонуй план презентації про тварин.",false],["Мій телефон 000 000 0000.",true],["Моя школа 000, клас 3-Б.",true],["Зроби 5 слайдів.",false]]
];
/* ---------- 5.3: дві намальовані ШІ навчальні версії ---------- */
const AIRO_ART_ZONES=[[55.8,9,7,8,"Додаткове око"],[54,45,6,16,"Зайва передня лапа"],[90,22,9,20,"Ліхтар без опори"]];
/* ---------- 5.4: баланс відповідального використання ---------- */
const AIRO_BALANCE=[
 ["Попросити ШІ пояснити тему і перевірити відповідь у підручнику",true],
 ["Здати чужу відповідь ШІ за власну роботу",false],
 ["Створити казку разом із ШІ й зазначити його допомогу",true],
 ["Вставити в чат свій пароль або чужі документи",false],
 ["Використати ШІ для ідей та обговорити їх з учителем",true],
 ["Поширити підроблене відео однокласника без дозволу",false],
 ["Перевірити факти перед тим, як поширити допис",true],
 ["Вірити всьому, що відповів чат-бот",false]
];
/* ============================================================
   СТАН, ЗАПУСК, ЗАГАЛЬНА ОБОЛОНКА
============================================================ */
let cyberFinalState=null;
function cyberFinalNewState(levelId,taskIndex,stage="intro"){
  return {levelId,taskIndex,stage,lives:3,question:0,feedback:"",busy:false,found:[],checked:false,verified:false,removed:[],
    settings:BYTE_SETTINGS.map(x=>1-x[2]),privacyChecked:false,paint:[],promptSelections:[],promptSent:false,order:nereusShuffle((levelId===4?BYTE_SORT:AIRO_BALANCE).map((_,i)=>i))};
}
function openCyberFinalGame(levelId,taskIndex){
  if(!CYBER_FINAL_GAMES[levelId]?.[taskIndex])return;
  closeModal();closeKodusMapHint();cyberFinalState=cyberFinalNewState(levelId,taskIndex);renderCyberFinalGame();
}
function openAnubisaGame(levelId,taskIndex){openCyberFinalGame(4,taskIndex);}
function openTifonGame(levelId,taskIndex){openCyberFinalGame(5,taskIndex);}
function openBaitiGame(levelId,taskIndex){openCyberFinalGame(4,taskIndex);}
function openAiroGame(levelId,taskIndex){openCyberFinalGame(5,taskIndex);}
function cfGame(){return CYBER_FINAL_GAMES[cyberFinalState.levelId][cyberFinalState.taskIndex];}
function cfConfig(){return CYBER_FINAL_LEVELS[cyberFinalState.levelId];}
function cfCan(level,task){return cyberFinalState?.stage==="play"&&cyberFinalState.levelId===level&&cyberFinalState.taskIndex===task&&!cyberFinalState.busy;}
function cfProgress(level=cyberFinalState.levelId){return [0,1,2,3].filter(i=>(completedTasks[level]||[]).includes(i)).length*25;}
function cfImg(path,alt="",cls=""){return `<img class="${cls}" src="${path}" alt="${alt}" draggable="false" onerror="this.style.display='none'">`;}
function cfButton(text,onClick,extra=""){return `<button type="button" class="btn ${extra}" onclick="${onClick}">${text}</button>`;}
function cfCount(total){return `<div class="nereus-counter">Завдання: ${cyberFinalState.question} / ${total}</div>`;}
function renderCyberFinalGame(){
  const s=cyberFinalState;if(!s)return;
  const c=cfConfig(),g=cfGame();let content="";
  const hud=`<header class="cyber-game-hud">${cfButton("← До випробувань","cyberFinalReturn()")}${s.stage==="play"?renderGameHUD(g.title,s.lives):""}</header>`;
  if(s.stage==="intro"||s.stage==="rules"){
    content=`${hud}<div class="nereus-mentor-stage ${s.stage==="rules"?"is-rules":""}"><div class="nereus-mentor-position"><button class="safe-builder-mentor-button" onclick="cyberFinalNext()" ${s.stage==="rules"?"disabled":""}>${cfImg(c.mentor,c.name,"safe-builder-mentor")}</button>${s.stage==="intro"?'<div class="nereus-mentor-hint">Натисни на наставника</div>':""}</div>${s.stage==="rules"?`<div class="safe-builder-dialog nereus-rules"><h2>${g.title}</h2><p><b>${c.name}:</b> ${g.rules}</p><div class="safe-intro-note">❤️ Три спроби. Якщо помилишся, я підкажу.</div>${cfButton("Почати випробування","cyberFinalNext()")}</div>`:""}</div>`;
  }else if(s.stage==="play"){
    const games=s.levelId===4?[cfRenderSort,cfRenderSettings,cfRenderFriend,cfRenderPrivacy]:[cfRenderDeepfake,cfRenderPrompt,cfRenderArt,cfRenderBalance];
    content=`${hud}<main class="cf-play">${games[s.taskIndex]()}${s.feedback?`<div class="nereus-feedback" role="status">${cfImg(c.mentor)}<div><b>${c.name}:</b> ${s.feedback}</div></div>`:""}</main>`;
  }else{
    const win=s.stage==="victory",progress=cfProgress();
    content=`<div class="nereus-result-wrap"><div class="safe-builder-end-card nereus-result">${cfImg(win?c.crystal:c.mentor,"","nereus-result-image")}<h2>${win?"Випробування пройдено!":"Спробуй ще раз!"}</h2><p>${win?g.win:s.feedback}</p>${win?`<p class="safe-builder-end-progress">${c.crystalName}: ${progress}%</p>`:""}${cfButton(win?(progress===100?"✨ Завершити рівень":"← До випробувань"):"Повторити випробування",win?(progress===100?"cyberFinalFinishLevel()":"cyberFinalReturn()"):"cyberFinalRestart()")}${win?"":cfButton("← До випробувань","cyberFinalReturn()","nereus-secondary")}</div></div>`;
  }
  app.innerHTML=`<section class="screen nereus-screen cf-screen" style="--cf-color:${c.color};--bg:url('${c.backgrounds[s.taskIndex]}')">${content}</section>`;
  if(s.stage==="play"&&((s.levelId===4&&s.taskIndex===0)||(s.levelId===5&&s.taskIndex===3))) cfBindDrag();
  if(s.stage==="play"&&s.levelId===4&&s.taskIndex===3)cfBindBrush();
}
function cyberFinalNext(){const s=cyberFinalState;if(!s)return;if(s.stage==="intro"){s.stage="rules";speakTaskRules();}else if(s.stage==="rules"){stopGameVoice();s.stage="play";}else return;playSound("click");renderCyberFinalGame();}
function cyberFinalRestart(){const s=cyberFinalState;if(!s)return;cyberFinalState=cyberFinalNewState(s.levelId,s.taskIndex,"play");renderCyberFinalGame();}
function cyberFinalReturn(){if(!cyberFinalState)return;const id=cyberFinalState.levelId;cyberFinalState=null;showLevel(id);openChallenge(id);}
function cfWrong(hint){const s=cyberFinalState;if(s?.stage!=="play")return;playSound("wrong");s.lives=Math.max(0,s.lives-1);s.feedback=hint;if(!s.lives)s.stage="retry";renderCyberFinalGame();}
function cfAdvance(total){const s=cyberFinalState;if(s?.stage!=="play")return;playSound("correct");s.question++;s.feedback="";s.found=[];s.checked=false;s.verified=false;s.removed=[];s.paint=[];s.promptSelections=[];s.promptSent=false;if(s.question>=total)cyberFinalComplete();else renderCyberFinalGame();}
function cyberFinalComplete(){const s=cyberFinalState;if(s?.stage!=="play")return;const before=cfProgress();registerPasswordCastleTask(s.levelId,s.taskIndex);s.stage="victory";if(before<100&&cfProgress()===100)playSound("crystal");renderCyberFinalGame();}
function cyberFinalFinishLevel(){
  const s=cyberFinalState;if(!s||cfProgress()!==100)return;const c=cfConfig(),next=s.levelId===4?"Башта алгоритмів":"Цитадель Хаосу";const id=s.levelId;cyberFinalState=null;speakLevelComplete(id);
  app.innerHTML=`<section class="screen nereus-screen" ${bg(LEVELS.find(l=>l.id===id).bg)}><div class="nereus-result-wrap"><div class="safe-builder-end-card nereus-final-card"><h2>${c.crystalName} заряджено!</h2><div class="nereus-final-rewards">${cfImg(c.crystal)}${cfImg(c.artifact)}</div><p>Артефакт отримано! Наступна зупинка: ${next}.</p>${cfButton("← До карти","showMap()")}</div></div></section>`;
}
/* ============================================================
   МЕХАНІКИ — КРИСТАЛИ І ТЕРЕЗИ: МИША / ПАЛЕЦЬ / КНОПКА
============================================================ */
function cfRenderSort(){
  const s=cyberFinalState,item=BYTE_SORT[s.order[s.question]];
  return `<div class="cf-workbench cf-sort-workbench">${cfCount(BYTE_SORT.length)}
  <p class="cf-sort-instruction">Перенеси кристал у потрібне сховище</p>
  <div class="cf-sort cf-sort-natural">
    <button type="button" class="cf-drop cf-natural-target" data-choice="true" onclick="cfSortChoice(true)" aria-label="Приватне — у сейф"><strong>🔒 У сейф</strong></button>
    <div class="cf-drag cf-crystal-tile" id="cfDrag">${cfImg("Baiti/byte-data-crystal.png","Кристал")}<strong>${item[0]}</strong></div>
    <button type="button" class="cf-drop cf-natural-target" data-choice="false" onclick="cfSortChoice(false)" aria-label="Нечутливе — у відкритий архів"><strong>📂 У відкритий архів</strong></button>
  </div></div>`;
}
function cfSortChoice(choice){if(!cfCan(4,0))return;const item=BYTE_SORT[cyberFinalState.order[cyberFinalState.question]];if(choice===item[1])cfAdvance(BYTE_SORT.length);else cfWrong(item[2]);}
function cfRenderBalance(){
  const s=cyberFinalState,item=AIRO_BALANCE[s.order[s.question]];
  return `<div class="cf-workbench">${cfCount(AIRO_BALANCE.length)}<div class="cf-balance"><div id="cfDrag" class="cf-drag cf-scenario"><strong>${item[0]}</strong></div><div class="cf-scale">${cfImg("AIRO/airo-balance-scale.png","Магічні терези")}<button class="cf-drop cf-pan left" data-choice="true" onclick="cfBalanceChoice(true)">Відповідально</button><button class="cf-drop cf-pan right" data-choice="false" onclick="cfBalanceChoice(false)">Небезпечно</button></div></div></div>`;
}
function cfBalanceChoice(choice){if(!cfCan(5,3))return;const item=AIRO_BALANCE[cyberFinalState.order[cyberFinalState.question]];if(choice===item[1])cfAdvance(AIRO_BALANCE.length);else cfWrong(item[1]?"Цей приклад передбачає перевірку, творчість і відповідальність.":"Цей приклад може порушити приватність, чесність або завдати шкоди.");}
function cfBindDrag(){
  const tile=document.getElementById("cfDrag");if(!tile)return;let start=null;
  tile.addEventListener("pointerdown",e=>{start={x:e.clientX,y:e.clientY};tile.setPointerCapture?.(e.pointerId);tile.classList.add("dragging");});
  tile.addEventListener("pointermove",e=>{if(start){
    tile.style.transform=`translate(${e.clientX-start.x}px,${e.clientY-start.y}px)`;
    for(const el of document.querySelectorAll(".cf-drop")){const b=el.getBoundingClientRect();el.classList.toggle("cf-target-glow",e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom);}
  }});
  function reset(){start=null;tile.style.transform="";tile.classList.remove("dragging");document.querySelectorAll(".cf-target-glow").forEach(el=>el.classList.remove("cf-target-glow"));}
  tile.addEventListener("pointerup",e=>{if(!start)return;const hit=Array.from(document.querySelectorAll(".cf-drop")).find(el=>{const b=el.getBoundingClientRect();return e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom;});reset();if(hit){const choice=hit.dataset.choice==="true";if(cyberFinalState.levelId===4)cfSortChoice(choice);else cfBalanceChoice(choice);}});
  tile.addEventListener("pointercancel",reset);
}
/* ---------- ПРИВАТНІСТЬ: перемикачі, перевірка конфігурації ---------- */
function cfRenderSettings(){
 const s=cyberFinalState;
 return `<div class="cf-panel cf-settings"><h2>Приватність навчального профілю</h2>
 ${BYTE_SETTINGS.map((item,i)=>{const checked=s.privacyChecked,ok=s.settings[i]===item[2];return `<div class="cf-setting ${checked?(ok?"privacy-ok":"privacy-bad"):""}"><div><span>${item[0]}</span>${checked?`<small class="cf-row-result">${ok?"✓ Безпечно":"✕ Потрібно виправити"}</small>`:""}</div><div class="cf-switch" role="group" aria-label="${item[0]}">${item[1].map((text,j)=>`<button aria-pressed="${s.settings[i]===j}" class="${s.settings[i]===j?"selected":""} ${checked&&s.settings[i]===j?(ok?"choice-good":"choice-bad"):""}" onclick="cfSetPrivacy(${i},${j})">${text}</button>`).join("")}</div></div>`;}).join("")}
 ${cfButton("Зберегти налаштування","cfCheckPrivacy()")}</div>`;
}
function cfSetPrivacy(i,j){if(!cfCan(4,1)||!BYTE_SETTINGS[i]||![0,1].includes(j))return;cyberFinalState.settings[i]=j;renderCyberFinalGame();}
function cfCheckPrivacy(){
 if(!cfCan(4,1))return;const s=cyberFinalState;s.privacyChecked=true;
 const wrong=BYTE_SETTINGS.map((item,i)=>s.settings[i]!==item[2]?item[0]:null).filter(Boolean);
 if(!wrong.length){playSound("correct");cyberFinalComplete();}
 else cfWrong("Червоним позначено "+wrong.length+" небезпечні параметри. Обери безпечніші варіанти й збережи знову.");
}
/* ---------- ЗАПИТИ У ДРУЗІ: доказ, а не оцінка за обличчям ---------- */
function cfRenderFriend(){
  const s=cyberFinalState,item=BYTE_FRIENDS[s.question];
  return `<div class="cf-workbench">${cfCount(BYTE_FRIENDS.length)}<div class="cf-panel cf-profile">${cfImg("Baiti/byte-avatar-0"+(s.question+1)+".png","Аватар","cf-avatar")}<div><h2>${item[0]}</h2><p>«${item[1]}»</p>${cfButton("Перевірити запит","cfVerifyFriend()")}${s.verified?`<div class="cf-evidence">${item[2]}</div><div class="cf-actions">${cfButton("Прийняти","cfFriendChoice(true)")}${cfButton("Не приймати","cfFriendChoice(false)")}</div>`:""}</div></div></div>`;
}
function cfVerifyFriend(){if(!cfCan(4,2))return;cyberFinalState.verified=true;renderCyberFinalGame();}
function cfFriendChoice(choice){if(!cfCan(4,2)||!cyberFinalState.verified)return;const item=BYTE_FRIENDS[cyberFinalState.question];if(choice===item[3])cfAdvance(BYTE_FRIENDS.length);else cfWrong(item[2]);}
/* ---------- ФОТО: ділянки відносно самого PNG, а не розміру вікна ---------- */
function cfZone(z,i,mode,done){
  return `<button type="button" class="cf-zone ${done?"found":""} ${mode}" style="left:${z[0]}%;top:${z[1]}%;width:${z[2]}%;height:${z[3]}%" aria-label="${done?"Знайдено: "+z[4]:"Дослідити ділянку "+(i+1)}" onclick="cfMarkZone(event,${i})" ${done?"disabled":""}>${done?(mode==="privacy"?"Приховано":"✓"):""}</button>`;
}
function cfRenderPrivacy(){
 const s=cyberFinalState,item=BYTE_PHOTOS[s.question];
 return `<div class="cf-workbench">${cfCount(BYTE_PHOTOS.length)}
 <div class="cf-photo-toolbar">${cfImg("Baiti/byte-privacy-brush.png","Чарівний пензлик")}<span>${item.title} • Приховано <b id="cfBrushCount">${s.found.length}</b>/3</span></div>
 <p class="cf-brush-note">Затисни мишку або проведи пальцем по приватних деталях, щоб зафарбувати їх.</p>
 <div class="cf-photo privacy cf-brush-photo" id="cfBrushPhoto">${cfImg("Baiti/byte-privacy-photo-0"+(s.question+1)+".png",item.title)}
 <canvas id="cfBrushCanvas" aria-label="Полотно для приховування деталей"></canvas><img class="cf-brush-cursor" id="cfBrushCursor" src="Baiti/byte-privacy-brush.png" alt="">
 <div class="cf-keyboard-zones">${item.zones.map((z,i)=>`<button class="cf-kbd-zone" onclick="cfBrushKeyboard(${i})">Приховати ділянку ${i+1}</button>`).join("")}</div>
 </div><div class="cf-actions">${cfButton("Очистити пензлик","cfBrushReset()","nereus-secondary")}${cfButton("Перевірити публікацію","cfCheckPhoto()")}</div></div>`;
}
function cfMarkZone(e,i){
 e.stopPropagation();const s=cyberFinalState;
 if(cfCan(4,3)){cfBrushKeyboard(i);return;}
 if(!cfCan(5,2)||i<0||i>2||s.found.includes(i))return;
 s.found.push(i);s.feedback="";playSound("correct");renderCyberFinalGame();
}
function cfPhotoMiss(e){if(e.target?.closest?.(".cf-zone")||!cfCan(5,2))return;cfWrong("Шукай відмінності саме у другій версії. Порівняй деталі з першою.");}
function cfCheckPhoto(){if(!cfCan(4,3))return;if(cyberFinalState.found.length<3){cfWrong("На фото ще є приватна інформація. Знайди всі три деталі.");return;}cfAdvance(BYTE_PHOTOS.length);}
/* ---------- DEEPFAKE: стоп-кадр і симульоване сканування ---------- */
function cfRenderDeepfake(){
  const s=cyberFinalState,item=AIRO_DEEPFAKE[s.question];
  return `<div class="cf-workbench">${cfCount(AIRO_DEEPFAKE.length)}<div class="cf-video-layout"><div class="cf-video ${item.glitch?"glitch":""}">${cfImg("AIRO/airo-deepfake-friend.png","Максим: навчальне відеоповідомлення")}<div class="cf-video-label">Навчальна симуляція відео</div><div class="cf-subtitle">«${item.msg}»</div>${s.checked?'<div class="cf-scanline"></div>':""}</div><div class="cf-panel cf-analysis">${cfImg("AIRO/airo-scanner.png","Сканер","cf-scanner")}<h2>Перевір повідомлення</h2>${cfButton("Сканувати","cfScanVideo()")}${s.checked?`<p>${item.clue}</p>${cfButton("Зв’язатися знайомим каналом","cfVerifyVideo()")}`:""}${s.verified?`<div class="cf-evidence">${item.verify}</div><div class="cf-actions">${cfButton("Продовжити без розголошення даних","cfVideoChoice(true)")}${cfButton("Відхилити й повідомити дорослого","cfVideoChoice(false)")}</div>`:""}</div></div></div>`;
}
function cfScanVideo(){if(!cfCan(5,0))return;cyberFinalState.checked=true;renderCyberFinalGame();}
function cfVerifyVideo(){if(!cfCan(5,0)||!cyberFinalState.checked)return;cyberFinalState.verified=true;renderCyberFinalGame();}
function cfVideoChoice(choice){if(!cfCan(5,0)||!cyberFinalState.verified)return;const item=AIRO_DEEPFAKE[cyberFinalState.question];if(choice===item.safe)cfAdvance(AIRO_DEEPFAKE.length);else cfWrong("Спирайся на незалежну перевірку: "+item.verify);}
/* ---------- ПРОМПТ: вилучення приватних фрагментів ---------- */
function cfRenderPrompt(){
 const s=cyberFinalState,item=AIRO_BUILD_PROMPTS[s.question];
 return `<div class="cf-workbench">${cfCount(AIRO_BUILD_PROMPTS.length)}<div class="cf-panel cf-chat"><h2>Майстерня запитів</h2><p>${item.mission}</p>
 ${!s.promptSent?`<div class="cf-build-prompt">${item.parts.map((p,i)=>`<fieldset><legend>${p.label}</legend><div class="cf-prompt-options">${p.options.map((o,j)=>`<button class="cf-fragment ${s.promptSelections[i]===j?"selected":""}" aria-pressed="${s.promptSelections[i]===j}" onclick="cfSelectPrompt(${i},${j})">${o}</button>`).join("")}</div></fieldset>`).join("")}</div><div class="cf-evidence">Твій запит: ${item.parts.map((p,i)=>p.options[s.promptSelections[i]]||"…").join(" ")}</div>${cfButton("Надіслати навчальний запит","cfSendPrompt()")}`:
 `<div class="cf-ai-reply"><b>Навчальна відповідь ШІ:</b><p>${item.reply}</p></div><div class="cf-evidence"><b>Довідка для перевірки:</b> ${item.evidence}</div><h3>Що потрібно виправити?</h3><div class="cf-prompt-options">${item.check.map((o,i)=>cfButton(o,"cfCheckPrompt("+i+")")).join("")}</div>`}</div></div>`;
}
function cfToggleFragment(i){if(!cfCan(5,1)||!AIRO_PROMPTS[cyberFinalState.question][i])return;const a=cyberFinalState.removed;const pos=a.indexOf(i);if(pos<0)a.push(i);else a.splice(pos,1);renderCyberFinalGame();}
function cfSendPrompt(){
 if(!cfCan(5,1))return;const s=cyberFinalState,item=AIRO_BUILD_PROMPTS[s.question];if(s.promptSent)return;
 if(item.parts.some((p,i)=>s.promptSelections[i]===undefined)){s.feedback="Спочатку обери всі три частини запиту.";renderCyberFinalGame();return;}
 if(item.parts.some((p,i)=>s.promptSelections[i]!==p.correct)){cfWrong("Запит має чітко називати завдання, потрібний контекст і формат результату.");return;}
 playSound("correct");s.promptSent=true;s.feedback="";renderCyberFinalGame();
}
/* ---------- AI-АРТ: візуальне порівняння + джерело ---------- */
function cfRenderArt(){
 const s=cyberFinalState,round=AIRO_ART_ROUNDS[s.question];
 return `<div class="cf-workbench"><div class="nereus-counter">Раунд ${s.question+1}/${AIRO_ART_ROUNDS.length} • ${round.title} • Знайдено: ${s.found.length}/3</div>
 <div class="cf-art-compare"><div><h3>Версія 1</h3><div class="cf-photo art">${cfImg(round.original,"Вихідна ілюстрація")}</div></div><div><h3>Версія 2</h3><div class="cf-photo art" onclick="cfPhotoMiss(event)">${cfImg(round.modified,"Змінена ілюстрація")}${round.zones.map((z,i)=>cfZone(z,i,"art-marker",s.found.includes(i))).join("")}</div></div></div>
 ${s.found.length===3&&!s.verified?cfButton("Перевірити походження","cfCheckArtSource()"):""}
 ${s.verified?`<div class="cf-evidence">Запис створення: обидві ілюстрації згенеровано ШІ; другу навмисно змінено для цього завдання. Відмінності показують редагування, але самі по собі не доводять генерацію.</div><div class="cf-actions">${cfButton("Зіставити з джерелом","cfArtAnswer(true)")}${cfButton("Лише вигляд доводить, що це ШІ","cfArtAnswer(false)")}</div>`:""}</div>`;
}
function cfCheckArtSource(){if(!cfCan(5,2)||cyberFinalState.found.length!==3)return;cyberFinalState.verified=true;renderCyberFinalGame();}
function cfArtAnswer(choice){if(!cfCan(5,2)||!cyberFinalState.verified)return;if(choice)cfAdvance(AIRO_ART_ROUNDS.length);else cfWrong("Навіть реалістична картинка може бути створена ШІ. Перевір джерело й контекст.");}
/* ============================================================
   КІНЕЦЬ БЛОКУ БАЙТІ ТА АЙРО
============================================================ */


/* =====================================================
   ЦИТАДЕЛЬ ХАОСУ
===================================================== */

function citadelLocked(){openModal("Цитадель ще закрита","<p>Заряди п’ять кристалів і повернися до Цитаделі.</p>");}


function showCitadel(){
 leaveMentorContext();
 const ready=LEVELS.every(l=>completedLevels.includes(l.id));
 if(!ready&&!CITADEL_TEST_MODE){citadelLocked();return;}
 if(!citadelState||citadelState.practice===ready||citadelState.stage==="done"){
   citadelState={practice:!ready,stage:"intro",seal:0,step:0,selected:null,placed:[],feedback:"",evidence:[],busy:false};
 }
 renderCitadel();
}


/* =====================================================
   ФІНАЛЬНА БИТВА
===================================================== */

function openFinalBattle(){if(!citadelState||citadelState.stage!=="intro")return;stopGameVoice();citadelState.stage="seals";if(!citadelState.practice)citadelState.feedback=VOICE_LINES.mordor_01_challenge;renderCitadel();if(!citadelState.practice)playVoice("mordor_01_challenge","mentors");}


function finalWrong(hint){if(!citadelState||citadelState.busy)return;playSound("wrong");citadelState.feedback=hint||"Спробуй ще раз. Перевір докази.";renderCitadel();}


/* =====================================================
   ПЕРЕМОГА
===================================================== */

function winGame(){citadelCombine();}


function showVictoryScreen(){
 if(!citadelState||!["rescued","done"].includes(citadelState.stage))return;
 leaveMentorContext();citadelState.stage="done";
 if(!citadelState.practice){citadelCompleted=true;saveCyberProgress();}
 renderCitadelVictory();
}


/* =====================================================
   СЦЕНА ПІСЛЯ ТИТРІВ
===================================================== */

function openAfterCredits(){
 leaveMentorContext();
 app.innerHTML=`<section class="screen citadel-epilogue" ${bg(ASSETS.citadelAftercredits)}><div class="citadel-epilogue-copy"><h2>Далі буде…</h2><p>${VOICE_LINES.mordor_03_after_credits}</p><button class="btn" onclick="showMap()">До карти</button></div></section>`;
 playVoice("mordor_03_after_credits","mentors");
}


/* =====================================================
   ОНОВЛЕННЯ 23.12 — ГОЛОСИ, ЗБЕРЕЖЕННЯ, ПОРАДИ
   Усі нові звукові файли необов'язкові. Текст працює без них.
===================================================== */
const CITADEL_TEST_MODE = true; // Після тестування змінити на false.
let citadelCompleted=false, citadelState=null;
let audioStarted=false, voiceAudio=null, voiceChannel="", mentorContext=null, mentorTimeout=0, mentorIdle=0, mentorHide=0;
const welcomedMentors=new Set(), mentorPrefixes=["","totus","foxita","nereus","baiti","airo"];
const voiceTasks=[[],["safe_builder","weak_hunter","key_manager","sync_key"],["address","emotions","mail","safe_click"],["source","fact","photo","fishing"],["sorter","settings","friends","trace"],["deepfake","prompt","art","balance"]];
const cyberEsc=val=>String(val??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const cyberRead=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
const cyberWrite=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v));}catch{}};
function loadCyberProgress(){
 const data=cyberRead("cyberLegendsProgressV2",null);
 if(!data&&cyberRead("passwordCastleCompleted",false)===true){completedTasks[1]=[0,1,2,3];completedLevels=[1];}if(data){heroName=String(data.heroName||"").slice(0,32);selectedHero=data.selectedHero==="girl"?"girl":"boy";completedTasks={};for(const l of LEVELS)completedTasks[l.id]=[0,1,2,3].filter(i=>Array.isArray(data.completedTasks?.[l.id])&&data.completedTasks[l.id].includes(i));completedLevels=LEVELS.filter(l=>completedTasks[l.id].length===4).map(l=>l.id);citadelCompleted=!!data.citadelCompleted&&completedLevels.length===5;theoryRead=data.theoryRead||{};}
}
function saveCyberProgress(){cyberWrite("cyberLegendsProgressV2",{heroName,selectedHero,completedTasks,theoryRead,citadelCompleted});}
const DEFAULT_AUDIO={music:{on:true,volume:3},effects:{on:true,volume:85},kodus:{on:true,volume:100},mentors:{on:true,volume:100}};
let cyberAudio=cyberRead("cyberLegendsAudioV2",DEFAULT_AUDIO);
for(const k of Object.keys(DEFAULT_AUDIO)){const d=cyberAudio?.[k];if(!d||typeof d.on!=="boolean"||!Number.isFinite(d.volume))cyberAudio={...cyberAudio,[k]:{...DEFAULT_AUDIO[k]}};else d.volume=Math.max(0,Math.min(100,d.volume));}
function audioEnabled(k){return cyberAudio[k]?.on&&cyberAudio[k].volume>0;}
function audioVolume(k){return (cyberAudio[k]?.volume||0)/100;}
function applySoundSettings(){
 SOUNDS.bg.volume=audioVolume("music")*((voiceAudio&&!voiceAudio.paused)?.28:1);
 if(audioStarted&&audioEnabled("music")){SOUNDS.bg.play().catch(()=>{});}else SOUNDS.bg.pause();
 SOUNDS.kodusStart.volume=audioVolume("kodus");if(!audioEnabled("kodus"))SOUNDS.kodusStart.pause();
 if(voiceAudio){voiceAudio.volume=audioVolume(voiceChannel);if(!audioEnabled(voiceChannel))stopGameVoice();}
 if(!audioEnabled("effects"))for(const k of ["click","crystal","correct","wrong","final","storm"])SOUNDS[k].pause();
}
function stopGameVoice(){if(voiceAudio){const a=voiceAudio;voiceAudio=null;a.pause();a.removeAttribute("src");a.load();}voiceChannel="";SOUNDS.bg.volume=audioVolume("music");}
function playVoice(id,channel){stopGameVoice();if(!VOICE_LINES[id]||!audioEnabled(channel))return;
 const a=new Audio("audio_voice/"+id+".mp3");voiceAudio=a;voiceChannel=channel;a.volume=audioVolume(channel);
 const finish=()=>{if(voiceAudio===a){voiceAudio=null;voiceChannel="";SOUNDS.bg.volume=audioVolume("music");}};
 a.addEventListener("ended",finish,{once:true});a.addEventListener("error",finish,{once:true});
 a.play().then(()=>{if(voiceAudio===a)SOUNDS.bg.volume=audioVolume("music")*.28;}).catch(finish);
}
function initCyberSettings(){if(document.getElementById("cyberSoundToggle"))return;document.body.insertAdjacentHTML("beforeend",'<button id="cyberSoundToggle" class="cyber-sound-toggle" aria-label="Налаштування звуку" title="Налаштування звуку" onclick="showSoundSettings()">⚙</button>');}
function showSoundSettings(){
 const old=document.getElementById("cyberSoundPanel");if(old){old.remove();return;}
 const labels={music:"🎵 Фонова музика",effects:"🔔 Звуки гри",kodus:"🎙️ Озвучка Кодуса",mentors:"🎙️ Озвучка наставників і персонажів"};
 document.body.insertAdjacentHTML("beforeend",'<section id="cyberSoundPanel" class="cyber-sound-panel" role="dialog" aria-label="Налаштування звуку"><div class="cyber-sound-head"><h3>Налаштування звуку</h3><button onclick="document.getElementById(\'cyberSoundPanel\').remove()" aria-label="Закрити">✕</button></div>'+Object.keys(labels).map(k=>'<div class="cyber-sound-row"><label>'+labels[k]+'<input type="checkbox" '+(cyberAudio[k].on?'checked':'')+' onchange="cyberSetAudio(\''+k+'\',\'on\',this.checked)"></label><div><input type="range" min="0" max="100" value="'+cyberAudio[k].volume+'" aria-label="'+labels[k]+'" oninput="cyberSetAudio(\''+k+'\',\'volume\',Number(this.value));this.nextElementSibling.textContent=this.value+\'%\'"><output>'+cyberAudio[k].volume+'%</output></div></div>').join("")+'</section>');
}
function cyberSetAudio(k,p,v){if(cyberAudio[k]){cyberAudio[k][p]=v;cyberWrite("cyberLegendsAudioV2",cyberAudio);applySoundSettings();}}
function guideMarkup(img,name,message,close,cls=""){
 return '<aside class="cyber-guide-overlay '+cls+'" role="dialog" aria-modal="true" aria-label="'+cyberEsc(name)+'"><div class="cyber-guide-content"><img class="cyber-guide-character" src="'+img+'" alt="'+cyberEsc(name)+'"><div class="cyber-guide-dialog"><strong>'+cyberEsc(name)+'</strong><p>'+cyberEsc(message)+'</p><button class="btn" onclick="'+close+'">Зрозуміло</button></div></div></aside>';
}
function showMentorWelcome(id){if(welcomedMentors.has(id))return;const m=MENTORS.find(x=>x.id===id),screen=document.querySelector(".level-screen");if(!m||!screen)return;welcomedMentors.add(id);const key=mentorPrefixes[id]+"_00_welcome";screen.insertAdjacentHTML("beforeend",guideMarkup(m.img,m.name,VOICE_LINES[key],"closeMentorWelcome()","mentor-welcome"));playVoice(key,"mentors");}
function closeMentorWelcome(){document.querySelector(".mentor-welcome")?.remove();stopGameVoice();}
function leaveMentorContext(){clearTimeout(mentorTimeout);clearTimeout(mentorHide);clearInterval(mentorIdle);mentorContext=null;document.querySelector(".cyber-mentor-toast")?.remove();stopGameVoice();}
function beginMentorTask(id,task){leaveMentorContext();closeMentorWelcome();mentorContext={id,task,last:0,lastAction:Date.now(),idleShown:false,serial:0};const ctx=mentorContext;mentorIdle=setInterval(()=>{if(mentorContext!==ctx||ctx.idleShown||Date.now()-ctx.lastAction<24000||!mentorIsPlaying())return;ctx.idleShown=true;showMentorToast(mentorPrefixes[id]+"_hint");},5000);}
function mentorIsPlaying(){return !!document.querySelector(".nereus-playing,.nereus-play-area,.nereus-play,.cf-play,.weak-hunter-arena,.weak-hunter-field,#keyManagerGameArea:not(:empty),#syncKeyGameArea:not(:empty),#safeBuilderGameArea:not(:empty),.foxita-unified-hud")&&!document.querySelector(".nereus-result-wrap,.safe-builder-end-overlay,.foxita-end-overlay");}
function speakTaskRules(){if(!mentorContext)return;const {id,task}=mentorContext;const suffix=voiceTasks[id]?.[task];if(suffix)playVoice(mentorPrefixes[id]+"_0"+(task+1)+"_"+suffix,"mentors");}
function scheduleMentorReaction(kind){
 const ctx=mentorContext;if(!ctx)return;ctx.lastAction=Date.now();if(kind==="correct"&&Date.now()-ctx.last<2600)return;ctx.last=Date.now();clearTimeout(mentorTimeout);
 const prefix=mentorPrefixes[ctx.id],n=1+Math.floor(Math.random()*3),key=prefix+"_"+(kind==="correct"?"good":"retry")+"_"+n;
 mentorTimeout=setTimeout(()=>{if(mentorContext===ctx)showMentorToast(key);},80);
}
function showMentorToast(key){
 if(!mentorContext||!VOICE_LINES[key])return;const mentor=MENTORS.find(m=>m.id===mentorContext.id);if(!mentor)return;
 document.querySelector(".cyber-mentor-toast")?.remove();const el=document.querySelector("#app .screen")||app;
 el.insertAdjacentHTML("beforeend",'<aside class="cyber-mentor-toast" role="status"><img src="'+mentor.img+'" alt=""><div><b>'+cyberEsc(mentor.name)+'</b><p>'+cyberEsc(VOICE_LINES[key])+'</p></div></aside>');playVoice(key,"mentors");clearTimeout(mentorHide);mentorHide=setTimeout(()=>document.querySelector(".cyber-mentor-toast")?.remove(),3600);
}
function speakLevelComplete(id){leaveMentorContext();playVoice(mentorPrefixes[id]+"_05_complete","mentors");}
/* =====================================================
   ТОТУС — БЕЗПЕЧНА ВІДМОВА ВІД СПІЛЬНОГО ПАРОЛЯ
===================================================== */
function keyManagerRefuseShared(){if(keyManagerState.stage!==1)return;startKeyManagerStageTwo();}
/* =====================================================
   НЕРЕУС — УНІКАЛЬНІ ПІДКАЗКИ І ВИЛОВ ІЗ ВОЛОСІННЮ
===================================================== */
const NEREUS_UNIQUE_CLUES=[
 {address:"Ігровий блог не є офіційним сайтом розробника.",author:"Анонім не називає джерело чутки.",date:"Без дати неможливо визначити, наскільки актуальна чутка.",title:"«ШОК!» навмисно викликає страх за улюблену гру.",source:"Немає заяви розробника про закриття."},
 {address:"Це розважальний сайт, а не сторінка школи.",author:"Редакція не залишила контактів.",date:"Без дати неясно, коли нібито почнуть діяти зміни.",title:"Слово «усіх» — надто широке твердження.",source:"Немає рішення школи чи органу освіти."},
 {address:"Адреса веде на невідомий навчальний сайт акції.",author:"Організатор не вказує, хто відповідає за призи.",date:"«Тільки сьогодні» змушує поспішати.",title:"Дорогий приз за один клік — причина перевірити умови.",source:"Правил акції немає, сайт просить пароль."},
 {address:"Це переказ новини, а не архів NASA.",author:"Редакція могла перепублікувати фото.",date:"Дата допису може не збігатися з датою зйомки.",title:"Назва NASA не замінює посилання на оригінал.",source:"Знайди це фото в офіційному архіві NASA."},
 {address:"Невідомий сайт пропонує завантажити файл.",author:"Нікнейм CraftMaster999 не є підтвердженням розробника.",date:"Немає номера версії чи дати оновлення.",title:"Обіцянка секретного режиму підштовхує до кліку.",source:"Офіційних нотаток оновлення немає."},
 {address:"Перевір контакти притулку незалежно від публікації.",author:"Місцеве видання назване, але хто надав інформацію?",date:"Дата новини допоможе знайти повідомлення про відкриття.",title:"Заголовок конкретний, та це ще не доказ справжності.",source:"Зістав із повідомленням міської ради чи притулку."},
 {address:"Вигадана адреса бонусної акції не є сайтом видавця.",author:"Невідомо, хто відповідає за бонуси.",date:"Штучний поспіх заважає перевірці.",title:"Ексклюзивний бонус може бути приманкою.",source:"Немає офіційних правил видавця."}
];
function animateFishLift(fish,index){
 const screen=document.getElementById("nereusScreen");if(!screen||!fish)return;
 const r=screen.getBoundingClientRect(),b=fish.getBoundingClientRect(),x=b.left-r.left+b.width/2,y=b.top-r.top+b.height/2;
 const lift=document.createElement("div");lift.className="nereus-lift";lift.style.cssText="left:"+x+"px;top:"+y+"px;--lift-distance:"+Math.max(y+80,120)+"px;--fish-width:"+Math.min(b.width,140)+"px";
 lift.innerHTML='<div class="nereus-lift-line"></div><img class="nereus-lift-hook" src="'+NEREUS_MEDIA.hook+'" alt=""><img class="nereus-lift-fish" src="'+NEREUS_MEDIA.fish[nereusState.fishSkins[index]]+'" alt="Спіймана рибка">';
 screen.appendChild(lift);fish.style.visibility="hidden";
 const splash=document.createElement("img");splash.className="nereus-lift-splash";splash.src=NEREUS_MEDIA.splash;splash.style.cssText="left:"+x+"px;top:"+y+"px";screen.appendChild(splash);
}
/* =====================================================
   БАЙТІ — РЕАЛЬНЕ МАЛЮВАННЯ ПО ФОТО (КООРДИНАТИ 0–1)
===================================================== */
function cfBrushDraw(){
 const canvas=document.getElementById("cfBrushCanvas"),s=cyberFinalState;if(!canvas||!s)return;
 const ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);ctx.fillStyle="#65329b";ctx.strokeStyle="#65329b";ctx.lineWidth=w*.075;ctx.lineCap="round";ctx.lineJoin="round";
 for(const stroke of s.paint){if(!stroke.length)continue;ctx.beginPath();ctx.moveTo(stroke[0].x*w,stroke[0].y*h);for(const p of stroke)ctx.lineTo(p.x*w,p.y*h);ctx.stroke();ctx.beginPath();ctx.arc(stroke[0].x*w,stroke[0].y*h,w*.0375,0,Math.PI*2);ctx.fill();}
 for(const i of s.found){const z=BYTE_PHOTOS[s.question].zones[i];ctx.fillRect(z[0]*w/100,z[1]*h/100,z[2]*w/100,z[3]*h/100);}
 const count=document.getElementById("cfBrushCount");if(count)count.textContent=s.found.length;
}
function cfBrushRecount(){
 const s=cyberFinalState,canvas=document.getElementById("cfBrushCanvas");if(!s||!canvas)return;
 const w=canvas.width,h=canvas.height,ratio=h/w,r=.0375,points=s.paint.flat();
 BYTE_PHOTOS[s.question].zones.forEach((z,i)=>{if(s.found.includes(i))return;let covered=0,total=0;for(let a=0;a<10;a++)for(let b=0;b<10;b++){const x=(z[0]+(a+.5)*z[2]/10)/100,y=(z[1]+(b+.5)*z[3]/10)/100;total++;if(points.some(p=>Math.hypot(p.x-x,(p.y-y)*ratio)<=r))covered++;}
 if(covered/total>=.88){s.found.push(i);playSound("correct");}});
}
function cfBindBrush(){
 const canvas=document.getElementById("cfBrushCanvas"),cursor=document.getElementById("cfBrushCursor"),s=cyberFinalState;if(!canvas||!s)return;canvas.width=1000;canvas.height=667;let active=null;
 const pos=e=>{const b=canvas.getBoundingClientRect();return{x:Math.max(0,Math.min(1,(e.clientX-b.left)/b.width)),y:Math.max(0,Math.min(1,(e.clientY-b.top)/b.height))};};
 const move=e=>{const p=pos(e);cursor.style.left=p.x*100+"%";cursor.style.top=p.y*100+"%";cursor.classList.toggle("visible",e.pointerType!=="touch");if(!active)return;const last=active[active.length-1],n=Math.max(1,Math.ceil(Math.hypot(last.x-p.x,last.y-p.y)/.014));for(let i=1;i<=n;i++)active.push({x:last.x+(p.x-last.x)*i/n,y:last.y+(p.y-last.y)*i/n});cfBrushRecount();cfBrushDraw();};
 canvas.addEventListener("pointerdown",e=>{e.preventDefault();canvas.setPointerCapture(e.pointerId);active=[pos(e)];s.paint.push(active);move(e);});
 canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerup",e=>{move(e);active=null;});canvas.addEventListener("pointercancel",()=>{active=null;});canvas.addEventListener("pointerleave",()=>cursor.classList.remove("visible"));cfBrushDraw();
}
function cfBrushKeyboard(i){if(!cfCan(4,3)||!BYTE_PHOTOS[cyberFinalState.question].zones[i]||cyberFinalState.found.includes(i))return;cyberFinalState.found.push(i);playSound("correct");cfBrushDraw();}
function cfBrushReset(){if(!cfCan(4,3))return;cyberFinalState.paint=[];cyberFinalState.found=[];cfBrushDraw();}
/* =====================================================
   АЙРО — ПОБУДОВА ПРОМПТУ І ПЕРЕВІРКА ФАКТІВ, 4 ПАРИ АРТУ
===================================================== */
const AIRO_BUILD_PROMPTS=[
 {mission:"Підготуй матеріал про Сонячну систему для молодших школярів.",parts:[{label:"Що зробити?",options:["Поясни планети Сонячної системи.","Зроби щось цікаве.","Напиши все про космос."],correct:0},{label:"Для кого?",options:["Для науковців.","Для учнів початкової школи.","Без пояснень."],correct:1},{label:"У якому форматі?",options:["Один дуже довгий абзац.","Без формату.","Список із короткими поясненнями."],correct:2}],reply:"У Сонячній системі 9 планет.",evidence:"За сучасною класифікацією — 8 планет. Плутон є карликовою планетою.",check:["Залишити 9, бо ШІ знає все.","Замінити 9 на 8 та пояснити статус Плутона.","Видалити всі назви планет."],correct:1},
 {mission:"Створи просту пам’ятку про розвиток метелика.",parts:[{label:"Що зробити?",options:["Намалюй випадкову комаху.","Поясни етапи розвитку метелика.","Напиши про всіх тварин."],correct:1},{label:"Контекст",options:["Для короткого уроку природознавства.","Для фахівців з хімії.","Неважливо."],correct:0},{label:"Формат",options:["Довга вигадана історія.","Чотири підписані етапи.","Лише емодзі."],correct:1}],reply:"Яйце → метелик → гусінь → лялечка.",evidence:"Метаморфоз: яйце → гусінь → лялечка → дорослий метелик.",check:["Змінити порядок етапів згідно з довідкою.","Залишити як є.","Вилучити лялечку."],correct:0},
 {mission:"Підготуй три корисні поради зі сортування паперу.",parts:[{label:"Завдання",options:["Придумай будь-які факти.","Поясни всі види відходів.","Поясни, як сортувати папір."],correct:2},{label:"Контекст",options:["Для домашнього сортування, простими словами.","Для заводської інструкції.","Не вказувати."],correct:0},{label:"Формат",options:["Без прикладів.","Три короткі поради з прикладами.","Роман на 100 сторінок."],correct:1}],reply:"Викидай сухий і мокрий папір разом у контейнер для макулатури.",evidence:"Папір для переробки зазвичай має бути чистим і сухим; правила варто уточнити у місцевого оператора.",check:["Не перевіряти.","Додати будь-які пляшки.","Виправити пораду і перевірити місцеві правила."],correct:2}
];
function cfSelectPrompt(i,j){if(!cfCan(5,1)||cyberFinalState.promptSent)return;const item=AIRO_BUILD_PROMPTS[cyberFinalState.question];if(item.parts[i]?.options[j]===undefined)return;cyberFinalState.promptSelections[i]=j;renderCyberFinalGame();}
function cfCheckPrompt(i){if(!cfCan(5,1)||!cyberFinalState.promptSent)return;const item=AIRO_BUILD_PROMPTS[cyberFinalState.question];if(i===item.correct)cfAdvance(AIRO_BUILD_PROMPTS.length);else cfWrong("Зістав навчальну відповідь із довідкою. ШІ може помилитися.");}
const AIRO_ART_ROUNDS=[
 {title:"Дракон",original:"AIRO/airo-art-dragon-01.png",modified:"AIRO/airo-art-dragon-02.png",zones:AIRO_ART_ZONES},
 {title:"Замок",original:"AIRO/airo-art-castle-01.png",modified:"AIRO/airo-art-castle-02.png",zones:[[48,0,16,13,"Прапор"],[13,25,13,35,"Ліхтар"],[67,40,15,22,"Щит"]]},
 {title:"Робот",original:"AIRO/airo-art-robot-01.png",modified:"AIRO/airo-art-robot-02.png",zones:[[26,32,14,20,"Панель робота"],[74,16,13,19,"Екран"],[69,50,18,18,"Інструмент"]]},
 {title:"Галявина",original:"AIRO/airo-art-forest-01.png",modified:"AIRO/airo-art-forest-02.png",zones:[[10,38,14,18,"Гриб"],[66,10,22,25,"Птах"],[78,56,14,18,"Компас"]]}
];

const VOICE_LINES={
  "kodus_01_hero": "Перш ніж вирушати в подорож, обери свого героя. Натисни на вибір героя та придумай йому ім’я. Саме з ним ти відновлюватимеш силу наших кристалів!",
  "kodus_02_totus": "Чудово! Твоя подорож починається із Замку Паролів. Там на тебе чекає мудрий Тотус. Пройди його чотири випробування та поверни сяйво жовтому кристалу.",
  "kodus_03_foxita": "Жовтий кристал знову сяє! Тепер вирушай до Лісу Приманок. Фоксіта допоможе тобі розпізнати хитрі пастки Мордора. Пам’ятай: не кожній гарній обіцянці варто вірити.",
  "kodus_04_nereus": "Зелений кристал відновлено! Наступна зупинка — Озеро Фейків. Нереус навчить тебе відрізняти правду від вигадок. Поглянь, що приховують його чарівні води.",
  "kodus_05_baiti": "Синій кристал наповнився силою! Вирушай до Печери Даних. Її охоронниця Байті покаже тобі, які цифрові скарби слід оберігати.",
  "kodus_06_airo": "Рожевий кристал повернув своє сяйво! Попереду Башта алгоритмів. Айро відкриє тобі таємниці штучного інтелекту й навчить використовувати його з розумом.",
  "kodus_07_citadel": "Тобі вдалося повернути силу всіх п’яти кристалів! Ворота Цитаделі Хаосу відкрито. Але Мордор іще тримає Райфика в полоні. Наставники передали тобі свої артефакти. Тепер час застосувати всі знання разом.",
  "kodus_08_final_start": "Поглянь! Райфик за магічним бар’єром. Мордор захистив його п’ятьма печатками обману. Використовуй артефакти наставників, щоб розкрити кожну хитрість. Не поспішай — твоя уважність сильніша за його магію.",
  "kodus_09_final_crystals": "Усі пастки знешкоджено! Залишився останній крок. Розмісти п’ять кристалів у відповідних гніздах навколо бар’єра. Об’єднай їхню силу, щоб визволити Райфика.",
  "kodus_10_victory": "Ти зробив це! Райфик на волі, а Королівство КіберЛегенд знову під захистом. Твоя справжня магія — це знання, уважність і вміння приймати безпечні рішення. Носи звання КіберЛегенди з гордістю!",
  "kodus_11_resume": "Подорож триває! Повернися до випробувань, які ще не завершено, і допоможи кристалу засяяти на повну.",
  "totus_00_welcome": "Вітаю у Замку Паролів! Я Тотус, хранитель Книги знань. Мордор намагається відкрити наші захисні брами. Навчу тебе створювати надійні ключі та берегти їх. Готові до чотирьох випробувань?",
  "totus_01_safe_builder": "Побудуй захист для сейфа. Придумай довгу вигадану фразу та виконай завдання на екрані. Стеж за індикатором міцності. Твій справжній пароль залишай у секреті!",
  "totus_02_weak_hunter": "Слабкі паролі розсипалися по замку! У тебе тридцять секунд, щоб знайти п’ятнадцять небезпечних ключів. Натискай на слабкі паролі, а довгі, надійні навчальні приклади залишай у спокої.",
  "totus_03_key_manager": "Один пароль для всіх дверей — небезпечна ідея. Досліди, що трапиться, якщо Мордор отримає спільний ключ. Потім розподіли різні паролі між акаунтами та обери безпечне місце для їх збереження.",
  "totus_04_sync_key": "Мордор намагається увійти до системи. На смартфоні героя перевір, хто здійснює вхід. Заблокуй чужу спробу, а для власного навчального входу використай код підтвердження. Нікому не повідомляй справжні одноразові коди!",
  "totus_05_complete": "Молодець! Тепер ти знаєш, як захищати акаунти: довгі різні паролі, безпечне збереження й додатковий захист входу. Жовтий кристал заряджено. Прийми Книгу знань — вона знадобиться в Цитаделі.",
  "foxita_00_welcome": "Привіт! Я Фоксіта. Вітаю в Лісі Приманок! Мордор розкидав тут фальшиві подарунки, хитрі посилання та підозрілі листи. Ходи зі мною — розкриємо його пастки!",
  "foxita_01_address": "Придивися до адрес сайтів. Мордор може замінити лише одну літеру або цифру, щоб тебе обманути. Порівняй адресу з відомою справжньою та вияви підробку.",
  "foxita_02_emotions": "Обережно! Мордор хоче, щоб ти діяв поспіхом. Він може лякати, обіцяти призи або тиснути на цікавість. Прочитай повідомлення та визнач, де є ознаки пастки.",
  "foxita_03_mail": "До пошти надійшли нові листи. Перевір відправника, посилання та прохання надати дані. Безпечні листи залиш у скриньці, а підозрілі відправ у смітник.",
  "foxita_04_safe_click": "На телефон прийшло повідомлення про приз. Не переходь за підозрілим посиланням. Знайди безпечний спосіб поскаржитися на повідомлення, видали його та звернися до дорослого, якщо сумніваєшся.",
  "foxita_05_complete": "Оце так кмітливість! Пастки Мордора більше не приховані від тебе. Зелений кристал знову сяє. Забирай Лупу істини — вона допоможе розпізнати обман у фіналі.",
  "nereus_00_welcome": "Вітаю біля Озера Фейків. Я Нереус, хранитель Дзеркала правди. Мордор змішав у моїх водах справжні новини та вигадки. Допоможи очистити озеро, перевіряючи інформацію.",
  "nereus_01_source": "У кожній бульбашці схована новина. Відкрий її й досліди щонайменше дві підказки. Зверни увагу на адресу, автора, дату та джерело. Визнач, де найкраще перевірити цю інформацію.",
  "nereus_02_fact": "На тебе чекають десять тверджень. Переміщуй їх до відповідного порталу: фейк або факт. Пам’ятай: факт потребує доказів, а гучний заголовок сам нічого не доводить.",
  "nereus_03_photo": "Чи справді фотографія показує саме ту подію, про яку розповідає підпис? Використай лупу, відкрий архівний доказ, порівняй зображення, дати й місця. Розкрий три фотозагадки.",
  "nereus_04_fishing": "У водоймі шістнадцять рибок. Вилови десять клікбейтів і відпусти шість звичайних новин. Прочитай заголовок кожної рибки, перш ніж вирішувати.",
  "nereus_05_complete": "Озеро знову чисте! Тепер ти знаєш: перш ніж повірити новині чи поширити її, потрібно перевірити докази. Синій кристал заряджено. Прийми моє Дзеркало правди.",
  "baiti_00_welcome": "Привіт, юний друже! Я Байті, охоронниця цифрових скарбів. У моїй печері є інформація, яку не можна показувати всім. Допоможи захистити її від Мордора!",
  "baiti_01_sorter": "На кожному кристалі написана інформація. Перетягни кристал до сейфа, якщо вона приватна, або до відкритого архіву, якщо не містить особистих даних. Можеш також обрати сховище натисканням.",
  "baiti_02_settings": "Налаштуй навчальний профіль так, щоб незнайомці не бачили твоїх даних і не могли легко знайти тебе. Збережи зміни. Якщо щось залишиться відкритим, я покажу, де потрібно виправити налаштування.",
  "baiti_03_friends": "До тебе стукають нові друзі. Але за милим аватаром може ховатися незнайомець. Переглянь профіль, повідомлення та докази перевірки. Приймай лише тих знайомих, чию особу підтверджено.",
  "baiti_04_trace": "Пензликом зафарбуй усі приватні деталі на трьох фотографіях. Проведи по кожній деталі, доки вона не зникне. Перевір публікацію.",
  "baiti_05_complete": "Усі цифрові скарби надійно захищені! Тепер ти вмієш берегти особисту інформацію й уважно ставитися до того, що публікуєш. Рожевий кристал сяє, а Сфера даних — твоя!",
  "airo_00_welcome": "Привіт! Я Айро, хранитель Кіберкомпаса. Штучний інтелект може допомагати створювати дивовижні речі, але іноді його використовують для обману. Разом навчимося перевіряти інформацію та користуватися ним відповідально.",
  "airo_01_deepfake": "Подивись на навчальне повідомлення. Використай сканер, щоб дослідити підозрілі ознаки. Але навіть знайоме обличчя й голос не гарантують, що це справді твій друг. Перевір повідомлення через інший, відомий тобі канал.",
  "airo_02_prompt": "Склади чіткий запит до навчального чат-бота: обери завдання, контекст і формат. Потім перевір відповідь за довідкою. Штучний інтелект може помилятися!",
  "airo_03_art": "Порівняй чотири пари ілюстрацій. У кожній другій версії знайди три зміни. Перевір джерело. Незвична деталь сама по собі не доводить, що зображення створив ШІ.",
  "airo_04_balance": "Поглянь на чарівні терези! Розподіли приклади використання штучного інтелекту між відповідальними та небезпечними діями. Обирай чесність, перевірку інформації та повагу до інших.",
  "airo_05_complete": "Фантастично! Ти вмієш використовувати штучний інтелект з розумом і перевіряти його результати. Червоний кристал заряджено. Прийми Кіберкомпас. Тепер у тебе є всі п’ять артефактів!",
  "totus_hint": "Зупинись і подумай, чи справді цей ключ надійний.",
  "foxita_hint": "Не поспішай! Ще раз перевір, хто це надіслав.",
  "nereus_hint": "Поглянь уважніше. Де можна знайти доказ?",
  "baiti_hint": "Подумай, чи варто відкривати цю інформацію іншим.",
  "airo_hint": "Гарний вигляд — ще не гарантія правди. Перевірмо!",
  "mordor_01_challenge": "Отже, ти повернув силу кристалів? Ха! Подивимось, чи зможеш ти розгадати мої останні хитрощі!",
  "mordor_02_defeat": "Ні! Твої знання зруйнували мої печатки! Маска Обману втрачає силу!",
  "raifik_01_rescue": "Ти мене знайшов! Дякую, що не здався. Разом ми повернули світло Королівству!",
  "mordor_03_after_credits": "Ти переміг мене сьогодні... Але кіберзагрози не зникають назавжди. Ми ще зустрінемося, КіберЛегендо...",
  "totus_good_1": "Чудово! Ти зміцнюєш захист!",
  "totus_good_2": "Відмінно, справжній майстер ключів!",
  "totus_good_3": "Так тримати, твій кристал набирає сили!",
  "totus_retry_1": "Нічого страшного. Перевір ключ ще раз.",
  "totus_retry_2": "Не поспішай, спробуй інший варіант.",
  "totus_retry_3": "Помилки допомагають навчатися.",
  "foxita_good_1": "Вау! Ти розкрив пастку!",
  "foxita_good_2": "Оце так уважність!",
  "foxita_good_3": "Чудово! Не дав себе обманути.",
  "foxita_retry_1": "Не біда! Зазирни у підказку.",
  "foxita_retry_2": "Зупинися, перевір деталі й спробуй ще.",
  "foxita_retry_3": "Хитра приманка! Наступного разу вийде.",
  "nereus_good_1": "Чудово! Ти знайшов правильний шлях.",
  "nereus_good_2": "Так тримати, детективе!",
  "nereus_good_3": "Відмінно! Ти перевірив інформацію.",
  "nereus_retry_1": "Не засмучуйся. Пошукай докази.",
  "nereus_retry_2": "Зробімо ще одну спробу.",
  "nereus_retry_3": "Поглянь уважніше на заголовок чи джерело.",
  "baiti_good_1": "Вау! Ти бережеш цифрові скарби!",
  "baiti_good_2": "Точно! Так дані залишаються в безпеці.",
  "baiti_good_3": "Молодець, продовжуй!",
  "baiti_retry_1": "Спробуй ще. Перевір, які дані потрібно берегти.",
  "baiti_retry_2": "Нічого страшного, ми вчимося.",
  "baiti_retry_3": "Поглянь на підказку і виправ рішення.",
  "airo_good_1": "Чудово! Твоя уважність вражає.",
  "airo_good_2": "Так тримати! Ти мислиш критично.",
  "airo_good_3": "Вау! Ти використав технології з розумом.",
  "airo_retry_1": "Помилки — частина навчання. Перевірмо ще раз.",
  "airo_retry_2": "Не поспішай. Порівняй із доказами.",
  "airo_retry_3": "Спробуй інший варіант, у тебе вийде!",
  "citadel_seal_01": "Книга знань допоможе захистити вхід. Відхили невідому спробу й підтвердь власний навчальний вхід.",
  "citadel_seal_02": "Лупою істини досліди відправника та адресу. Потім обери безпечну дію.",
  "citadel_seal_03": "Дзеркало правди покаже докази. Перевір джерело, перш ніж повірити повідомленню.",
  "citadel_seal_04": "Сфера даних збереже приватні відомості. Помісти туди все чутливе.",
  "citadel_seal_05": "Кіберкомпас допоможе перевірити повідомлення, навіть якщо воно схоже на Райфика.",
  "kodus_test_final": "Це тренувальний режим Цитаделі. Спробуй усі печатки, навіть якщо твої кристали ще не відновлено.",
  "kodus_test_victory": "Тренування завершено! Повернися до випробувань, щоб відновити всі кристали й здобути справжнє звання КіберЛегенди."
};
/* =====================================================
   ЦИТАДЕЛЬ ХАОСУ — П'ЯТЬ ПЕЧАТОК І ФІНАЛЬНЕ ВИЗВОЛЕННЯ
   Тестовий режим не змінює результати жодного рівня.
===================================================== */
const CITADEL_SEALS=[
 {title:"Печатка доступу",artifact:0,steps:[{question:"Смартфон: невідомий пристрій просить дозволити вхід.",choices:["Дозволити","Заблокувати чужий вхід"],correct:1,hint:"Не підтверджуй вхід, якого не починав."},{question:"Тепер ти сам почав вхід. Навчальний код: 482916. Обери його на комп'ютері.",choices:["249186","482916","Надіслати код у сторонній чат"],correct:1,hint:"Код використовуємо лише у власному вході."}]},
 {title:"Печатка приманки",artifact:1,steps:[{question:"Лист: «Вітаємо! Тобі подарунок». Досліди дві ознаки.",evidence:[["Відправник","Невідомий акаунт, не підтверджений підтримкою."],["Адреса","bonus-gift.example — вигадана навчальна адреса, не офіційний сайт."]],choices:["Відкрити приз","Поскаржитися та видалити"],correct:1,hint:"Перевір обидві ознаки, а потім відхили приманку."}]},
 {title:"Печатка фейку",artifact:2,steps:[{question:"Допис: «Райфика вже визволили!» Перевір докази.",evidence:[["Дата фото","Архівне зображення з попередньої пригоди."],["Джерело","Кодус повідомляє: Райфик досі за бар’єром."]],choices:["Поширити допис","Не поширювати: докази не підтверджують новину"],correct:1,hint:"Зістав дату та справжнє джерело."}]},
 {title:"Печатка даних",artifact:3,steps:[{question:"Перенеси приватні відомості до Сфери. Назву улюбленого кольору залиш.",private:["Домашня адреса","Пароль входу","Точна геолокація","Улюблений колір"],hint:"Пароль, адреса та геолокація мають лишитися приватними."}]},
 {title:"Печатка ілюзій",artifact:4,steps:[{question:"Відео, схоже на Райфика, просить твій код. Перевір незалежно.",evidence:[["Перевірити через Кодуса","Кодус підтвердив: Райфик не надсилав цього відео."]],choices:["Передати код","Відхилити прохання, повідомити Кодуса"],correct:1,hint:"Навіть знайоме обличчя не підтверджує особу. Не передавай код."}]}
];
const CITADEL_ARTIFACT_NAMES=["Книга знань","Лупа істини","Дзеркало правди","Сфера даних","Кіберкомпас"];
const CITADEL_COLORS=["Жовтий","Зелений","Синій","Рожевий","Червоний"];
function citadelSpeakOnce(key,channel="kodus"){if(citadelState.lastVoice===key)return;citadelState.lastVoice=key;playVoice(key,channel);}
function renderCitadel(){
 const s=citadelState;if(!s)return;
 const sealed=s.stage==="seals",placement=s.stage==="crystals",rescued=s.stage==="rescued",combining=s.stage==="combining",seal=CITADEL_SEALS[s.seal];
 let panel="",tray="";
 const sealLights=sealed?LEVELS.map((l,i)=>'<div class="citadel-seal-light '+(i<s.seal?"broken":i===s.seal?"active":"")+'" style="--seal-color:'+l.color+';left:'+[24,35,50,65,76][i]+'%;top:'+[43,29,25,29,43][i]+'%">'+cfImg(l.artifact)+'<span>'+(i<s.seal?"✓":String(i+1))+'</span></div>').join(""):"";
 if(s.stage==="intro"){panel='<h2>Цитадель Хаосу</h2><p>'+VOICE_LINES[s.practice?"kodus_test_final":"kodus_08_final_start"]+'</p>'+cfButton("Розпочати фінальне випробування","openFinalBattle()");}
 else if(sealed){
 const step=seal.steps[s.step];panel='<h2>'+seal.title+'</h2><p>Печатка '+(s.seal+1)+' / 5</p>';
 if(s.selected!==seal.artifact){panel+='<p>Обери артефакт, який допоможе подолати цю пастку.</p>';}
 else{panel+='<p>'+step.question+'</p>';
 if(step.evidence)panel+='<div class="citadel-evidence">'+step.evidence.map((e,i)=>cfButton((s.evidence.includes(i)?"✓ ":"")+e[0],"citadelEvidence("+i+")")+(s.evidence.includes(i)?'<p>'+e[1]+'</p>':"")).join("")+'</div>';
 if(step.private)panel+='<div class="citadel-private">'+step.private.map((v,i)=>'<button class="btn '+(s.evidence.includes(i)?"selected":"")+'" onclick="citadelPrivate('+i+')">'+(s.evidence.includes(i)?"🔒 ":"")+v+'</button>').join("")+'</div>'+cfButton("Перевірити сферу","citadelAction(-1)");
 else panel+='<div class="citadel-answers">'+step.choices.map((v,i)=>'<button class="btn" '+((step.evidence&&s.evidence.length<step.evidence.length)?"disabled":"")+' onclick="citadelAction('+i+')">'+v+'</button>').join("")+'</div>';
 }
 tray='<div class="citadel-artifact-tray">'+LEVELS.map((l,i)=>'<button class="citadel-item '+(s.selected===i?"selected":"")+'" onclick="citadelChooseArtifact('+i+')" aria-label="'+CITADEL_ARTIFACT_NAMES[i]+'">'+cfImg(l.artifact)+'<span>'+CITADEL_ARTIFACT_NAMES[i]+'</span>'+(i<s.seal?'<b>✓</b>':'')+'</button>').join("")+'</div>';
 }else if(placement||combining){panel='<h2>Сила п’яти кристалів</h2><p>Обери кристал і натисни відповідне гніздо. Можна перетягнути.</p><p>Розміщено: '+s.placed.length+' / 5</p>'+ (s.placed.length===5&&!combining?cfButton("✨ Об’єднати силу","citadelCombine()"):combining?'<p>'+VOICE_LINES.mordor_02_defeat+'</p>':"");
 if(placement)tray='<div class="citadel-artifact-tray citadel-crystal-tray">'+LEVELS.map((l,i)=>'<button class="citadel-item '+(s.selected===i?"selected":"")+'" '+(s.placed.includes(i)?"disabled":"")+' draggable="true" ondragstart="citadelDrag(event,'+i+')" onclick="citadelSelectCrystal('+i+')" aria-label="'+CITADEL_COLORS[i]+' кристал">'+cfImg(l.crystalOn)+'<span>'+CITADEL_COLORS[i]+'</span></button>').join("")+'</div>';
 }else if(rescued){panel='<h2>Райфик вільний!</h2><p>'+VOICE_LINES.raifik_01_rescue+'</p>'+cfButton("До перемоги","showVictoryScreen()");}
 const sockets=(placement||combining||rescued)?[15.2,32.6,50.2,67.8,85].map((x,i)=>'<button class="citadel-socket '+(s.placed.includes(i)?"filled":"")+'" style="left:'+x+'%;top:81%;--socket-color:'+LEVELS[i].color+'" onclick="citadelPlace('+i+')" ondragover="event.preventDefault()" ondrop="citadelDrop(event,'+i+')" aria-label="Гніздо: '+CITADEL_COLORS[i]+'">'+(s.placed.includes(i)?cfImg(LEVELS[i].crystalOn):'<span>'+CITADEL_COLORS[i]+'</span>')+'</button>').join(""):"";
 app.innerHTML='<section class="screen citadel-screen" '+bg(ASSETS.citadelFinal)+'><header class="citadel-hud">'+cfButton("← До карти","showMap()")+'<strong>Цитадель Хаосу • '+Math.min(s.seal,5)+'/5 печаток</strong>'+(s.practice?'<span class="citadel-practice">ТРЕНУВАННЯ</span>':"")+'</header><div class="citadel-world '+(combining?"combining":"")+' '+(rescued?"rescued":"")+'" style="--bg:url(\''+ASSETS.citadelFinal+'\')"><div class="citadel-barrier"><img src="'+ASSETS.citadelBarrier+'" onerror="this.hidden=true" alt=""></div><img class="citadel-mask" src="'+(rescued||combining?ASSETS.citadelMaskBroken:ASSETS.citadelMask)+'" alt="Маска Мордора" onerror="this.hidden=true"><img class="citadel-raifik" src="'+ASSETS.raifik+'" alt="Райфик">'+sealLights+sockets+'</div><div class="citadel-panel">'+panel+(s.feedback?'<div class="citadel-feedback" role="status">'+cyberEsc(s.feedback)+'</div>':"")+'</div>'+tray+'</section>';
 if(s.stage==="intro"){
 const screen=document.querySelector(".citadel-screen");
 if(screen)screen.insertAdjacentHTML("beforeend",guideMarkup(ASSETS.kodus,"Віщун Кодус",VOICE_LINES[s.practice?"kodus_test_final":"kodus_08_final_start"],"openFinalBattle()","citadel-welcome"));
 citadelSpeakOnce(s.practice?"kodus_test_final":"kodus_08_final_start");
 }
 if(placement)citadelSpeakOnce("kodus_09_final_crystals");
 if(rescued)citadelSpeakOnce("raifik_01_rescue","mentors");
}
function citadelChooseArtifact(i){const s=citadelState;if(s?.stage!=="seals"||s.busy)return;if(i!==CITADEL_SEALS[s.seal].artifact){finalWrong("Цей артефакт допомагає в іншому випробуванні. Подумай, який потрібний зараз.");return;}s.selected=i;s.feedback="";playSound("correct");renderCitadel();citadelSpeakOnce("citadel_seal_0"+(s.seal+1),"mentors");}
function citadelEvidence(i){const s=citadelState,step=CITADEL_SEALS[s?.seal]?.steps[s?.step];if(s?.stage!=="seals"||s.busy||s.selected!==s.seal||!step?.evidence?.[i])return;if(!s.evidence.includes(i))s.evidence.push(i);s.feedback="";renderCitadel();}
function citadelPrivate(i){const s=citadelState,step=CITADEL_SEALS[s?.seal]?.steps[s?.step];if(s?.stage!=="seals"||s.busy||s.selected!==s.seal||!step?.private?.[i])return;const p=s.evidence.indexOf(i);if(p>=0)s.evidence.splice(p,1);else s.evidence.push(i);renderCitadel();}
function citadelAction(i){
 const s=citadelState,seal=CITADEL_SEALS[s?.seal],step=seal?.steps[s?.step];if(s?.stage!=="seals"||s.busy||s.selected!==s.seal||!step)return;
 const ok=step.private?i===-1&&s.evidence.length===3&&[0,1,2].every(j=>s.evidence.includes(j)):(!step.evidence||s.evidence.length===step.evidence.length)&&i===step.correct;
 if(!ok){finalWrong(step.hint);return;}
 playSound("correct");s.evidence=[];s.feedback="✓ Правильно!";
 if(s.step+1<seal.steps.length){s.step++;renderCitadel();return;}
 s.seal++;s.step=0;s.selected=null;s.feedback="✓ Печатку знешкоджено!";
 if(s.seal===5){s.stage="crystals";s.feedback="";}renderCitadel();
}
function citadelSelectCrystal(i){const s=citadelState;if(s?.stage!=="crystals"||s.placed.includes(i)||!LEVELS[i])return;s.selected=i;s.feedback="";renderCitadel();}
function citadelDrag(e,i){const s=citadelState;if(s?.stage!=="crystals"||s.placed.includes(i)){e.preventDefault();return;}s.selected=i;e.dataTransfer.setData("text/plain",String(i));}
function citadelDrop(e,i){e.preventDefault();const v=e.dataTransfer.getData("text/plain");if(!/^\d$/.test(v))return;citadelState.selected=Number(v);citadelPlace(i);}
function citadelPlace(i){const s=citadelState;if(s?.stage!=="crystals"||s.placed.includes(i))return;if(s.selected!==i){finalWrong("Зістав колір кристала з кольором гнізда.");return;}s.placed.push(i);s.selected=null;s.feedback="";playSound("crystal");renderCitadel();}
function citadelCombine(){const s=citadelState;if(s?.stage!=="crystals"||s.placed.length!==5||s.seal!==5)return;stopGameVoice();s.stage="combining";renderCitadel();playSound("final");playVoice("mordor_02_defeat","mentors");setTimeout(()=>{if(citadelState!==s)return;s.stage="rescued";if(document.querySelector(".citadel-screen"))renderCitadel();},1600);}
function renderCitadelVictory(){
 const s=citadelState,done=LEVELS.reduce((sum,l)=>sum+(completedTasks[l.id]||[]).length,0);
 app.innerHTML='<section class="screen citadel-victory" '+bg(ASSETS.citadelVictory)+'><div class="citadel-victory-card"><h1>'+(s.practice?"Тренування завершено!":"🏆 Перемога, КіберЛегендо!")+'</h1><p>'+VOICE_LINES[s.practice?"kodus_test_victory":"kodus_10_victory"]+'</p><p>Випробування: '+done+'/20 • Печатки: 5/5</p><div class="citadel-victory-team">'+cfImg(ASSETS.kodus)+cfImg(ASSETS.raifik)+cfImg(ASSETS[selectedHero]||ASSETS.boy)+'</div>'+cfButton("← До карти","showMap()")+(!s.practice?cfButton("Далі…","openAfterCredits()"):"")+'</div></section>';
 playVoice(s.practice?"kodus_test_victory":"kodus_10_victory","kodus");
}


/* =====================================================
   ЗАПУСК ГРИ
===================================================== */

loadCyberProgress();
initCyberSettings();
showStartScreen();
