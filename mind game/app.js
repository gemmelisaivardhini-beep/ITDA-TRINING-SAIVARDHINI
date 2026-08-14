const { createApp } = Vue;

createApp({

    data() {

        return {

            cards: [],
            flippedCards: [],

            moves: 0,
            score: 0,

            timer: 60,
            interval: null,

            progress: 0,

            bestScore: Number(localStorage.getItem("bestScore")) || 0,

            gameStarted: false,
            gameWon: false,

            difficulty: "easy",

            darkMode: false,

            icons: [
                "🍎",
                "🍌",
                "🍇",
                "🍉",
                "🍓",
                "🥝",
                "🍍",
                "🍒",
                "🥥",
                "🍑",
                "🍋",
                "🥕",
                "🍍",
                "🥑",
                "🍅",
                "🌽",
                "🥦",
                "🍆"
            ]

        };

    },

    mounted() {

        this.createBoard();

    },

    methods: {

        createBoard() {

            let pairCount = 8;

            switch (this.difficulty) {

                case "easy":
                    pairCount = 8;
                    break;

                case "medium":
                    pairCount = 12;
                    break;

                case "hard":
                    pairCount = 18;
                    break;
            }

            const selectedIcons = this.icons.slice(0, pairCount);

            let deck = [];

            selectedIcons.forEach((icon, index) => {

                deck.push({
                    id: index * 2,
                    icon: icon,
                    flipped: false,
                    matched: false
                });

                deck.push({
                    id: index * 2 + 1,
                    icon: icon,
                    flipped: false,
                    matched: false
                });

            });

            this.cards = this.shuffle(deck);

            this.progress = 0;

        },

        shuffle(array) {

            for (let i = array.length - 1; i > 0; i--) {

                const j = Math.floor(Math.random() * (i + 1));

                [array[i], array[j]] = [array[j], array[i]];

            }

            return array;

        },

        startGame() {

            if (this.gameStarted) return;

            this.gameStarted = true;

            this.startTimer();

        },
                startTimer() {

            clearInterval(this.interval);

            this.interval = setInterval(() => {

                if (this.timer > 0) {

                    this.timer--;

                } else {

                    clearInterval(this.interval);

                    alert("⏰ Time Over!");

                    this.gameStarted = false;

                }

            }, 1000);

        },

        flipCard(card) {

            if (!this.gameStarted) return;

            if (card.flipped) return;

            if (card.matched) return;

            if (this.flippedCards.length >= 2) return;

            card.flipped = true;

            this.flippedCards.push(card);

            if (this.flippedCards.length === 2) {

                this.moves++;

                setTimeout(() => {

                    this.checkMatch();

                }, 700);

            }

        },

        checkMatch() {

            const first = this.flippedCards[0];

            const second = this.flippedCards[1];

            if (first.icon === second.icon) {

                first.matched = true;

                second.matched = true;

                this.score += 100;

            }

            else {

                first.flipped = false;

                second.flipped = false;

                if (this.score >= 10) {

                    this.score -= 10;

                }

            }

            this.flippedCards = [];

            this.updateProgress();

            this.checkWin();

        },

        updateProgress() {

            const matchedCards = this.cards.filter(card => card.matched).length;

            this.progress = (matchedCards / this.cards.length) * 100;

        },

        checkWin() {

            const finished = this.cards.every(card => card.matched);

            if (!finished) return;

            clearInterval(this.interval);

            this.gameWon = true;

            this.gameStarted = false;

            if (this.score > this.bestScore) {

                this.bestScore = this.score;

                localStorage.setItem("bestScore", this.bestScore);

            }

        },
                restartGame() {

            clearInterval(this.interval);

            this.moves = 0;
            this.score = 0;
            this.timer = 60;
            this.progress = 0;

            this.gameWon = false;
            this.gameStarted = false;

            this.flippedCards = [];

            this.createBoard();

        },

        toggleTheme() {

            this.darkMode = !this.darkMode;

            document.body.classList.toggle("dark");

        },

        changeDifficulty() {

            this.restartGame();

        }

    },

    watch: {

        difficulty() {

            this.restartGame();

        }

    }

}).mount("#app");