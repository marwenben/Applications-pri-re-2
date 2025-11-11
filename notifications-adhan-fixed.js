// ========== SYSTÈME DE NOTIFICATIONS + ADHAN (CORRIGÉ) ==========

// Charger les paramètres
function loadSettings() {
    const defaultSettings = {
        notificationsEnabled: false,
        adhanEnabled: false,
        adhanMuezzin: 'afasy',
        adhanVolume: 0.7,
        notificationBefore: 0,
        calculationMethod: 2
    };
    
    try {
        const saved = localStorage.getItem('prayer-settings');
        return saved ? Object.assign({}, defaultSettings, JSON.parse(saved)) : defaultSettings;
    } catch (e) {
        console.error('Erreur chargement paramètres:', e);
        return defaultSettings;
    }
}

// Sauvegarder les paramètres
function saveSettings(settings) {
    try {
        localStorage.setItem('prayer-settings', JSON.stringify(settings));
        console.log('✅ Paramètres sauvegardés');
    } catch (e) {
        console.error('❌ Erreur sauvegarde:', e);
    }
}

// Demander la permission pour les notifications
async function requestNotificationPermission() {
    if (!('Notification' in window)) {
        console.error('❌ Notifications non supportées');
        return false;
    }
    
    if (Notification.permission === 'granted') {
        console.log('✅ Permission déjà accordée');
        return true;
    }
    
    try {
        const permission = await Notification.requestPermission();
        console.log('🔔 Permission:', permission);
        return permission === 'granted';
    } catch (error) {
        console.error('❌ Erreur permission:', error);
        return false;
    }
}

