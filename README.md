# HabitChamp AI

**An AI coach that helps teams build habits that last.**
A student prototype for the 2027 Presidential SI Challenge (Middle School, Standard Track).

Most habit apps only track **whether** you did your habit. HabitChamp AI also asks **why** you missed it: you forgot, you were too busy, it was too hard, or it got boring. The AI coach suggests a fix that matches the reason, and it learns which fixes really work for **each person**.

## Try it
**Live demo:** https://thinkinglink.github.io/habitchamp-ai/

Tap **"Try a sample family"** to see the app with 13 days of example data.
Use the settings button → **Next day** to act out several days in a row.

## Features
| Feature | What it does |
|---|---|
| Daily check-in | "I did it!" or "I missed it", then one tap to say why |
| AI Coach | Suggests a fix that matches your reason and explains why it chose it |
| Learning AI | A multi-armed bandit (a type of reinforcement learning) learns which fix works best for you |
| Adaptive goals | Level up after 3 days in a row; "Make it tiny" if a habit is too hard |
| AI Pattern Finder | Finds patterns, like your top reason or your hardest day |
| AI Forecast | Predicts your chance of reaching 5 days this week |
| Team play | Weekly team challenge, 8 badges, safe cheers. Points reward showing up and improving, never the most minutes |
| Champ buddies | Your own cartoon buddy (8 round body shapes in a soft, squishy style, 16 hats, capes, wings, patterns, 32 colors) |
| AI Avatar Maker | Type a description, or a character and where it's from ("Pikachu from Pokemon"). It looks the character up on Fandom wikis or Wikipedia, reads how it looks, finds the picture's main colors with k-means clustering, and draws a buddy in our own style |
| Home space | Your buddy's home: cozy room, ball court, playground, spaceship, or a custom place you describe in words |
| Rewards | A surprise item that matches your theme for every badge and every 5 done days |
| Friends | Share your profile code. Add a friend's code to visit their buddy and home space (look only) |

## How the AI learns
1. For each person and each miss reason, the AI keeps a scoreboard: how many times each fix was tried, and how many times the next check-in was a success.
2. Usually it picks the fix with the best score, (wins + 1) ÷ (tries + 2), so an untested fix starts at 50%.
3. 1 out of 5 times, it tests a different fix, so it can discover a better one.
4. New members borrow their team's results at half weight until they have their own data.

| Reason | Fixes |
|---|---|
| Forgot | Link it · Set a reminder · Buddy check |
| Too busy | Move the time · Make it tiny · Split it in two |
| Too hard | Make it tiny · Just start · Split it in two |
| Boring | Switch it up · Reward after · Do it together |

## Testing the AI
`tests/ai-simulation.js` runs the app's real AI code on 300 simulated students for 8 weeks:

| After a miss, the next day… | Success rate |
|---|---|
| No fix (regular tracker) | 45.9% |
| Random fix | 54.1% |
| **HabitChamp AI coach** | **60.5%** |

The AI picked each student's best fix 38% of the time in week 1 and 59% by week 8 (random guessing = 33%). These numbers come from a simulation, not from real users.

```bash
node tests/ai-simulation.js
```
(Requires Node.js and Playwright.)

## Design
Soft, colourful "image cards": every category has its own gentle colour family and a soft 3D illustration drawn in code (no emoji, no image files), on a sky-blue background with frosted-glass cards.

## Privacy and safety
- All data stays in your browser on your device. There are no accounts, no server, no ads, and no tracking.
- The only thing that goes online is the words typed into the AI Avatar Maker, sent to Fandom and Wikipedia when you tap "Design it". The app warns you never to type personal info, and it blocks mean or unsafe words.
- The buddy uses a character's colors and features only. The app never shows or saves the character's picture, and weapons are left out.
- A profile code holds only a nickname, a buddy and a home space. It never holds habits, miss reasons or points. You share it by hand with friends you know.
- Use a nickname. Cheers come from a safe preset list, and there is no open chat.
- Miss reasons stay private. Nobody loses points for missing a day.
- Settings → **Erase all** deletes everything.

## Credits
Built by a team of 6th graders, with Claude (Anthropic) as an AI coding assistant.
