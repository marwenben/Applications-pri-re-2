// ========== SYSTÈME DE HADITHS (BASE LOCALE) ==========

// Base de données locale de hadiths authentiques
const hadithsDatabase = {
    bukhari: [
        {
            number: 1,
            chapter: "Révélation",
            arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
            french: "Les actes ne valent que par les intentions, et chacun n'a pour lui que ce qu'il a eu réellement l'intention de faire.",
            reference: "Sahih Bukhari 1"
        },
        {
            number: 2,
            chapter: "Foi",
            arabic: "الإِيمَانُ بِضْعٌ وَسَبْعُونَ شُعْبَةً، فَأَفْضَلُهَا قَوْلُ لاَ إِلَهَ إِلاَّ اللَّهُ",
            french: "La foi comporte soixante-dix et quelques branches. La plus élevée est la déclaration qu'il n'y a de divinité qu'Allah.",
            reference: "Sahih Bukhari 9"
        },
        {
            number: 3,
            chapter: "Prière",
            arabic: "الصَّلاَةُ عِمَادُ الدِّينِ",
            french: "La prière est le pilier de la religion.",
            reference: "Sahih Bukhari"
        },
        {
            number: 4,
            chapter: "Charité",
            arabic: "الصَّدَقَةُ تُطْفِئُ الخَطِيئَةَ كَمَا يُطْفِئُ المَاءُ النَّارَ",
            french: "La charité éteint le péché comme l'eau éteint le feu.",
            reference: "Sahih Bukhari"
        },
        {
            number: 5,
            chapter: "Jeûne",
            arabic: "مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
            french: "Celui qui jeûne le Ramadan avec foi et en espérant la récompense d'Allah, ses péchés passés lui seront pardonnés.",
            reference: "Sahih Bukhari 38"
        },
        {
            number: 6,
            chapter: "Bonté",
            arabic: "الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ",
            french: "Les miséricordieux bénéficieront de la miséricorde du Tout Miséricordieux.",
            reference: "Sahih Bukhari"
        },
        {
            number: 7,
            chapter: "Honnêteté",
            arabic: "التَّاجِرُ الصَّدُوقُ الأَمِينُ مَعَ النَّبِيِّينَ وَالصِّدِّيقِينَ وَالشُّهَدَاءِ",
            french: "Le commerçant honnête et digne de confiance sera avec les Prophètes, les véridiques et les martyrs.",
            reference: "Sahih Bukhari"
        },
        {
            number: 8,
            chapter: "Parents",
            arabic: "رِضَا اللَّهِ فِي رِضَا الوَالِدِ وَسَخَطُ اللَّهِ فِي سَخَطِ الوَالِدِ",
            french: "La satisfaction d'Allah se trouve dans la satisfaction des parents, et le mécontentement d'Allah se trouve dans leur mécontentement.",
            reference: "Sahih Bukhari"
        },
        {
            number: 9,
            chapter: "Patience",
            arabic: "عَجَبًا لِأَمْرِ المُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ",
            french: "Étonnante est la situation du croyant! Tout ce qui lui arrive est bien pour lui.",
            reference: "Sahih Bukhari"
        },
        {
            number: 10,
            chapter: "Invocation",
            arabic: "الدُّعَاءُ هُوَ العِبَادَةُ",
            french: "L'invocation est l'essence même de l'adoration.",
            reference: "Sahih Bukhari"
        }
    ],
    muslim: [
        {
            number: 1,
            chapter: "Foi",
            arabic: "الإِسْلاَمُ أَنْ تَشْهَدَ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ",
            french: "L'Islam consiste à témoigner qu'il n'y a de divinité qu'Allah et que Muhammad est le Messager d'Allah.",
            reference: "Sahih Muslim 8"
        },
        {
            number: 2,
            chapter: "Purification",
            arabic: "الطُّهُورُ شَطْرُ الإِيمَانِ",
            french: "La purification représente la moitié de la foi.",
            reference: "Sahih Muslim 223"
        },
        {
            number: 3,
            chapter: "Prière",
            arabic: "أَقْرَبُ مَا يَكُونُ العَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ",
            french: "Le serviteur est au plus proche de son Seigneur lorsqu'il est en prosternation.",
            reference: "Sahih Muslim 482"
        },
        {
            number: 4,
            chapter: "Piété",
            arabic: "البِرُّ حُسْنُ الخُلُقِ",
            french: "La piété, c'est le bon comportement.",
            reference: "Sahih Muslim 2553"
        },
        {
            number: 5,
            chapter: "Droiture",
            arabic: "اسْتَقِمْ كَمَا أُمِرْتَ",
            french: "Sois droit comme il t'a été ordonné.",
            reference: "Sahih Muslim"
        },
        {
            number: 6,
            chapter: "Amour",
            arabic: "لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
            french: "Aucun d'entre vous ne croira vraiment tant qu'il n'aimera pas pour son frère ce qu'il aime pour lui-même.",
            reference: "Sahih Muslim 45"
        },
        {
            number: 7,
            chapter: "Rappel",
            arabic: "مَنْ قَالَ سُبْحَانَ اللَّهِ وَبِحَمْدِهِ فِي يَوْمٍ مِائَةَ مَرَّةٍ حُطَّتْ خَطَايَاهُ",
            french: "Celui qui dit 'Gloire et louange à Allah' cent fois par jour, ses péchés lui seront pardonnés.",
            reference: "Sahih Muslim 2691"
        },
        {
            number: 8,
            chapter: "Sagesse",
            arabic: "المُؤْمِنُ القَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ المُؤْمِنِ الضَّعِيفِ",
            french: "Le croyant fort est meilleur et plus aimé d'Allah que le croyant faible.",
            reference: "Sahih Muslim 2664"
        },
        {
            number: 9,
            chapter: "Gratitude",
            arabic: "مَنْ لاَ يَشْكُرُ النَّاسَ لاَ يَشْكُرُ اللَّهَ",
            french: "Celui qui ne remercie pas les gens ne remercie pas Allah.",
            reference: "Sahih Muslim"
        },
        {
            number: 10,
            chapter: "Pardon",
            arabic: "ارْحَمُوا مَنْ فِي الأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ",
            french: "Soyez miséricordieux envers ceux qui sont sur terre, Celui qui est au ciel vous fera miséricorde.",
            reference: "Sahih Muslim"
        }
    ]
};

