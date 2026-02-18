const FIXED_RATE = 1600;

const rateDisplay = document.getElementById('rateDisplay');
const converterForm = document.getElementById('converterForm');
const usdtAmountInput = document.getElementById('usdtAmount');
const conversionResult = document.getElementById('conversionResult');

rateDisplay.textContent = `₦${FIXED_RATE.toLocaleString()} per 1 USDT`;

converterForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const usdtValue = Number(usdtAmountInput.value);

  if (!Number.isFinite(usdtValue) || usdtValue < 0) {
    conversionResult.textContent = 'Please enter a valid non-negative USDT amount.';
    return;
  }

  const nairaValue = usdtValue * FIXED_RATE;

  conversionResult.textContent = `${usdtValue.toLocaleString()} USDT = ₦${nairaValue.toLocaleString()}`;
});
