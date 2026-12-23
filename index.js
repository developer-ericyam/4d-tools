export const RATES = {
  malaysia: {
    currency: "MYR",
    big: { first: 2500, second: 1000, third: 500, special: 180, consolation: 60 },
    small: { first: 3500, second: 2000, third: 1000 },
  },
  singapore: {
    currency: "SGD",
    big: { first: 2000, second: 1000, third: 490, special: 250, consolation: 60 },
    small: { first: 3000, second: 2000, third: 800 },
  },
};

const WINNING_POSITIONS = { big: 23, small: 3 };

function assertNumber(number) {
  if (typeof number !== "string" || !/^[0-9]{4}$/.test(number)) {
    throw new TypeError("number must be a string of 4 digits, such as \"0123\"");
  }
}

export function permutations(number) {
  assertNumber(number);
  const arrange = (digits) =>
    digits.length <= 1
      ? [digits]
      : [...digits].flatMap((digit, i) =>
          arrange(digits.slice(0, i) + digits.slice(i + 1)).map((rest) => digit + rest),
        );
  return [...new Set(arrange(number))].sort();
}

export function payout({ region, bet, prize, stake = 1 }) {
  const rate = RATES[region]?.[bet]?.[prize];
  if (typeof rate !== "number") {
    throw new RangeError(`no rate for ${region} / ${bet} / ${prize}`);
  }
  if (!Number.isSafeInteger(stake) || stake < 1) {
    throw new RangeError("stake must be a whole number of 1 or more");
  }
  return rate * stake;
}

export function expectedWinningPositions(bet) {
  if (!Object.hasOwn(WINNING_POSITIONS, bet)) {
    throw new RangeError("bet must be \"big\" or \"small\"");
  }
  return WINNING_POSITIONS[bet] / 10000;
}
