document.addEventListener('DOMContentLoaded', function() {
    const chatToggle = document.getElementById('chatToggle');
    const chatTriggerNav = document.getElementById('chatTriggerNav');
    const chatWindow = document.getElementById('chatWindow');
    const chatClose = document.getElementById('chatClose');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const quickReplies = document.getElementById('quickReplies');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    // Chat knowledge base
    const knowledgeBase = [
        {
            keywords: ['سلام', 'درود', 'خوبی', 'سلامتی', 'hi', 'hello', 'hey'],
            response: 'سلام! 🌸 خوشحالم که به پناهگاه مهرورزی سر زدید. چطور می‌توانم کمکتان کنم؟'
        },
        {
            keywords: ['آدرس', 'کجاست', 'لوکیشن', 'موقعیت', 'اسدآباد', 'یوسف آباد', 'یوسف‌آباد', 'همدان'],
            response: '📍 آدرس پناهگاه: همدان، شهرستان اسدآباد، دوراهی یوسف‌آباد. می‌توانید با شماره 09187498674 هماهنگ کنید تا راهنمایی شوید.'
        },
        {
            keywords: ['تماس', 'شماره', 'تلفن', 'phone', 'موبایل', '09187498674', '09046303493'],
            response: '📞 شماره تماس پناهگاه:<br>• 09187498674<br>• 09046303493<br>می‌توانید از طریق واتساپ، اینستاگرام، روبیکا و بله هم با ما در ارتباط باشید.'
        },
        {
            keywords: ['مدیریت', 'مسئول', 'نیابتی', 'خانم زهرا', 'سرپرست', 'مدیر'],
            response: '👩‍💼 مدیریت پناهگاه بر عهده خانم زهرا نیابتی است. ایشان با دلسوزی و عشق فراوان، سال‌هاست که زندگی سگ‌های بی‌پناه، خیابانی و معلول را نجات می‌دهند.'
        },
        {
            keywords: ['خدمات', 'کار', 'فعالیت', 'چیکار', 'انجام', 'سرویس', 'نگهداری', 'درمان', 'واکسن'],
            response: '🐾 خدمات پناهگاه:<br>• نجات سگ‌های خیابانی، آسیب‌دیده و تصادفی<br>• درمان، واکسیناسیون و جراحی<br>• نگهداری شبانه‌روزی سگ‌های معلول و پیر<br>• تأمین غذا و سرپناه امن<br>• ساماندهی سگ‌هایی که صاحبانشان نمی‌توانند نگهداری کنند<br>• فرهنگ‌سازی برای احترام به حیوانات'
        },
        {
            keywords: ['کمک', 'حمایت', 'هزینه', 'پول', 'واریز', 'حساب', 'کارت', 'بانک', '5894631565448982', 'گلزار'],
            response: '💰 شماره حساب کمک‌های مردمی:<br>• 5894631565448982<br>• به نام: کوکب گلزارخرسند<br>هر مبلغی که کمک کنید، صرف غذا، دارو، واکسن و نگهداری سگ‌ها می‌شود. با تشکر فراوان از مهربانی شما.'
        },
        {
            keywords: ['اینستاگرام', 'واتساپ', 'روبیکا', 'بله', 'شبکه', 'social', 'اینستا', 'whatsapp'],
            response: '📱 راه‌های ارتباطی:<br>• واتساپ: با کلیک روی دکمه واتساپ در بخش تماس<br>• اینستاگرام: از طریق جستجوی شماره تماس<br>• روبیکا و بله: دکمه‌های مربوطه در سایت فعال است<br>شماره‌ها: 09187498674 و 09046303493'
        },
        {
            keywords: ['سگ', 'معمول', 'خیابانی', 'بی صاحب', 'صاحب', 'معتول', 'تصادفی', 'بیمار', 'توله'],
            response: '🐶 در <strong>پناهگاه مهرورزی</strong> انواع سگ‌ها نگهداری می‌شوند: سگ‌های خیابانی، بی‌صاحب، آسیب‌دیده، معلول، بیمار، پیر و حتی سگ‌هایی که صاحبانشان توانایی نگهداری ندارند. همه آن‌ها عزیزند و شایسته عشق هستند.'
        },
        {
            keywords: ['طراح', 'سایت', 'geeky', 'geeky.ir', 'عطائی', '09131590395', 'توسعه', 'برنامه نویس'],
            response: '🎨 طراحی و توسعه سایت توسط:<br>• <a href="http://geeky.ir" target="_blank">geeky.ir</a><br>• عطائی<br>• شماره تماس: 09131590395<br>برای سفارش طراحی سایت می‌توانید با ایشان تماس بگیرید.'
        },
        {
            keywords: ['ساعت', 'باز', 'کاری', 'زمان', 'چه موقع', 'وقت'],
            response: '⏰ پناهگاه به صورت شبانه‌روزی فعالیت می‌کند. برای بازدید حضوری، لطفاً قبل از مراجعه با شماره 09187498674 هماهنگ کنید.'
        },
        {
            keywords: ['داوطلب', 'همکاری', 'کمک دستی', 'کمک فیزیکی', 'نیرو', 'کار داوطلب'],
            response: '🙋 برای همکاری و داوطلبی در پناهگاه، لطفاً با شماره 09187498674 تماس بگیرید. حضور افراد دلسوز و مسئولیت‌پذیر همیشه مورد استقبال است.'
        },
        {
            keywords: ['سپاس', 'ممنون', 'تشکر', 'خداحافظ', 'بای', 'goodbye', 'bye', 'خدا حافظ'],
            response: '🌹 ممنون از محبت شما! امیدوارم بتوانیم با کمک شما، زندگی سگ‌های بیشتری را نجات دهیم. خدانگهدار.'
        }
    ];

    // Toggle chat window
    function openChat() {
        chatWindow.classList.add('active');
        setTimeout(() => chatInput.focus(), 300);
    }

    function closeChat() {
        chatWindow.classList.remove('active');
    }

    if (chatToggle) chatToggle.addEventListener('click', openChat);
    if (chatTriggerNav) {
        chatTriggerNav.addEventListener('click', function(e) {
            e.preventDefault();
            openChat();
        });
    }
    if (chatClose) chatClose.addEventListener('click', closeChat);

    // Close chat when clicking outside
    document.addEventListener('click', function(e) {
        if (chatWindow && chatWindow.classList.contains('active')) {
            if (!chatWindow.contains(e.target) && e.target !== chatToggle) {
                closeChat();
            }
        }
    });

    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        messageDiv.innerHTML = `<div class="message-content"><p>${text}</p></div>`;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return messageDiv;
    }

    // Show typing indicator
    function showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot typing-indicator';
        typingDiv.innerHTML = `
            <div class="message-content">
                <p><i class="fas fa-circle" style="font-size: 8px; margin: 0 2px; animation: bounce 1s infinite;"></i>
                <i class="fas fa-circle" style="font-size: 8px; margin: 0 2px; animation: bounce 1s infinite 0.2s;"></i>
                <i class="fas fa-circle" style="font-size: 8px; margin: 0 2px; animation: bounce 1s infinite 0.4s;"></i></p>
            </div>
        `;
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return typingDiv;
    }

    // Remove typing indicator
    function removeTyping(typingElement) {
        if (typingElement && typingElement.parentNode) {
            typingElement.parentNode.removeChild(typingElement);
        }
    }

    // Find best response
    function findResponse(input) {
        const lowerInput = input.toLowerCase().trim();
        
        // Check for exact matches first
        for (const item of knowledgeBase) {
            for (const keyword of item.keywords) {
                if (lowerInput.includes(keyword.toLowerCase())) {
                    return item.response;
                }
            }
        }
        
        // Default response
        return 'متوجه شدم! 🐾 برای اطلاعات بیشتر می‌توانید از دکمه‌های سریع زیر استفاده کنید یا با شماره 09187498674 تماس بگیرید. چه سوالی دارید؟';
    }

    // Send message
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        addMessage(message, 'user');
        chatInput.value = '';

        // Show typing and then response
        const typing = showTyping();
        setTimeout(() => {
            removeTyping(typing);
            const response = findResponse(message);
            addMessage(response, 'bot');
            
            // Ensure quick replies stay visible
            if (!chatMessages.contains(quickReplies)) {
                chatMessages.appendChild(quickReplies);
            }
        }, 1000 + Math.random() * 500);
    }

    // Quick replies
    if (quickReplies) {
        quickReplies.addEventListener('click', function(e) {
            if (e.target.classList.contains('quick-reply')) {
                const question = e.target.getAttribute('data-question');
                chatInput.value = question;
                sendMessage();
            }
        });
    }

    if (chatSend) chatSend.addEventListener('click', sendMessage);
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Auto-open chat after 10 seconds on first visit
    if (!localStorage.getItem('chatOpened')) {
        setTimeout(() => {
            if (chatWindow) chatWindow.classList.add('active');
            localStorage.setItem('chatOpened', 'true');
        }, 10000);
    }

    // Toast notification helper
    function showToast(message) {
        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.classList.add('active');
            setTimeout(() => {
                toast.classList.remove('active');
            }, 3000);
        }
    }

    // Add chat-specific styles
    const chatStyles = document.createElement('style');
    chatStyles.textContent = `
        .typing-indicator .message-content {
            background: var(--white) !important;
            min-width: 60px;
        }
        .quick-replies {
            margin-bottom: 15px;
        }
        .message-content a {
            color: var(--primary);
            text-decoration: underline;
            font-weight: 700;
        }
        .message.bot .message-content p {
            color: var(--dark);
        }
    `;
    document.head.appendChild(chatStyles);
});
