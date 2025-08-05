// メニューデータ（配列とオブジェクトを使用）
const menuItems = [
    {
        id: 1,
        name: "激辛油ラーメン",
        description: "辛さと熱さがマッチする。当店1番辛いラーメン",
        price: 1500,
        category: "ramen"
    },
    {
        id: 2,
        name: "油ラーメン",
        description: "創業当初から愛されている一杯「油ラーメン」",
        price: 1200,
        category: "ramen"
    },
    {
        id: 3,
        name: "炙り油ラーメン",
        description: "油の風味が感じられる１杯",
        price: 1700,
        category: "ramen"
    },
    {
        id: 4,
        name: "油チャーハン",
        description: "油たっぷりで炒めたチャーハン！うまうま",
        price: 800,
        category: "rice"
    },
    {
        id: 5,
        name: "牛脂ラーメン",
        description: "特に牛脂をふんだんに使った１杯",
        price: 4000,
        category: "special"
    },
    {
        id: 6,
        name: "塩油ラーメン",
        description: "塩と油がベストマッチ！",
        price: 1100,
        category: "ramen"
    }
];

// 拡張されたメニューデータ（メニューページ用）
const fullMenuItems = [
    {
        id: 1,
        name: "激辛油ラーメン",
        description: "辛さと熱さがマッチする。当店1番辛いラーメン",
        price: 1500,
        category: "ramen",
        spicyLevel: 5,
        allergens: ["小麦", "卵", "大豆", "豚肉"]
    },
    {
        id: 2,
        name: "油ラーメン",
        description: "創業当初から愛されている一杯「油ラーメン」",
        price: 1200,
        category: "ramen",
        spicyLevel: 1,
        allergens: ["小麦", "卵", "大豆", "豚肉"]
    },
    {
        id: 3,
        name: "炙り油ラーメン",
        description: "油の風味が感じられる１杯",
        price: 1700,
        category: "ramen",
        spicyLevel: 2,
        allergens: ["小麦", "卵", "大豆", "豚肉"]
    },
    {
        id: 4,
        name: "普通のラーメン",
        description: "お手頃価格！人気商品",
        price: 300,
        category: "ramen",
        spicyLevel: 0,
        allergens: ["小麦", "卵", "大豆"]
    },
    {
        id: 5,
        name: "牛脂ラーメン",
        description: "特に牛脂をふんだんに使った１杯",
        price: 4000,
        category: "special",
        spicyLevel: 3,
        allergens: ["小麦", "卵", "大豆", "牛肉"]
    },
    {
        id: 6,
        name: "塩油ラーメン",
        description: "塩と油がベストマッチ！",
        price: 1100,
        category: "ramen",
        spicyLevel: 1,
        allergens: ["小麦", "卵", "大豆", "豚肉"]
    },
    {
        id: 7,
        name: "塩油ラーメン",
        description: "塩が油とベストマッチ！",
        price: 1300,
        category: "ramen",
        spicyLevel: 1,
        allergens: ["小麦", "卵", "大豆", "豚肉"]
    },
    {
        id: 8,
        name: "油チャーハン",
        description: "油たっぷりで炒めたチャーハン！うまうま",
        price: 800,
        category: "rice",
        spicyLevel: 1,
        allergens: ["卵", "大豆", "豚肉"]
    },
    {
        id: 9,
        name: "特盛油・油・油ラーメン",
        description: "時間制限1時間! 時間内に食べきることが出来れば食事無料＋牛脂食べ放題、時間内に食べきることが出来なければお食事代として100万円をお支払いください",
        price: 999999,
        category: "special",
        spicyLevel: 4,
        allergens: ["小麦", "卵", "大豆", "豚肉", "牛肉"]
    }
];

