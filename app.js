// 1. Dito nakalagay lahat ng Spiels mo
const SPIEL_DATA = {
    "EZVIP": { upsell: "👋 Hello and Welcome to EZVIP, Let the Fun Begin!\n\n💰 Get up to 188P for FREE, every time you invite a friend! 👫✨\n🎁 Log in Daily and enjoy FREE rewards up to P888!! 🎁\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://ezvipphi.com/home\n🌈 https://ezvipphi.com/telegram", ending: "💛🩷 Thank you so much for your time and for speaking with us 🩷💛\n\nPlease don’t hesitate to reach out if you have any further questions.\n\nWe’re always here to help you.\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://ezvipphi.com/home\n🌈 https://ezvipphi.com/telegram" },
    "WTFWIN": { upsell: "👋 Hello and Welcome to WTFWIN, Let the Fun Begin!\n\n💰 Get up to 188P for FREE, every time you invite a friend! 👫✨\n🎁 Log in Daily and enjoy FREE rewards up to P888!! 🎁\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://wtfwinphi.com/home\n🌈 https://wtfwinphi.com/telegram", ending: "💛🩷 Thank you so much for your time and for speaking with us 🩷💛\n\nPlease don’t hesitate to reach out if you have any further questions.\n\nWe’re always here to help you.\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://wtfwinphi.com/home\n🌈 https://wtfwinphi.com/telegram" },
    "PHWINWIN": { upsell: "👋 Hello and Welcome to PHWINWIN, Let the Fun Begin!\n\n💰 Get up to 188P for FREE, every time you invite a friend! 👫✨\n🎁 Log in Daily and enjoy FREE rewards up to P888!! 🎁\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 http://phwinwinv1.com/home\n🌈 https://phiwinwin.com/telegram", ending: "💛🩷 Thank you so much for your time and for speaking with us 🩷💛\n\nPlease don’t hesitate to reach out if you have any further questions.\n\nWe’re always here to help you.\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 http://phwinwinv1.com/home\n🌈 https://phiwinwin.com/telegram" },
    "WOWWINPH": { upsell: "👋 Hello and Welcome to WOWWINPH, Let the Fun Begin!\n\n💰 Get up to 188P for FREE, every time you invite a friend! 👫✨\n🎁 Log in Daily and enjoy FREE rewards up to P888!! 🎁\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://wowwinphi.com/home\n🌈 https://wowwinphi.com/telegram", ending: "💛🩷 Thank you so much for your time and for speaking with us 🩷💛\n\nPlease don’t hesitate to reach out if you have any further questions.\n\nWe’re always here to help you.\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://wowwinphi.com/home\n🌈 https://wowwinphi.com/telegram" },
    "TOPPH": { upsell: "👋 Hello and Welcome to TOPPH, Let the Fun Begin!\n\n💰 Get up to 188P for FREE, every time you invite a friend! 👫✨\n🎁 Log in Daily and enjoy FREE rewards up to P888!! 🎁\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://topphii.com/home\n🌈 https://topphii.com/telegram", ending: "💛🩷 Thank you so much for your time and for speaking with us 🩷💛\n\nPlease don’t hesitate to reach out if you have any further questions.\n\nWe’re always here to help you.\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://topphii.com/home\n🌈 https://topphii.com/telegram" },
    "GEMPH": { upsell: "👋 Hello and Welcome to GEMPH, Let the Fun Begin!\n\n💰 Get up to 188P for FREE, every time you invite a friend! 👫✨\n🎁 Log in Daily and enjoy FREE rewards up to P888!! 🎁\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://gemphii.com/home\n🌈 https://gemphii.com/telegram", ending: "💛🩷 Thank you so much for your time and for speaking with us 🩷💛\n\nPlease don’t hesitate to reach out if you have any further questions.\n\nWe’re always here to help you.\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://gemphii.com/home\n🌈 https://gemphii.com/telegram" },
    "POPWIN": { upsell: "👋 Hello and Welcome to POPWIN, Let the Fun Begin!\n\n💰 Get up to 188P for FREE, every time you invite a friend! 👫✨\n🎁 Log in Daily and enjoy FREE rewards up to P888!! 🎁\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://popwinphi.com/home\n🌈 https://popwinphi.com/telegram", ending: "💛🩷 Thank you so much for your time and for speaking with us 🩷💛\n\nPlease don’t hesitate to reach out if you have any further questions.\n\nWe’re always here to help you.\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://popwinphi.com/home\n🌈 https://popwinphi.com/telegram" },
    "WINLUCK": { upsell: "👋 Hello and Welcome to WINLUCK, Let the Fun Begin!\n\n💰 Get up to 188P for FREE, every time you invite a friend! 👫✨\n🎁 Log in Daily and enjoy FREE rewards up to P888!! 🎁\n\n🔒 Please save our reserved domain\n🌈 https://winluckphi.com/home\n🌈 https://winluckphi.com/telegram", ending: "💛🩷 Thank you so much for your time and for speaking with us 🩷💛\n\nPlease don’t hesitate to reach out if you have any further questions.\n\nWe’re always here to help you.\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://winluckphi.com/home\n🌈 https://winluckphi.com/telegram" },
    "JETPH": { upsell: "👋 Hello and Welcome to JETPH, Let the Fun Begin!\n\n💰 Get up to 188P for FREE, every time you invite a friend! 👫✨\n🎁 Log in Daily and enjoy FREE rewards up to P888!! 🎁\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://jetphii.com/home\n🌈 https://jetphii.com/telegram", ending: "💛🩷 Thank you so much for your time and for speaking with us 🩷💛\n\nPlease don’t hesitate to reach out if you have any further questions.\n\nWe’re always here to help you.\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://jetphii.com/home\n🌈 https://jetphii.com/telegram" },
    "TOPWINPH": { upsell: "👋 Hello and Welcome to TOPWINPH, Let the Fun Begin!\n\n💰 Get up to 188P for FREE, every time you invite a friend! 👫✨\n🎁 Log in Daily and enjoy FREE rewards up to P888!! 🎁\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://topwinphi.com/home\n🌈 https://topwinphi.com/telegram", ending: "💛🩷 Thank you so much for your time and for speaking with us 🩷💛\n\nPlease don’t hesitate to reach out if you have any further questions or concerns.\n\nWe’re always here to help you.\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://topwinphi.com/home\n🌈 https://topwinphi.com/telegram" },
    "POPPH": { upsell: "👋 Hello and Welcome to POPPH, Let the Fun Begin!\n\n💰 Get up to 188P for FREE, every time you invite a friend! 👫✨\n🎁 Log in Daily and enjoy FREE rewards up to P888!! 🎁\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://popphi.com/home\n🌈 https://popphi.com/telegram", ending: "💛🩷 Thank you so much for your time and for speaking with us 🩷💛\n\nPlease don’t hesitate to reach out if you have any further questions.\n\nWe’re always here to help you.\n\n🔒 Access anytime via our official site & telegram bot:\n🌈 https://popphi.com/home\n🌈 https://popphi.com/telegram" }
};

