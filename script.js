const questions = [
    {
        text: "新しいことに取り組むとき、あなたはどのようにはじめますか？",
        options: [
            { text: "一人で静かに、自分のペースで環境を整えたい", type: "quiet", score: 2 },
            { text: "まずは徹底的に情報を集めて、構造を理解したい", type: "research", score: 2 },
            { text: "自分の感性やアイデアを形にするイメージを膨らませたい", type: "creative", score: 2 },
            { text: "効率的な仕組みやルールを全体から設計したい", type: "construction", score: 2 },
            { text: "誰かのためになるか、人をサポートできるかから考えたい", type: "mentor", score: 2 }
        ]
    },
    {
        text: "仕事でストレスを感じやすい状況はどれですか？",
        options: [
            { text: "常に人と話したり、即座の対応を求められること", type: "quiet", score: 2 },
            { text: "表面的な作業ばかりで、深く考える時間がないこと", type: "research", score: 2 },
            { text: "マニュアル通りに淡々と作業し続けること", type: "creative", score: 2 },
            { text: "非効率なやり方や、無駄が多い作業をさせられること", type: "construction", score: 2 },
            { text: "誰かの役に立っている実感が持てないこと", type: "mentor", score: 2 }
        ]
    },
    {
        text: "あなたが「やりがい」を感じる瞬間はいつですか？",
        options: [
            { text: "誰にも邪魔されず、一つの作業に没頭できたとき", type: "quiet", score: 2 },
            { text: "複雑な情報から、自分なりの答えや法則を見つけたとき", type: "research", score: 2 },
            { text: "自分の表現や作品で、誰かの心を動かせたとき", type: "creative", score: 2 },
            { text: "複雑なものを整理し、自動化や効率化に成功したとき", type: "construction", score: 2 },
            { text: "自分のやったことで、特定の誰かが喜んでくれたとき", type: "mentor", score: 2 }
        ]
    },
    {
        text: "AI（ChatGPTなど）に対する、あなたの印象に近いのは？",
        options: [
            { text: "自分の代わりに外とやり取りしてくれる、無口なアシスタント", type: "quiet", score: 2 },
            { text: "膨大な知識を引き出せる、超優秀な検索・分析ツール", type: "research", score: 2 },
            { text: "自分のアイデアの壁打ち相手や、表現の幅を広げるパートナー", type: "creative", score: 2 },
            { text: "作業を自動化し、ワークフローを最適化するための部品", type: "construction", score: 2 },
            { text: "人に教えたり、悩みを解決してあげるための優秀な相談役", type: "mentor", score: 2 }
        ]
    },
    {
        text: "理想の働き方・ライフスタイルは？",
        options: [
            { text: "人間関係のストレスゼロで、自分の世界を大切にしたい", type: "quiet", score: 2 },
            { text: "専門性を深め、特定の分野で頼られる存在になりたい", type: "research", score: 2 },
            { text: "好きな場所で、自分の感性を価値に変えて生きていきたい", type: "creative", score: 2 },
            { text: "仕組みを作り上げ、最小の労力で最大の成果を出したい", type: "construction", score: 2 },
            { text: "少人数の深く関われる人と、感謝されながら働きたい", type: "mentor", score: 2 }
        ]
    },
    {
        text: "普段の生活で、特にこだわりが強い部分はどこですか？",
        options: [
            { text: "一人の時間を誰にも邪魔されないこと", type: "quiet", score: 2 },
            { text: "自分の興味ある分野をとことん追求すること", type: "research", score: 2 },
            { text: "日常の中に美しさや心地よさを取り入れること", type: "creative", score: 2 },
            { text: "生活の動線を最適化し、無駄を減らすこと", type: "construction", score: 2 },
            { text: "周りの人が快適に過ごせているか気配りをすること", type: "mentor", score: 2 }
        ]
    },
    {
        text: "他の人の悩みを聞いたとき、どのような反応をすることが多いですか？",
        options: [
            { text: "静かに耳を傾け、相手の気持ちに寄り添う", type: "quiet", score: 2 },
            { text: "問題の原因を分析し、論理的な解決策を探る", type: "research", score: 2 },
            { text: "相手の痛みを自分事のように深く共感する", type: "creative", score: 2 },
            { text: "同じ悩みを繰り返さないための仕組みを考える", type: "construction", score: 2 },
            { text: "一緒に解決策を考え、伴走してサポートする", type: "mentor", score: 2 }
        ]
    },
    {
        text: "新しいツールやアプリを使うとき、最初にとる行動は？",
        options: [
            { text: "とりあえず基本的な機能だけ使って、慣れるのを待つ", type: "quiet", score: 2 },
            { text: "使い方や裏技をネットで徹底的に調べる", type: "research", score: 2 },
            { text: "デザインやUIの心地よさをまず確認する", type: "creative", score: 2 },
            { text: "設定画面を開き、自分好みにカスタマイズする", type: "construction", score: 2 },
            { text: "他の人が使いやすいように使い方をまとめてあげる", type: "mentor", score: 2 }
        ]
    },
    {
        text: "チームで作業をする場合、どの役割が一番ストレスが少ないですか？",
        options: [
            { text: "指示された一部の作業を一人で黙々とやること", type: "quiet", score: 2 },
            { text: "必要なデータや情報を収集し、チームに提供すること", type: "research", score: 2 },
            { text: "最終的なアウトプットのデザインや文章を整えること", type: "creative", score: 2 },
            { text: "誰が何をすべきか、タスクを整理して割り振ること", type: "construction", score: 2 },
            { text: "メンバー間の調整や、困っている人のフォローをすること", type: "mentor", score: 2 }
        ]
    },
    {
        text: "もし自由に使える1週間の休みがあったら、何をしたいですか？",
        options: [
            { text: "誰とも会わず、家でひたすらのんびり過ごす", type: "quiet", score: 2 },
            { text: "気になっていた本や論文を読み漁る", type: "research", score: 2 },
            { text: "美術館や自然を巡り、インスピレーションを得る", type: "creative", score: 2 },
            { text: "溜まっていたタスクを一気に片付け、生活を立て直す", type: "construction", score: 2 },
            { text: "大切な人や家族のために時間を使い、喜ばせる", type: "mentor", score: 2 }
        ]
    }
];