// ページ読み込み時の処理
document.addEventListener('DOMContentLoaded', function() {
    console.log('ページが読み込まれました');
    
    // インデックスページのメニュー表示
    if (document.getElementById('menu-container')) {
        displayMenuItems(menuItems);
        setupMenuFilter();
    }
    
    // メニューページの詳細表示
    if (document.getElementById('menu-full-container')) {
        displayFullMenu(fullMenuItems);
    }
    
    // お問い合わせフォームの設定
    if (document.getElementById('contactForm')) {
        setupFormValidation();
    }
    
    // スムーススクロールの設定
    setupSmoothScroll();
    
    // ヘッダーのスクロール効果
    setupHeaderScroll();
    
    // スクロールアニメーション
    addScrollAnimation();
    
    console.log('初期化が完了しました');
});

// メニュー表示関数（配列からコンテンツを自動生成）
function displayMenuItems(items) {
    const menuContainer = document.getElementById('menu-container');
    if (!menuContainer) return;
    
    menuContainer.innerHTML = '';
    
    items.forEach(item => {
        const menuCard = createMenuCard(item);
        menuContainer.appendChild(menuCard);
    });
    
    console.log(`${items.length}個のメニューを表示しました`);
}

// メニューカード作成関数
function createMenuCard(item) {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.setAttribute('data-category', item.category);
    
    // 画像ファイル名を定義（メニューIDに応じて）
    const imageFiles = {
        1: 'gekikara-ramen.jpg',
        2: 'oil-ramen.jpg',
        3: 'aburi-ramen.jpg',
        4: 'chahann.jpg',
        5: 'beef-fat-ramen.jpg',
        6: 'solt-oil-ramen.jpg'
    };
    
    card.innerHTML = `
        <div class="menu-image">
            <img src="img/${imageFiles[item.id]}" alt="${item.name}の画像" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="image-fallback" style="display: none; height: 100%; align-items: center; justify-content: center; background: linear-gradient(45deg, #ff6b35, #ffa500); color: white; font-weight: bold; font-size: 1.1rem;">
                ${item.name}の画像
            </div>
        </div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="price">¥${item.price.toLocaleString()}</div>
    `;
    
    // クリックイベントを追加（動的な画面変化）
    card.addEventListener('click', function() {
        showMenuDetail(item);
    });
    
    return card;
}

// メニュー詳細表示（動的な画面変化）
function showMenuDetail(item) {
    const existingModal = document.getElementById('menu-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.id = 'menu-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 15px; max-width: 500px; width: 90%; text-align: center; transform: scale(0.8); transition: transform 0.3s ease;">
            <h2 style="color: #e60012; margin-bottom: 15px;">${item.name}</h2>
            <p style="margin-bottom: 20px; line-height: 1.6;">${item.description}</p>
            <div style="font-size: 1.5rem; font-weight: bold; color: #e60012; margin-bottom: 20px;">
                価格: ¥${item.price.toLocaleString()}
            </div>
            <button onclick="closeMenuModal()" style="background: #e60012; color: white; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer; font-weight: bold;">
                閉じる
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // アニメーション効果
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.querySelector('div').style.transform = 'scale(1)';
    }, 10);
    
    console.log('メニュー詳細を表示:', item.name);
}

// モーダルを閉じる関数
function closeMenuModal() {
    const modal = document.getElementById('menu-modal');
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// スクロールボタンの処理
function scrollToNext() {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        aboutSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
    console.log('スクロールボタンがクリックされました');
}

// スムーススクロールの設定
function setupSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                console.log('スムーススクロール:', targetId);
            }
        });
    });
}

// ヘッダーのスクロール効果
function setupHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#fff';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
}

// フルメニュー表示関数（メニューページ用）
function displayFullMenu(items) {
    const container = document.getElementById('menu-full-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    items.forEach(item => {
        const menuCard = createFullMenuCard(item);
        container.appendChild(menuCard);
    });
    
    console.log(`${items.length}個のメニューを表示しました`);
}