// Favoris stockés localement
let favoriteHadiths = JSON.parse(localStorage.getItem('favorite-hadiths') || '[]');

// Afficher la page Hadiths
function showHadithsPage() {
    console.log('📚 Ouverture page Hadiths...');
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'hadiths-modal';
    
    modal.innerHTML = `
        <div class="modal-content hadiths-modal-content">
            <span class="close-modal" onclick="closeHadithsModal()">&times;</span>
            
            <div class="hadiths-header">
                <h2 class="hadiths-title">
                    📖 Hadiths du Prophète ﷺ
                </h2>
                
                <!-- Barre de recherche -->
                <div class="hadith-search-bar">
                    <input type="text" id="hadith-search-input" placeholder="Rechercher un hadith..." onkeyup="searchHadithsLocal()" />
                    <button onclick="searchHadithsLocal()" class="search-btn">🔍</button>
                </div>
                
                <!-- Onglets Collections -->
                <div class="hadith-tabs">
                    <button class="hadith-tab active" onclick="switchHadithCollection('bukhari')">
                        <strong>Sahih Bukhari</strong>
                        <small>صحيح البخاري</small>
                    </button>
                    <button class="hadith-tab" onclick="switchHadithCollection('muslim')">
                        <strong>Sahih Muslim</strong>
                        <small>صحيح مسلم</small>
                    </button>
                    <button class="hadith-tab" onclick="showFavoriteHadiths()">
                        <strong>⭐ Favoris</strong>
                        <small>${favoriteHadiths.length}</small>
                    </button>
                </div>
            </div>
            
            <!-- Hadith du jour -->
            <div class="hadith-of-day" id="hadith-of-day"></div>
            
            <!-- Contenu -->
            <div class="hadiths-content" id="hadiths-content"></div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Charger le hadith du jour
    loadHadithOfTheDayLocal();
    
    // Charger Bukhari par défaut
    loadHadithCollection('bukhari');
    
    console.log('✅ Page Hadiths chargée');
}

// Fermer le modal
window.closeHadithsModal = function() {
    const modal = document.getElementById('hadiths-modal');
    if (modal) modal.remove();
    console.log('✅ Modal Hadiths fermé');
};

// Changer de collection
window.switchHadithCollection = function(collection) {
    // Mettre à jour les onglets
    document.querySelectorAll('.hadith-tab').forEach(tab => tab.classList.remove('active'));
    event.target.closest('.hadith-tab').classList.add('active');
    
    loadHadithCollection(collection);
};

// Charger une collection
function loadHadithCollection(collection) {
    const content = document.getElementById('hadiths-content');
    const hadiths = hadithsDatabase[collection] || [];
    
    if (hadiths.length === 0) {
        content.innerHTML = '<div class="error">❌ Aucun hadith disponible</div>';
        return;
    }
    
    let html = `
        <div class="collection-info">
            <h3>${collection === 'bukhari' ? 'Sahih Bukhari' : 'Sahih Muslim'}</h3>
            <p class="collection-stats">📚 ${hadiths.length} hadiths</p>
        </div>
        
        <div class="hadiths-list">
    `;
    
    hadiths.forEach(hadith => {
        const hadithId = `${collection}-${hadith.number}`;
        const isFavorite = favoriteHadiths.includes(hadithId);
        
        html += `
            <div class="hadith-card" id="hadith-${hadithId}">
                <div class="hadith-header">
                    <span class="hadith-number">#${hadith.number}</span>
                    <button onclick="toggleFavoriteHadith('${hadithId}')" class="favorite-btn ${isFavorite ? 'active' : ''}">
                        ${isFavorite ? '⭐' : '☆'}
                    </button>
                </div>
                
                <div class="hadith-chapter">${hadith.chapter}</div>
                
                <div class="hadith-text-ar">${hadith.arabic}</div>
                <div class="hadith-text-fr">${hadith.french}</div>
                
                <div class="hadith-reference">${hadith.reference}</div>
                
                <div class="hadith-footer">
                    <button onclick="shareHadith('${hadithId}', '${hadith.arabic}', '${hadith.french}')" class="share-btn">
                        🔗 Partager
                    </button>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    content.innerHTML = html;
}

