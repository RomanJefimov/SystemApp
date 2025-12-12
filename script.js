document.addEventListener('DOMContentLoaded', () => {

    const softwareData = [
        { name: 'Windows 11', type: 'System Software' },
        { name: 'Microsoft Word', type: 'Application Software' },
        { name: 'Linux', type: 'System Software' },
        { name: 'Photoshop', type: 'Application Software' },
        { name: 'BIOS', type: 'System Software' },
        { name: 'macOS', type: 'System Software' },
        { name: 'Android', type: 'System Software' },
        { name: 'iOS', type: 'System Software' },
        { name: 'Ubuntu', type: 'System Software' },
        { name: 'Fedora', type: 'System Software' },

        { name: 'Microsoft Excel', type: 'Application Software' },
        { name: 'Google Chrome', type: 'Application Software' },
        { name: 'Mozilla Firefox', type: 'Application Software' },
        { name: 'VLC Media Player', type: 'Application Software' },
        { name: 'Slack', type: 'Application Software' },

        { name: 'Driver Audio Realtek', type: 'System Software' },
        { name: 'NVIDIA GPU Driver', type: 'System Software' },
        { name: 'Intel Chipset Driver', type: 'System Software' },
        { name: 'UEFI Firmware', type: 'System Software' },
        { name: 'File System NTFS', type: 'System Software' },

        { name: 'Adobe Illustrator', type: 'Application Software' },
        { name: 'Adobe Premiere Pro', type: 'Application Software' },
        { name: 'Figma', type: 'Application Software' },
        { name: 'AutoCAD', type: 'Application Software' },
        { name: 'Blender', type: 'Application Software' },

        { name: 'VMware ESXi', type: 'System Software' },
        { name: 'Hyper-V', type: 'System Software' },
        { name: 'Docker Engine', type: 'System Software' },
        { name: 'Kubernetes', type: 'System Software' },
        { name: 'OpenSSL', type: 'System Software' },

        { name: 'Telegram Desktop', type: 'Application Software' },
        { name: 'Discord', type: 'Application Software' },
        { name: 'Spotify', type: 'Application Software' },
        { name: 'Notepad++', type: 'Application Software' },
        { name: 'Visual Studio Code', type: 'Application Software' },

        { name: 'Windows Defender', type: 'System Software' },
        { name: 'FirewallD', type: 'System Software' },
        { name: 'Systemd', type: 'System Software' },
        { name: 'GRUB Bootloader', type: 'System Software' },
        { name: 'OpenVPN Client', type: 'System Software' },

        { name: 'Google Docs', type: 'Application Software' },
        { name: 'Skype', type: 'Application Software' },
        { name: 'DaVinci Resolve', type: 'Application Software' },
        { name: 'Steam', type: 'Application Software' },
        { name: 'Unity Editor', type: 'Application Software' },

        { name: 'Zorin OS', type: 'System Software' },
        { name: 'FreeBSD', type: 'System Software' },
        { name: 'ChromeOS', type: 'System Software' },
        { name: 'Arch Linux', type: 'System Software' },
        { name: 'OpenBSD', type: 'System Software' }
    ];

    // --- ЭЛЕМЕНТЫ DOM ---
    const learnContainer = document.getElementById('card-container');
    const startTestBtn = document.getElementById('start-test-btn');
    const testArea = document.getElementById('test-area');
    const sourceCardsContainer = document.getElementById('source-cards');
    const dropZones = document.querySelectorAll('.drop-zone');
    const checkBtn = document.getElementById('check-btn');
    const resultsContainer = document.getElementById('results');

    const shuffleCards = document.getElementById('shuffle-btn')

    let activeCards = [...softwareData];
    /**
     * Создает начальный набор переворачиваемых карточек для обучения.
     */
    function createLearningCards() {
        const shuffledData = [...activeCards].sort(() => Math.random() - 0.5);
        shuffledData.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `
            <label class="top-check">
                <input type="checkbox" class="learned-checkbox">
            </label>
                <div class="card-face card-front">${item.name}</div>
                <div class="card-face card-back">
                    <h3>${item.type}</h3>                     
                </div>

            `;
            const checkbox = card.querySelector('.learned-checkbox');
            checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                card.remove();
                activeCards = activeCards.filter(c => c.name !== item.name);
            }
        });
            card.addEventListener('click', () => card.classList.toggle('is-flipped'));
            learnContainer.appendChild(card);
        });
    }

    function initializeTest() {
        //Скрыть область обучения и показать область теста
        shuffleCards.classList.add('hidden');
        learnContainer.classList.add('hidden');
        startTestBtn.classList.add('hidden');
        testArea.classList.remove('hidden');

        // Сбросить предыдущее состояние теста
        sourceCardsContainer.innerHTML = '';
        resultsContainer.innerHTML = '';
        checkBtn.classList.add('hidden');
        dropZones.forEach(zone => {
            zone.innerHTML = `<h3>${zone.dataset.type}</h3>`; // Сбросить содержимое, но сохранить заголовок
        });

        // Создать перетаскиваемые карточки
        const shuffledData = [...softwareData].sort(() => Math.random() - 0.5).slice(0, 20);
        shuffledData.forEach((item, index) => {
            const card = document.createElement('div');
            card.id = `card-${index}`;
            card.classList.add('card'); // Повторное использование стиля .card, но он бедет вести себя по-другому
            card.draggable = true;
            card.textContent = item.name;
            card.dataset.type = item.type;
            sourceCardsContainer.appendChild(card);
        });

        addDragAndDropListeners();
    }

    /**
     * Добавляет все необходимые слушатели событий для функциональности перетаскивания.
     */
    function addDragAndDropListeners() {
        const draggableCards = document.querySelectorAll('#source-cards .card');

        draggableCards.forEach(card => {
            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', e.target.id);
                setTimeout(() => card.classList.add('hidden'), 0); //Скрыть во время перетаскивания
            });
            card.addEventListener('dragend', () => {
                // Это событие не является строго необходимым здесь, но хорошо для очитстки
                card.classList.remove('hidden');
            });
        });

        dropZones.forEach(zone => {
            zone.addEventListener('dragover', e => {
                e.preventDefault();
                zone.classList.add('drag-over');
            });
            zone.addEventListener('dragleave', () => {
                zone.classList.remove('drag-over');
            });
            zone.addEventListener('drop', e => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                const id = e.dataTransfer.getData('text/plain');
                const draggable = document.getElementById(id);
                if (draggable) {
                    zone.appendChild(draggable);
                }
                checkTestCompletion();
            });
        });
    }

    /**
     * Проверяет, перемещены ли все карточки в зоны сброса, и показывает кнопку проверки.
     */
    function checkTestCompletion() {
        if (sourceCardsContainer.children.length === 0) {
            checkBtn.classList.remove('hidden');
        }
    }

    /**
     * Вычисляет и отображает результаты теста.
     */
    function calculateResults() {
        let correctAnswers = 0;
        let incorrectAnswers = 0;

        dropZones.forEach(zone => {
            const zoneType = zone.dataset.type;
            const cardsInZone = zone.querySelectorAll('.card');

            cardsInZone.forEach(card => {
                card.draggable = false; // Отключить дальнейшее перетаскивание
                card.style.cursor = 'default';
                if (card.dataset.type === zoneType) {
                    correctAnswers++;
                    card.classList.add('correct');
                } else {
                    incorrectAnswers++;
                    card.classList.add('incorrect');
                }
            });
        });

        resultsContainer.textContent = `Правильно: ${correctAnswers}, Ошибочно: ${incorrectAnswers}`;
        checkBtn.classList.add('hidden');
    }

    /** 
     * Перемешивает все карточки
    */
    function shuffleAllCards() {
        learnContainer.innerHTML = '';

        const shuffledData = [...activeCards].sort(() => Math.random() - 0.5);

        shuffledData.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `
                <label class="top-check">
                <input type="checkbox" class="learned-checkbox">
            </label>
                <div class="card-face card-front">${item.name}</div>
                <div class="card-face card-back">
                    <h3>${item.type}</h3>                     
                </div>
            `;
            const checkbox = card.querySelector('.learned-checkbox');
            checkbox.addEventListener('change', () => {
                if (checkbox.checked) {
                    card.remove();
                    activeCards = activeCards.filter(c => c.name !== item.name);
                }
            });
            card.addEventListener('click', () => card.classList.toggle('is-flipped'));
            learnContainer.appendChild(card);
        });
    }

    // --- ИНИЦИАЛИЗАЦИЯ ---
    createLearningCards();
    startTestBtn.addEventListener('click', initializeTest);
    shuffleCards.addEventListener('click', shuffleAllCards)
    checkBtn.addEventListener('click', calculateResults);
});