# 4d-tools

Small JavaScript helpers for Malaysia and Singapore 4D: number permutations, fixed payouts and odds. No dependencies.

Made by [4DLion](https://4dlion.com), an independent 4D results site in English, Malay and Chinese.

## Use

Copy `index.js` into your project. It is a plain ES module.

```js
import { expectedWinningPositions, payout, permutations } from "./index.js";

permutations("1122");
// ["1122", "1212", "1221", "2112", "2121", "2211"]

payout({ region: "malaysia", bet: "big", prize: "first", stake: 2 });
// 5000

expectedWinningPositions("big");
// 0.0023
```

Numbers are strings, so `"0123"` keeps its leading zero.

## Permutations

| Pattern | Example | Unique permutations |
| --- | --- | --- |
| All digits different | 1234 | 24 |
| One pair | 1123 | 12 |
| Two pairs | 1122 | 6 |
| Three the same | 1112 | 4 |
| Four the same | 7777 | 1 |

## Payouts per 1 unit staked

| Prize | Malaysia Big | Malaysia Small | Singapore Big | Singapore Small |
| --- | --- | --- | --- | --- |
| 1st | RM 2,500 | RM 3,500 | S$ 2,000 | S$ 3,000 |
| 2nd | RM 1,000 | RM 2,000 | S$ 1,000 | S$ 2,000 |
| 3rd | RM 500 | RM 1,000 | S$ 490 | S$ 800 |
| Special / Starter | RM 180 | - | S$ 250 | - |
| Consolation | RM 60 | - | S$ 60 | - |

These are reference rates for straight bets. Permutation bets such as iBox and iBet pay less, and operators can change their rates. Check the operator's official prize table before relying on a figure.

## Odds

A draw has 23 winning positions out of 10,000 possible numbers. A Big bet covers all 23 and a Small bet covers the top 3. `expectedWinningPositions` returns the average number of positions one straight bet hits per draw. Past results do not change the odds of the next draw.

## Test

```sh
node --test
```

## Disclaimer

Not affiliated with any lottery operator. For information only. Please play responsibly and follow the laws where you live.

## License

[MIT](LICENSE)
