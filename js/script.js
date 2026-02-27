
const N = 7; // колво показов
const T = 3; // время задержки


const adStats = new Map();
adStats.set('totalShows', 0);
adStats.set('maxShows', N);
adStats.set('interval', T);
adStats.set('isPaused', false);


const btsMembers = new Set([
    '🐹', '🐥', '🐨', '🐯', '🐻', '🐰', '🦊'
]);


const memberData = new Map([
    ['🐹', { name: 'Jin', position: 'Вокалист' }],
    ['🐥', { name: 'SUGA', position: 'Рэпер' }],
    ['🐨', { name: 'j-hope', position: 'Танцор' }],
    ['🐯', { name: 'RM', position: 'Лидер' }],
    ['🐻', { name: 'Jimin', position: 'Танцор' }],
    ['🐰', { name: 'V', position: 'Вокалист' }],
    ['🦊', { name: 'Jungkook', position: 'Центр' }]
]);

let timeoutId = null;
let currentCount = 0;


function renderMembers() {
    const gallery = document.getElementById('btsMembers');
    gallery.innerHTML = '';
    
    btsMembers.forEach(emoji => {
        const member = memberData.get(emoji);
        const card = document.createElement('div');
        card.className = 'member-card';
        card.innerHTML = `
            <div class="member-emoji">${emoji}</div>
            <div class="member-name">${member.name}</div>
            <div class="member-position">${member.position}</div>
        `;
        gallery.appendChild(card);
    });
}


function showAdWithDelay(callback, delay) {
    if (!adStats.get('isPaused') && currentCount < N) {
        timeoutId = setTimeout(callback, delay * 1000); //*1000 миллисекунд
    }
}


window.closeModal = function() {
    // надо присвоить фцию глобальному объекту window (чтобы была доступна из хтмл)
    const modal = document.getElementById('videoModal');
    modal.style.display = 'none';
    
    const video = document.getElementById('btsVideo');
    if (video) {
        video.pause();
    }
    
    if (currentCount < N && !adStats.get('isPaused')) {
        showAdWithDelay(showAd, T);
    } else if (currentCount >= N) {
        showCompletionMessage();
    }
}


function showAd() {
    if (currentCount >= N) {
        showCompletionMessage();
        return;
    }

    if (adStats.get('isPaused')) {
        return;
    }

    const modal = document.getElementById('videoModal');
    modal.style.display = 'flex';
    // показываем модальное окно (display: flex)

    const video = document.getElementById('btsVideo');
    if (video) {
        video.currentTime = 0;
        video.play().catch(error => {
            console.log(error);
        });
    }

    currentCount++;
    adStats.set('totalShows', currentCount);
    document.getElementById('adsShown').textContent = currentCount;
}


function showCompletionMessage() {
    document.getElementById('finalCount').textContent = currentCount;
    document.getElementById('completionMessage').style.display = 'flex';
    // показываем полноэкранное сообщение
    
    const video = document.getElementById('btsVideo');
    if (video) {
        video.pause();
    }
}


window.closeFullscreenMessage = function() {
    document.getElementById('completionMessage').style.display = 'none';
}


function togglePause() {
    const isPaused = adStats.get('isPaused');
    const btn = document.getElementById('controlBtn');
    
    if (isPaused) {
        adStats.set('isPaused', false);
        btn.textContent = 'ПАУЗА';
      
        
        if (currentCount < N) {
            showAdWithDelay(showAd, T);
        }
    } else {
        adStats.set('isPaused', true);
        btn.textContent = 'ВОЗОБНОВИТЬ';
      
        
        if (timeoutId) {
            clearTimeout(timeoutId);
            timeoutId = null;
        }
        
        const video = document.getElementById('btsVideo');
        if (video && !video.paused) {
            video.pause();
        }
    }
}


function setupVideoListener() {
    const video = document.getElementById('btsVideo');
    if (video) {
        video.addEventListener('ended', function() {
            //добавляем слушатель события 'ended' (видео закончилось)
            closeModal();
        });
    }
}


function initPage() {
    document.getElementById('maxAds').textContent = N;
    document.getElementById('intervalTime').textContent = T;
    document.getElementById('adsShown').textContent = 0;
    
    renderMembers();
    
    document.getElementById('controlBtn').addEventListener('click', togglePause);
    
    setupVideoListener();
    
    showAdWithDelay(showAd, T);
}

window.onload = initPage;
// когда страница полностью загрузится, вызывается initPage



//закрытие если кликнул не по модальному окну
window.onclick = function(event) {
    // обработчик клика на всем окне
    const modal = document.getElementById('videoModal');
    
    if (event.target === modal) {
         // если кликнул именно на сам modal (не на его содержимое)
        closeModal();
    }
}