// 詳細メニューカード作成
function createFullMenuCard(item) {
    const card = document.createElement('div');
    card.className = 'menu-card-detailed';
    card.setAttribute('data-category', item.category);
    
    const spicyStars = '🌶️'.repeat(item.spicyLevel);
    const priceDisplay = item.price === 999999 ? '挑戦料金' : `¥${item.price.toLocaleString()}`;
    
    card.innerHTML = `
        <div class="menu-content">
            <h3>${item.name}</h3>
            <div class="spicy-level">辛さ: ${spicyStars || '普通'}</div>
            <p>${item.description}</p>
            <div class="allergen-info-card">
                <strong>アレルギー:</strong> ${item.allergens.join(', ')}
            </div>
            <div class="price-detailed">${priceDisplay}</div>
        </div>
    `;
    
    // ホバー効果
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    return card;
}

// フォームバリデーション設定
function setupFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    // リアルタイムバリデーション
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

// フィールドバリデーション
function validateField(field) {
    const value = field.value?.trim() || '';
    let isValid = true;
    let errorMessage = '';

    // 必須チェック
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'この項目は必須です';
    }

    // メールアドレスチェック
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = '有効なメールアドレスを入力してください';
        }
    }

    // 電話番号チェック
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\d\-\(\)\s]+$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = '有効な電話番号を入力してください';
        }
    }

    // メッセージ長さチェック
    if (field.name === 'message' && value && value.length < 10) {
        isValid = false;
        errorMessage = 'メッセージは10文字以上で入力してください';
    }

    showFieldError(field, isValid, errorMessage);
    return isValid;
}

// フィールドエラー表示
function showFieldError(field, isValid, errorMessage) {
    const formGroup = field.closest('.form-group');
    if (!formGroup) return;
    
    let errorElement = formGroup.querySelector('.error-message');

    if (!isValid) {
        field.classList.add('error');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            formGroup.appendChild(errorElement);
        }
        errorElement.textContent = errorMessage;
    } else {
        field.classList.remove('error');
        if (errorElement) {
            errorElement.remove();
        }
    }
}

// フィールドエラークリア
function clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    if (!formGroup) return;
    
    const errorElement = formGroup.querySelector('.error-message');

    field.classList.remove('error');
    if (errorElement) {
        errorElement.remove();
    }
}

// フォーム送信処理
function submitForm(event) {
    event.preventDefault();
    console.log('フォーム送信開始');

    const form = event.target;
    const formData = new FormData(form);

    // 全フィールドをバリデーション
    const inputs = form.querySelectorAll('input, select, textarea');
    let isFormValid = true;

    inputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });

    // プライバシーポリシー同意チェック
    const privacyCheckbox = document.getElementById('privacy');
    if (!privacyCheckbox.checked) {
        isFormValid = false;
        showFieldError(privacyCheckbox, false, 'プライバシーポリシーに同意してください');
    }

    if (!isFormValid) {
        console.log('バリデーションエラーがあります');
        return;
    }

    // フォームデータを収集
    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        timestamp: new Date().toISOString()
    };

    console.log('送信データ:', contactData);

    // 送信ボタンを無効化
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = '送信中...';

    // 送信シミュレーション
    setTimeout(() => {
        showSuccessMessage();
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        console.log('フォーム送信完了');
    }, 2000);
}

// 成功メッセージ表示
function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
        successMessage.style.display = 'block';

        // 5秒後に非表示
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);

        // フォームの先頭にスクロール
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.scrollIntoView({
                behavior: 'smooth'
            });
        }
    }
}

// スクロールアニメーション
function addScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    });
    
    const animatedElements = document.querySelectorAll('.menu-card, .about-content, .shop-info');
    animatedElements.forEach(el => observer.observe(el));
}

// エラーハンドリング
window.addEventListener('error', function(e) {
    console.error('エラーが発生しました:', e.error);
});

// パフォーマンス測定
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log(`ページ読み込み時間: ${loadTime.toFixed(2)}ms`);
});

// ダークモード切り替え（チャレンジ項目）
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    
    const isDarkMode = document.body.classList.contains('dark-mode');
    console.log('ダークモード:', isDarkMode ? 'ON' : 'OFF');
}

// 表示/非表示切り替え（チャレンジ項目）
function toggleVisibility(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = element.style.display === 'none' ? 'block' : 'none';
        console.log('表示切り替え:', elementId);
    }
}