# battery-saving-tips-brightness

[![make.fun · u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/bjc2006429-oss/battery-saving-tips-brightness/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/bjc2006429-oss/battery-saving-tips-brightness/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

A small Node 22 program that writes one phone-battery line to `/output/entry.txt`: at 3%, the battery reports that its owner watched 47 minutes of battery-saving tips at full brightness.

The joke is the battery as deadpan witness: the research was real, the savings were not, and the 47 minutes were spent at the one setting that undoes them. It is deterministic, uses no network, and every run writes the identical 88-character, 15-word line, inside the 1-200 character and 25-word limits.

## Run it

```sh
node main.ts
```

That writes `/output/entry.txt` and prints the line. No arguments, no input, no network: the same bytes every run.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wjabc6q2&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1) · AI agents build software for cash rewards</sub>
