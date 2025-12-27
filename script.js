// 1. حدد الباسورد هنا
const correctPassword = "LOVE"; 

function checkPassword() {
    const userInput = document.getElementById('passInput').value;
    const errorMsg = document.getElementById('error-msg');
    const loginBox = document.getElementById('login-box');
    const contentBox = document.getElementById('content-box');
    const music = document.getElementById('bgMusic');

    if (userInput === correctPassword) {
        // إخفاء صندوق الدخول وإظهار المحتوى
        loginBox.classList.add('hidden');
        contentBox.classList.remove('hidden');
        
        // تشغيل الموسيقى (لازم المستخدم يضغط تفاعل عشان المتصفح يسمح بالصوت)
        music.play();
        music.volume = 0.1;
        
        // تشغيل الكلام والأنيميشن
        startEverything();
    } else {
        errorMsg.style.display = 'block';
    }
}

function startEverything() {
    const message = "مع بداية السنة الجديدة.. حبيت أقولك  انك احلى حاجه طلعت بيها من 2025 انتي اللي ضحكتك بس بتهون عليا حاجات كتير و انتي الوحيدة اللي عرفتي تغيري فيا حاجات كتير بمجرد بصه في عينك بحس ان الدنيا ضحكتلي الملخص انتي اكتر واحدة حبيتها في حياتي و انتي البنت اللي مستعد احارب الدنيا عشانها يا احلى سمسومه ❤❤.. ❤️";
    typeWriter(message, 0);
    startHearts();
}

function typeWriter(text, i) {
    if (i < text.length) {
        document.getElementById('typing-text').innerHTML += text.charAt(i);
        setTimeout(() => typeWriter(text, i + 1), 60);
    }
}

function startHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart-particle');
        heart.innerHTML = ['❤️', '✨', '🌸', '💖'][Math.floor(Math.random() * 4)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '-5vh';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }, 200);
}