// Recherche locale
window.searchHadithsLocal = function() {
    const query = document.getElementById('hadith-search-input').value.toLowerCase().trim();
    
    if (!query) {
        // Recharger la collection active
        const activeTab = document.querySelector('.hadith-tab.active');
        const collection = activeTab.textContent.includes('Bukhari') ? 'bukhari' : 'muslim';
        loadHadithCollection(collection);
        return;
    }
    
    const content = document.getElementById('hadiths-content');
    const allHadiths = [...hadithsDatabase.bukhari, ...hadithsDatabase.muslim];
    
    const results = allHadiths.filter(h => 
        h.arabic.toLowerCase().includes(query) ||
        h.french.toLowerCase().includes(query) ||
        h.chapter.toLowerCase().includes(query)
    );
    
    if (results.length === 0) {
        content.innerHTML = `
            <div class="no-results">
                <p>❌ Aucun résultat pour "${query}"</p>
                <small>Essayez avec d'autres mots-clés</small>
            </div>
        `;
        return;
    }
    
    let html = `<h3>🔍 ${results.length} résultat(s) pour "${query}"</h3><div class="hadiths-list">`;
    
    results.forEach(hadith => {
        const collection = hadithsDatabase.bukhari.includes(hadith) ? 'bukhari' : 'muslim';
        const hadithId = `${collection}-${hadith.number}`;
        const isFavorite = favoriteHadiths.includes(hadithId);
        
        html += `
            <div class="hadith-card">
                <div class="hadith-header">
                    <span class="hadith-number">#${hadith.number} - ${collection === 'bukhari' ? 'Bukhari' : 'Muslim'}</span>
                    <button onclick="toggleFavoriteHadith('${hadithId}')" class="favorite-btn ${isFavorite ? 'active' : ''}">
                        ${isFavorite ? '⭐' : '☆'}
                    </button>
                </div>
                <div class="hadith-chapter">${hadith.chapter}</div>
                <div class="hadith-text-ar">${hadith.arabic}</div>
                <div class="hadith-text-fr">${hadith.french}</div>
                <div class="hadith-reference">${hadith.reference}</div>
            </div>
        `;
    });
    
    html += '</div>';
    content.innerHTML = html;
};

