const PASSWORD_DATE = "04.01.2026";

let historyStack = [];

/* -------------------- СЕРДЕЧКИ НА ФОНЕ -------------------- */

function createHearts() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.className = "floating-heart";

    document.body.appendChild(heart);

    const size = Math.random() * 20 + 10;
    heart.style.fontSize = size + "px";
    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHearts, 700);

/* -------------------- НАВИГАЦИЯ -------------------- */

function showScreen(id, save = true) {

    const current = document.querySelector(".screen.active");
    if (current && save) {
        historyStack.push(current.id);
    }

    document.querySelectorAll(".screen").forEach(s => {
        s.classList.remove("active");
        s.classList.add("fade-out");
        setTimeout(() => s.classList.remove("fade-out"), 300);
    });

    const next = document.getElementById(id);
    next.classList.add("active", "fade-in");
}

/* -------------------- НАЗАД -------------------- */

function goBack() {
    if (historyStack.length === 0) return;

    const prev = historyStack.pop();
    showScreen(prev, false);
}

/* -------------------- СТАРТ -------------------- */

function startSite() {
    showScreen("screen1", false);
}

/* -------------------- ПРОВЕРКА ДАТЫ -------------------- */

function checkDate() {
    const value = document.getElementById("dateInput").value.trim();

    if (value === PASSWORD_DATE) {

        const music = document.getElementById("bgMusic");
        if (music) music.play().catch(() => {});

        showScreen("screen2");

    } else {
        document.getElementById("errorMessage").innerHTML =
            "Хмм... кажется, это не та дата ❤️<br><br>" +
            "Подсказка: День, когда родились наши отношения 🌸";
    }
}

/* -------------------- КВЕСТ -------------------- */

function nextQuestion(step) {
    if (step === 1) showScreen("screen3");
    if (step === 2) showScreen("screen4");
}

/* -------------------- ЗАГРУЗКА (УЛУЧШЕНА) -------------------- */

function startLoading() {
    showScreen("screen5");

    const progressBar = document.getElementById("progressBar");
    const loadingText = document.getElementById("loadingText");

    const messages = [
        "Вспоминаю наши счастливые моменты ❤️",
        "Отправляемся на гору любви ❤️",
        "Играем в Элиас на площади ❤️",
        "Хожу 10 тысяч шагов во время звонка ❤️",
        "Дописываю письмо ❤️",
	"Отправляю тебе цветочки❤️"
    ];

    let progress = 0;
    let index = 0;

    function step() {

        progress += 3;

        if (progressBar) {
            progressBar.style.width = progress + "%";
        }

        // СМЕНА ТЕКСТА С ПАУЗАМИ
        if (index < messages.length && progress >= (index + 1) * 18) {

            loadingText.style.opacity = 0;

            setTimeout(() => {
                loadingText.innerText = messages[index];
                loadingText.style.opacity = 1;
            }, 300);

            // 🔥 ПАУЗЫ
            let delay = 1200;

            if (
                messages[index].includes("гору любви") ||
                messages[index].includes("дописываю письмо")
            ) {
                delay = 2000;
            }

            index++;
            setTimeout(step, delay);
            return;
        }

        if (progress < 100) {
            setTimeout(step, 200);
        } else {
            setTimeout(() => {
                showScreen("screen6");
                typeLetter();
            }, 900);
        }
    }

    step();
}

/* -------------------- ПИСЬМО -------------------- */

const letterText = `Дорогая моя любимая, Виолетта.

Сегодня твой день ❤️

Скорее всего ты даже не представляешь, как много значишь для меня.

Ты невероятный человек, который очаровывает своей искренностью, красотой и глубиной души.

Мне немного печально, что я не могу разделить этот день с тобой, но я знаю, что ты не дашь себе заскучать.

Оставайся такой же одновременно взрослой, серьёзной, осмысленной и одновременно маленькой девочкой, которая радуется даже самым мелочам.

Иногда кажется, что самые счастливые моменты ещё впереди.

Но потом я вспоминаю, что счастье это - каждая проведенная минута рядом с тобой.

Спасибо, что ты есть.

Я тебя очень сильно люблю, и этот небольшой творческий подарок для тебя.

Твой Егор ❤️`;

function typeLetter() {
    const container = document.getElementById("typedLetter");
    container.innerHTML = "";

    let i = 0;

    const interval = setInterval(() => {
        container.innerHTML += letterText.charAt(i);
        i++;

        if (i >= letterText.length) {
            clearInterval(interval);
        }
    }, 50);
}

/* -------------------- ВИДЕО / ГАЛЕРЕЯ -------------------- */

function showVideo() {
    showScreen("screen7");
}

function showGallery() {
    showScreen("screen8");
}

/* -------------------- ФИНАЛ -------------------- */

function showFinal() {
    showScreen("screen9");
    updateCounter();
    setInterval(updateCounter, 1000);
}

/* -------------------- СЧЁТЧИК -------------------- */

function updateCounter() {
    const startDate = new Date("2026-01-04T00:00:00");
    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    const el = document.getElementById("relationshipCounter");
    if (!el) return;

    el.innerHTML = `
        Мы вместе уже ❤️<br><br>
        ${days} дней<br>
        ${hours} часов<br>
        ${minutes} минут
    `;
}