// Afficher le popup de notification
function showNotificationPrompt() {
    // Vérifier si déjà affiché
    if (localStorage.getItem('notification-prompt-shown') === 'true') {
        console.log('⏭️ Popup déjà montré');
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'notification-prompt-modal';
    modal.style.zIndex = '10000';
    
    modal.innerHTML = `
        <div class="modal-content notification-prompt-content">
            <h2 style="color: #ffd700; text-align: center; margin-bottom: 20px;">
                🔔 <span data-fr="Activer les notifications de prière?" data-ar="تفعيل تنبيهات الصلاة؟">Activer les notifications de prière?</span>
            </h2>
            
            <div class="notification-features">
                <div class="feature-item">
                    <span class="feature-icon">📱</span>
                    <div class="feature-text">
                        <strong>Notifications à l'heure de chaque prière</strong>
                        <small>Recevez une alerte pour ne jamais manquer une prière</small>
                    </div>
                </div>
                
                <div class="feature-item">
                    <span class="feature-icon">📢</span>
                    <div class="feature-text">
                        <strong>Adhan automatique (optionnel)</strong>
                        <small>Écoutez l'appel à la prière</small>
                    </div>
                </div>
                
                <div class="feature-item">
                    <span class="feature-icon">⏰</span>
                    <div class="feature-text">
                        <strong>Rappels avant la prière</strong>
                        <small>Notification 5-10 min avant (configurable)</small>
                    </div>
                </div>
            </div>
            
            <div style="display: flex; gap: 10px; margin-top: 30px;">
                <button onclick="enableNotificationsNow()" style="flex: 1; padding: 15px; background: linear-gradient(135deg, #4CAF50, #45a049); color: white; border: none; border-radius: 10px; font-size: 1.1em; font-weight: 600; cursor: pointer;">
                    ✅ Activer
                </button>
                <button onclick="closeNotificationPrompt()" style="flex: 1; padding: 15px; background: linear-gradient(135deg, #757575, #616161); color: white; border: none; border-radius: 10px; font-size: 1.1em; font-weight: 600; cursor: pointer;">
                    ⏭️ Plus tard
                </button>
            </div>
            
            <p style="text-align: center; margin-top: 15px; font-size: 0.9em; opacity: 0.8; color: #a8dadc;">
                Vous pouvez changer cela dans les paramètres à tout moment
            </p>
        </div>
    `;
    
    document.body.appendChild(modal);
    console.log('✅ Popup notifications affiché');
}

// Fonction pour activer les notifications
window.enableNotificationsNow = async function() {
    console.log('🔔 Activation des notifications...');
    
    const granted = await requestNotificationPermission();
    
    if (granted) {
        const settings = loadSettings();
        settings.notificationsEnabled = true;
        saveSettings(settings);
        
        localStorage.setItem('notification-prompt-shown', 'true');
        
        console.log('✅ Notifications activées!');
        alert('✅ Notifications activées! Vous recevrez une alerte à chaque prière.');
        
        // Planifier les notifications
        schedulePrayerNotifications();
        
        // Proposer Adhan
        setTimeout(showAdhanPrompt, 1000);
    } else {
        console.error('❌ Permissions refusées');
        alert('❌ Permissions refusées. Vous pouvez les activer dans les paramètres de votre navigateur.');
    }
    
    closeNotificationPrompt();
};

// Fermer le prompt
window.closeNotificationPrompt = function() {
    const modal = document.getElementById('notification-prompt-modal');
    if (modal) {
        modal.remove();
        console.log('✅ Popup fermé');
    }
};

// Afficher le prompt Adhan
function showAdhanPrompt() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'adhan-prompt-modal';
    modal.style.zIndex = '10000';
    
    modal.innerHTML = `
        <div class="modal-content notification-prompt-content">
            <h2 style="color: #ffd700; text-align: center; margin-bottom: 20px;">
                📢 Activer l'Adhan?
            </h2>
            
            <p style="text-align: center; margin-bottom: 20px; font-size: 1.1em; color: #a8dadc;">
                Écoutez l'appel à la prière à l'heure de chaque Salat
            </p>
            
            <div class="adhan-selection" style="margin: 20px 0;">
                <label style="color: #ffd700; font-weight: 600; display: block; margin-bottom: 10px;">
                    Choisir le muezzin:
                </label>
                <select id="muezzin-select" style="width: 100%; padding: 12px; font-size: 1.1em; border-radius: 8px; border: 2px solid #ffd700; background: rgba(255,255,255,0.9); color: #1e3c72;">
                    <option value="afasy">Sheikh Mishary Al-Afasy</option>
                    <option value="mishary">Sheikh Mishary bin Rashid</option>
                    <option value="basit">Sheikh Abdul Basit</option>
                </select>
            </div>
            
            <div style="display: flex; gap: 10px; margin-top: 30px;">
                <button onclick="enableAdhanNow()" style="flex: 1; padding: 15px; background: linear-gradient(135deg, #4CAF50, #45a049); color: white; border: none; border-radius: 10px; font-size: 1.1em; font-weight: 600; cursor: pointer;">
                    ✅ Activer l'Adhan
                </button>
                <button onclick="closeAdhanPrompt()" style="flex: 1; padding: 15px; background: linear-gradient(135deg, #757575, #616161); color: white; border: none; border-radius: 10px; font-size: 1.1em; font-weight: 600; cursor: pointer;">
                    ⏭️ Non merci
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    console.log('✅ Popup Adhan affiché');
}

// Activer l'Adhan
window.enableAdhanNow = function() {
    const muezzinSelect = document.getElementById('muezzin-select');
    const muezzin = muezzinSelect ? muezzinSelect.value : 'afasy';
    
    const settings = loadSettings();
    settings.adhanEnabled = true;
    settings.adhanMuezzin = muezzin;
    saveSettings(settings);
    
    console.log('✅ Adhan activé:', muezzin);
    alert('✅ Adhan activé! Vous entendrez l\'appel à la prière à chaque Salat.');
    closeAdhanPrompt();
};

// Fermer le prompt Adhan
window.closeAdhanPrompt = function() {
    const modal = document.getElementById('adhan-prompt-modal');
    if (modal) {
        modal.remove();
        console.log('✅ Popup Adhan fermé');
    }
};

// Planifier les notifications
function schedulePrayerNotifications() {
    const settings = loadSettings();
    
    if (!settings.notificationsEnabled) {
        console.log('⏭️ Notifications désactivées');
        return;
    }
    
    if (Notification.permission !== 'granted') {
        console.log('❌ Permission non accordée');
        return;
    }
    
    console.log('📅 Planification des notifications...');
    
    // Fonction pour obtenir les horaires
    const getTimings = () => {
        try {
            const city1Card = document.querySelector('.city-card');
            if (!city1Card) return null;
            
            const timings = {};
            const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
            
            prayers.forEach(prayer => {
                const prayerDiv = city1Card.querySelector(`[data-prayer="${prayer}"]`);
                if (prayerDiv) {
                    const timeSpan = prayerDiv.querySelector('.prayer-time');
                    if (timeSpan) {
                        timings[prayer] = timeSpan.textContent.trim();
                    }
                }
            });
            
            return Object.keys(timings).length > 0 ? timings : null;
        } catch (e) {
            console.error('Erreur obtention horaires:', e);
            return null;
        }
    };
    
    // Attendre que les horaires soient chargés
    const checkAndSchedule = () => {
        const timings = getTimings();
        
        if (!timings) {
            console.log('⏳ En attente des horaires...');
            setTimeout(checkAndSchedule, 2000);
            return;
        }
        
        console.log('✅ Horaires trouvés:', timings);
        
        const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
        const now = new Date();
        
        prayers.forEach(prayer => {
            const time = timings[prayer];
            if (!time || time === '--:--') return;
            
            try {
                const parts = time.split(':');
                const hours = parseInt(parts[0]);
                const minutes = parseInt(parts[1]);
                
                const prayerDate = new Date();
                prayerDate.setHours(hours, minutes, 0, 0);
                
                // Si l'heure est passée, programmer pour demain
                if (prayerDate <= now) {
                    prayerDate.setDate(prayerDate.getDate() + 1);
                }
                
                const delay = prayerDate.getTime() - now.getTime();
                
                if (delay > 0) {
                    setTimeout(() => {
                        showPrayerNotification(prayer);
                        if (settings.adhanEnabled) {
                            playAdhan(settings.adhanMuezzin);
                        }
                    }, delay);
                    
                    console.log(`✅ Notification planifiée: ${prayer} à ${time}`);
                }
            } catch (e) {
                console.error(`Erreur planification ${prayer}:`, e);
            }
        });
    };
    
    checkAndSchedule();
    
    // Replanifier à minuit
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const delayToMidnight = midnight.getTime() - Date.now();
    setTimeout(schedulePrayerNotifications, delayToMidnight);
}

// Afficher notification de prière
function showPrayerNotification(prayer) {
    const prayers = {
        'Fajr': { fr: 'Fajr', ar: 'الفجر', emoji: '🌅' },
        'Dhuhr': { fr: 'Dhuhr', ar: 'الظهر', emoji: '☀️' },
        'Asr': { fr: 'Asr', ar: 'العصر', emoji: '🌤️' },
        'Maghrib': { fr: 'Maghrib', ar: 'المغرب', emoji: '🌇' },
        'Isha': { fr: 'Isha', ar: 'العشاء', emoji: '🌙' }
    };
    
    const p = prayers[prayer];
    if (!p) return;
    
    try {
        new Notification(`${p.emoji} C'est l'heure de ${p.fr}!`, {
            body: `Il est temps de prier ${p.fr} (${p.ar})`,
            icon: './icon-192.png',
            badge: './icon-96.png',
            tag: `prayer-${prayer}`,
            requireInteraction: true
        });
        console.log(`✅ Notification envoyée: ${prayer}`);
    } catch (e) {
        console.error('Erreur notification:', e);
    }
}

// Jouer l'Adhan
function playAdhan(muezzin) {
    const adhanUrls = {
        'afasy': 'https://www.islamcan.com/audio/adhan/adhan-makkah-afasy.mp3',
        'mishary': 'https://archive.org/download/Azan_201910/azan.mp3',
        'basit': 'https://ia801503.us.archive.org/15/items/AzanMakkahFajr/Azan%20Makkah%20Fajr.mp3'
    };
    
    const settings = loadSettings();
    const url = adhanUrls[muezzin] || adhanUrls['afasy'];
    
    try {
        const audio = new Audio(url);
        audio.volume = settings.adhanVolume;
        
        audio.play().then(() => {
            console.log('🔊 Adhan en cours...');
        }).catch(err => {
            console.error('❌ Erreur lecture Adhan:', err);
        });
    } catch (e) {
        console.error('Erreur création audio:', e);
    }
}

// Initialiser au chargement
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Initialisation notifications...');
    
    const settings = loadSettings();
    
    // Si notifications pas activées et pas encore refusées
    if (!settings.notificationsEnabled && Notification.permission !== 'denied') {
        // Attendre 5 secondes puis afficher le popup
        setTimeout(() => {
            console.log('⏰ Affichage du popup...');
            showNotificationPrompt();
        }, 5000);
    } else if (settings.notificationsEnabled && Notification.permission === 'granted') {
        console.log('✅ Notifications déjà activées, planification...');
        // Attendre que les horaires soient chargés
        setTimeout(() => {
            schedulePrayerNotifications();
        }, 3000);
    }
});

console.log('✅ Système notifications + Adhan chargé!');
