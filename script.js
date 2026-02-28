const PRICES = { hoodie: 45000, tee: 15000, joggers: 32000, shorts: 12000, vest: 25000, cap: 8500 };

const CONFIG = {
    PAY_KEY: 'pk_live_784c1eefbc4bd93de0dd13dd31ee2e2b033c2036',
    EMAIL_SERVICE: 'service_1x6x31p',
    EMAIL_TEMPLATE: 'template_vv9zvrl',
    EMAIL_PUBLIC: 'XOO-nwtedBT9T_nG8'
};

window.onload = () => {
    emailjs.init(CONFIG.EMAIL_PUBLIC);
    for (const key in PRICES) {
        const el = document.getElementById(`price-${key}`);
        if(el) el.innerText = `NGN ${PRICES[key].toLocaleString()}`;
    }
};

function toggleModal(id) { document.getElementById(id).classList.toggle('hidden'); }

function buy(itemKey) {
    const names = { hoodie: 'PROTOCOL HOODIE', tee: 'RESET TEE', joggers: 'CARGO ARMOR', shorts: 'FLOW SHORTS', vest: 'CORE VEST', cap: 'STEALTH CAP' };
    document.getElementById('product').value = names[itemKey];
    document.getElementById('amount').value = PRICES[itemKey];
    document.getElementById('amountDisplay').value = `TOTAL: NGN ${PRICES[itemKey].toLocaleString()}`;
    document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('vaultForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('mainPayBtn');
    btn.innerText = "INITIALIZING SECURE CHANNEL...";
    
    let handler = PaystackPop.setup({
        key: CONFIG.PAY_KEY,
        email: document.getElementById('email').value,
        amount: document.getElementById('amount').value * 100,
        currency: 'NGN',
        channels: ['card', 'bank', 'ussd', 'qr', 'mobile_money', 'bank_transfer'],
        callback: function(res) {
            document.getElementById('orderRefDisplay').innerText = `REF: #${res.reference}`;
            sendEmail(res.reference);
        },
        onClose: () => btn.innerText = "INITIALIZE ACQUISITION"
    });
    handler.openIframe();
});

function sendEmail(ref) {
    const params = {
        product_name: document.getElementById('product').value,
        size: document.getElementById('size').value,
        address: document.getElementById('address').value,
        email: document.getElementById('email').value,
        reference: ref
    };
    emailjs.send(CONFIG.EMAIL_SERVICE, CONFIG.EMAIL_TEMPLATE, params).then(() => {
        toggleModal('successOverlay');
    });
}