// Toggle favori
window.toggleFavoriteHadith = function(hadithId) {
    const index = favoriteHadiths.indexOf(hadithId);
    
    if (index > -1) {
        favoriteHadiths.splice(index, 1);
    } else {
        favoriteHadiths.push(hadithId);
    }
    
    localStorage.setItem('favorite-hadiths', JSON.stringify(favoriteHadiths));
    
    // Mettre à jour le bouton
    const card = document.getElementById(`hadith-${hadithId}`);
    if (card) {
        const btn = card.querySelector('.favorite-btn');
        if (btn) {
            const isFavorite = favoriteHadiths.includes(hadithId);
            btn.textContent = isFavorite ? '⭐' : '☆';
            btn.classList.toggle('active', isFavorite);
        }
    }
    
    // Mettre à jour le compteur
    const favTab = document.querySelector('.hadith-tab:last-child small');
    if (favTab) favTab.textContent = favoriteHadiths.length;
    
    console.log('✅ Favori mis à jour:', hadithId);
};

// Afficher les favoris
window.showFavoriteHadiths = function() {
    document.querySelectorAll('.hadith-tab').forEach(tab => tab.classList.remove('active'));
    event.target.closest('.hadith-tab').classList.add('active');
    
    const content = document.getElementById('hadiths-content');
    
    if (favoriteHadiths.length === 0) {
        content.innerHTML = `
            <div class="no-favorites">
                <p>⭐ Aucun hadith favori</p>
                <small>Ajoutez des hadiths à vos favoris en cliquant sur l'étoile</small>
            </div>
        `;
        return;
    }
    
    let html = '<h3>⭐ Mes Hadiths Favoris</h3><div class="hadiths-list">';
    
    favoriteHadiths.forEach(id => {
        const parts = id.split('-');
        const collection = parts[0];
        const number = parseInt(parts[1]);
        
        const hadith = hadithsDatabase[collection].find(h => h.number === number);
        
        if (hadith) {
            html += `
                <div class="hadith-card">
                    <div class="hadith-header">
                        <span class="hadith-number">#${hadith.number} - ${collection === 'bukhari' ? 'Bukhari' : 'Muslim'}</span>
                        <button onclick="toggleFavoriteHadith('${id}')" class="favorite-btn active">⭐</button>
                    </div>
                    <div class="hadith-chapter">${hadith.chapter}</div>
                    <div class="hadith-text-ar">${hadith.arabic}</div>
                    <div class="hadith-text-fr">${hadith.french}</div>
                    <div class="hadith-reference">${hadith.reference}</div>
                </div>
            `;
        }
    });
    
    html += '</div>';
    content.innerHTML = html;
};

// Partager
window.shareHadith = function(hadithId, arabic, french) {
    const shareText = `📖 Hadith du Prophète ﷺ\n\n${arabic}\n\n${french}\n\n🕌 Source: Application Horaires de Prière`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Hadith du Prophète ﷺ',
            text: shareText
        }).catch(err => console.log('Partage annulé'));
    } else {
        navigator.clipboard.writeText(shareText).then(() => {
            alert('✅ Hadith copié dans le presse-papiers!');
        });
    }
};

// Hadith du jour
function loadHadithOfTheDayLocal() {
    const container = document.getElementById('hadith-of-day');
    
    // Vérifier si on a déjà le hadith du jour
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('hadith-of-day-date');
    const savedHadith = localStorage.getItem('hadith-of-day');
    
    if (savedDate === today && savedHadith) {
        container.innerHTML = `
            <h3>🌟 Hadith du jour</h3>
            ${savedHadith}
        `;
        return;
    }
    
    // Générer un nouveau hadith aléatoire
    const allHadiths = [...hadithsDatabase.bukhari, ...hadithsDatabase.muslim];
    const randomHadith = allHadiths[Math.floor(Math.random() * allHadiths.length)];
    
    const html = `
        <h3>🌟 Hadith du jour</h3>
        <div class="hadith-text-ar">${randomHadith.arabic}</div>
        <div class="hadith-text-fr">${randomHadith.french}</div>
        <div class="hadith-reference">${randomHadith.reference}</div>
    `;
    
    container.innerHTML = html;
    localStorage.setItem('hadith-of-day-date', today);
    localStorage.setItem('hadith-of-day', html);
}

console.log('✅ Système Hadiths chargé!');