const resultsData = {
    quiet: {
        title: "静寂型 AIワーカー",
        icon: "fa-headphones",
        tags: ["マイペース", "対人ストレスゼロ", "コツコツ作業"],
        description: "あなたは、HSPの強みである「ひとりの時間での深い思考」を活かせるタイプ。人とのコミュニケーションによる消耗を最小限に抑え、自分のペースでAIと向き合う働き方が向いています。",
        recommendations: ["AIブログ記事作成", "AIデータアノテーション", "AIによる文字起こし・要約", "note執筆"],
        advantage: "外部の刺激を遮断することで、驚異的な集中力を発揮し、質の高いアウトプットを生み出せます。"
    },
    research: {
        title: "探求型 AIリサーチャー",
        icon: "fa-magnifying-glass-chart",
        tags: ["分析力", "専門性", "深い洞察"],
        description: "あなたは、HSPの強みである「深く調べる力」「分析力」を活かせるタイプ。表面的な情報だけでなく、物事の本質や細部まで気づく性質が、良質なAIプロンプトエンジニアリングに直結します。",
        recommendations: ["プロンプトエンジニア", "AIリサーチ代行", "専門分野のAIコンサルタント", "note執筆"],
        advantage: "些細な違いに気づき、AIから最適な回答を引き出すための細かい調整（チューニング）が得意です。"
    },
    creative: {
        title: "創造型 AIクリエイター",
        icon: "fa-palette",
        tags: ["豊かな感性", "共感力", "表現者"],
        description: "あなたは、HSP特有の「豊かな感性」と「共感力」を活かせるタイプ。AIという魔法のツールを使うことで、あなたの頭の中にある美しいイメージや優しい世界観を、簡単に形にすることができます。",
        recommendations: ["AI画像生成（イラスト販売/素材作成）", "AI動画制作", "AIを活用したデザイン制作", "SNS運用"],
        advantage: "他人の感情の機微を察知する力により、人の心を動かすコンテンツやデザインを生み出すことができます。"
    },
    construction: {
        title: "構築型 AIアーキテクト",
        icon: "fa-diagram-project",
        tags: ["システム思考", "自動化", "全体俯瞰"],
        description: "あなたは、HSPの「全体像を把握する力」「システム思考」を活かせるタイプ。無秩序な状態から規則性を見出し、AIを活用して効率的な仕組みやワークフローを作り上げることが得意です。",
        recommendations: ["AIツール・ワークフロー自動化支援", "ノーコード+AI開発", "業務効率化ツールの構築"],
        advantage: "複雑に絡み合った課題を紐解き、AIを組み合わせて根本的な解決策（システム）を構築する力があります。"
    },
    mentor: {
        title: "支援型 AIメンター",
        icon: "fa-hands-holding",
        tags: ["サポート", "傾聴力", "伴走者"],
        description: "あなたは、HSP特有の「他者の感情に寄り添う力」「思いやり」を活かせるタイプ。誰かの悩みを解決するために、AIを利用して最適なアドバイスやサポートを提供することが向いています。",
        recommendations: ["AI活用コンサル・コーチング", "AI占い・悩み相談", "AIを使った個別指導", "SNS運用"],
        advantage: "相手の本当に求めているものを察知し、AIから引き出した情報を使って、心に響くサポートを提供できます。"
    }
};

