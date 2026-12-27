const one = BigInt(1);
const hundred = BigInt(100);

// Keep decimal inputs as fractions until the final rounding to paise.
function fraction(value: number) {
  const [digits, exponent = "0"] = String(value).split("e");
  const places = (digits.split(".")[1]?.length ?? 0) - Number(exponent);
  return [
    BigInt(digits.replace(".", "") + "0".repeat(Math.max(0, -places))),
    BigInt("1" + "0".repeat(Math.max(0, places))),
  ];
}

function round(numerator: bigint, denominator: bigint) {
  return (numerator + denominator / BigInt(2)) / denominator;
}

export function calculate(
  mode: number,
  amount: number,
  rate: number,
  months: number,
) {
  const [a, scale] = fraction(amount);
  const principal = round(a * hundred, scale);
  const [r, base] = fraction(rate);
  const d = base * BigInt(1200);
  const n = BigInt(months);
  let interest: bigint;
  let emi = BigInt(0);
  if (mode === 0) {
    // EMI = P * i * (1+i)^n / ((1+i)^n - 1).
    let top = one,
      bottom = one;
    for (let i = 0; i < months && r; i++) {
      top *= d + r;
      bottom *= d;
    }
    const numerator = r ? principal * r * top : principal;
    const denominator = r ? d * (top - bottom) : n;
    emi = round(numerator, denominator);
    interest = round(numerator * n, denominator) - principal;
  } else if (mode === 1) {
    let top = one,
      bottom = one;
    for (let left = months; left > 0; left -= 3) {
      top *= d + r * BigInt(Math.min(3, left));
      bottom *= d;
    }
    interest = round(principal * (top - bottom), bottom);
  } else {
    interest = round(principal * r * n, d);
  }
  return {
    principal: Number(principal) / 100,
    emi: Number(emi) / 100,
    interest: Number(interest) / 100,
    total: Number(principal + interest) / 100,
  };
}
