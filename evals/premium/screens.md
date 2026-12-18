# Premium evaluation: five test screens

The same five screens are generated with the skill each time the skill changes, rendered, and scored with the premium pass of `src/skills/flow/review.md`. The scores go into `scores.json` through `record.ts`, so one version of the skill can be compared with the next.

Each screen is given to a fresh session as the sentence below and nothing else. The session follows `SKILL.md` in an empty sandbox, as an install test does. The brief never names a rule, a card or a pattern.

| Screen | Request |
|---|---|
| paywall | A subscription screen for a habit-tracking app with a weekly, a monthly and a yearly plan and a seven day trial. |
| onboarding | A first run for a running app that has to learn the person's goal and level before the first run. |
| home | The home of a personal finance app that is opened many times a day to check the balance. |
| list | A list of saved recipes with search, a photo each, and a cooking time. |
| settings | The settings of a notes app: appearance, sync, notifications, account and export. |

## Scoring

Render each screen at the reference size, set it beside three cards of its kind from `src/skills/references/` where a file exists (paywall, onboarding, home), or beside the project's own screens where none does (list, settings). Score the four axes from 1 to 5 as the premium pass defines them: `first_look`, `finish`, `identity`, `desire`. Never score a screen the session that built it graded.

```sh
yarn -s tsx evals/premium/record.ts --skill sha256:<hash from .trunative/skill.lock> --scores '{"paywall":[4,4,3,4],"onboarding":[4,3,3,4],"home":[4,4,4,4],"list":[3,3,3,3],"settings":[3,4,3,3]}'
```

Each array is `[first_look, finish, identity, desire]`. A screen that was not generated is left out and the run says so.