// 2. I-render ang grid sa screen
const grid = document.getElementById('hub-grid');
Object.keys(SPIEL_DATA).forEach(brand => {
    grid.innerHTML += `
        <div class="pro-card p-5 rounded-2xl flex flex-col justify-between">
            <div>
                <div class="flex items-center gap-2 mb-4">
                    <i data-lucide="building" class="w-4 h-4 text-brand/70"></i>
                    <p class="font-bold text-white text-base tracking-tight">${brand}</p>
                </div>
            </div>
            <div class="flex gap-2.5 mt-auto">
                <button onclick="copy('${brand}', 'upsell')" class="flex-1 flex items-center justify-center gap-2 bg-brand text-white font-semibold text-xs py-2.5 rounded-xl hover:bg-brand-hover transition-colors shadow-md">
                    <i data-lucide="megaphone" class="w-3.5 h-3.5"></i> UB
                </button>
                <button onclick="copy('${brand}', 'ending')" class="flex-1 flex items-center justify-center gap-2 bg-slate-700 text-white font-semibold text-xs py-2.5 rounded-xl hover:bg-slate-600 transition-colors">
                    <i data-lucide="heart" class="w-3.5 h-3.5"></i> CE
                </button>
            </div>
        </div>
    `;
});

// 3. Copy function (Magic!)
function copy(brand, type) {
    navigator.clipboard.writeText(SPIEL_DATA[brand][type]);
    console.log(`${brand} ${type} copied.`);
    const btn = event.currentTarget;
    const originalHtml = btn.innerHTML;
    
    // Aesthetic feedback
    btn.innerHTML = `<i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400"></i> COPIED!`;
    btn.classList.add('bg-emerald-900', 'text-emerald-300');
    btn.classList.remove('bg-brand', 'bg-slate-700');
    lucide.createIcons();
    
    setTimeout(() => {
        btn.innerHTML = originalHtml;
        btn.classList.remove('bg-emerald-900', 'text-emerald-300');
        btn.classList.add(type === 'upsell' ? 'bg-brand' : 'bg-slate-700');
        lucide.createIcons();
    }, 800);
}

// Init icons
lucide.createIcons();