let currentQuestionIndex = 0;
let scores = { quiet: 0, research: 0, creative: 0, construction: 0, mentor: 0 };

const screens = document.querySelectorAll('.screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const shareBtn = document.getElementById('share-btn');

startBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    scores = { quiet: 0, research: 0, creative: 0, construction: 0, mentor: 0 };
    renderQuestion();
    switchScreen('quiz-screen');
});

restartBtn.addEventListener('click', () => {
    switchScreen('start-screen');
});

shareBtn.addEventListener('click', () => {
    const resultTitle = document.getElementById('result-title').textContent;
    const shareText = `【HSPのためのAI副業タイプ診断】\n私の診断結果は「${resultTitle}」でした！\n\n#HSP #AI副業 #診断ツール\n`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(window.location.href)}`;
    window.open(shareUrl, '_blank');
});

function switchScreen(screenId) {
    screens.forEach(screen => {
        if (screen.id === screenId) {
            screen.classList.remove('hidden');
            setTimeout(() => {
                screen.classList.add('active');
            }, 50);
        } else {
            screen.classList.remove('active');
            setTimeout(() => {
                screen.classList.add('hidden');
            }, 400); // Wait for transition
        }
    });
}

function renderQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById('question-counter').textContent = `Q${currentQuestionIndex + 1} / ${questions.length}`;

    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    document.getElementById('progress-bar').style.width = `${progressPercent}%`;

    document.getElementById('question-text').textContent = question.text;

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option.text;
        btn.style.animationDelay = `${index * 0.1}s`;
        btn.style.animation = 'fadeInSlideUp 0.4s ease forwards';
        btn.style.opacity = '0';

        btn.addEventListener('click', () => handleOptionSelect(option.type, option.score));
        optionsContainer.appendChild(btn);
    });
}

function handleOptionSelect(type, score) {
    scores[type] += score;

    // Disable all buttons to prevent double-click
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.style.pointerEvents = 'none');

    // Animate progress bar to show completion of current question
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progress-bar').style.width = `${progressPercent}%`;

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        setTimeout(() => {
            renderQuestion();
        }, 300);
    } else {
        setTimeout(() => {
            finishQuiz();
        }, 300);
    }
}

function finishQuiz() {
    switchScreen('loading-screen');

    setTimeout(() => {
        showResult();
    }, 2500); // 2.5s loading time
}

function showResult() {
    let maxScore = -1;
    let resultType = 'quiet';

    for (const [type, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            resultType = type;
        }
    }

    const result = resultsData[resultType];

    document.getElementById('result-icon').className = `fa-solid ${result.icon}`;
    document.getElementById('result-title').textContent = result.title;
    document.getElementById('result-description').textContent = result.description;

    const tagsContainer = document.querySelector('.tags-container');
    tagsContainer.innerHTML = '';
    result.tags.forEach(tag => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = tag;
        tagsContainer.appendChild(span);
    });

    const recList = document.getElementById('recommendation-list');
    recList.innerHTML = '';
    result.recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        recList.appendChild(li);
    });

    document.getElementById('advantage-text').textContent = result.advantage;

    switchScreen('result-screen');
}
