# Free exercise database with pictures and animations

240 exercises for fitness apps: muscles, equipment, level and three short steps as JSON and CSV, with pictures of a man and a woman. 20 of them also move, as Lottie, SVG and WebP. You may use all of it in paid apps if you give credit.

<p><img src="svg/man/push-up.svg" width="150" alt="Push-up"><img src="svg/woman/dumbbell-curl.svg" width="150" alt="Dumbbell curl"><img src="svg/man/forward-lunge.svg" width="150" alt="Forward lunge"><img src="svg/woman/barbell-bench-press.svg" width="150" alt="Barbell bench press"><img src="svg/man/jumping-jack.svg" width="150" alt="Jumping jack"></p>

| | Free, all of this | [Full set](https://flatreps.plainback.workers.dev) |
|---|---|---|
| Data as JSON and CSV | 240 exercises | 240 exercises |
| Pictures, man and woman | 240 exercises | 240 exercises |
| Animations as Lottie and SVG, about 5.2 KB each, and as WebP | 20 exercises | 240 exercises |
| Credit line | needed | not needed |
| Price | free | from $49, once |

![All 240 exercises](overview.png)

## Get it

- `npm install github:flatreps/exercise-animations`
- or [download the ZIP](https://flatreps.plainback.workers.dev/free)
- or use single files by their address: `https://cdn.jsdelivr.net/gh/flatreps/exercise-animations@1.1.0/pictures/man/push-up-peak.png`

## Data and pictures

`exercises.json` has one record for each exercise. `exercises.csv` has the same for spreadsheets and no-code tools, with the web addresses of the pictures and of the 20 free animations.

```json
{
  "id": "push-up",
  "name": "Push-up",
  "group": "chest",
  "equipment": "none",
  "level": "beginner",
  "view": "side",
  "primaryMuscles": [
    "chest",
    "triceps"
  ],
  "secondaryMuscles": [
    "shoulders",
    "abs"
  ],
  "steps": [
    "Start in a straight line with your hands under your shoulders.",
    "Lower your chest almost to the floor.",
    "Push up and keep your body straight."
  ],
  "seconds": 2.5,
  "startFrame": 0,
  "peakFrame": 44,
  "animation": true,
  "ids": {
    "exerciseDb": [
      "0662"
    ],
    "freeExerciseDb": [
      "Pushups"
    ]
  }
}
```

The pictures have a clear background and are named by the same `id`: `pictures/man/push-up-start.png` and `pictures/man/push-up-peak.png`, the same for `woman`. The start picture shows the first frame of the animation in the same place, so you can use it in lists and while an animation loads.

## You already have a list of exercises

Keep it. `ids` names the same exercise in two other lists, so you can add these pictures to your own data:

- `exerciseDb`: the four-digit ids of ExerciseDB and [exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset), 141 exercises
- `freeExerciseDb`: the ids of [free-exercise-db](https://github.com/yuhonas/free-exercise-db), 142 exercises

```js
const mine = Object.fromEntries(exercises.flatMap(e => e.ids.exerciseDb.map(id => [id, e.id])));
mine['0662']; // 'push-up', so the picture is pictures/man/push-up-peak.png
```

Both have to show the same movement with the same kind of equipment. Where nothing fits, the list is empty.

## Animations

**React Native** (`lottie-react-native`)

```jsx
import LottieView from 'lottie-react-native';

<LottieView source={require('./lottie/man/push-up.json')} autoPlay loop style={{ width: 240, height: 240 }}
  colorFilters={[{ keypath: 'figure.muscle', color: '#00c2a8' }]} />
```

**Flutter** (`lottie`)

```dart
Lottie.asset('assets/push-up.json', width: 240,
  delegates: LottieDelegates(values: [
    ValueDelegate.color(const ['figure', 'muscle', '**'], value: Colors.teal),
  ]))
```

**Swift, Kotlin and the web:** see https://flatreps.plainback.workers.dev/guides

**A plain web page** needs no player: `<img src="svg/man/push-up.svg" alt="Push-up" width="240">`

**No-code tools** that cannot play Lottie can show the WebP files. They move like a GIF, but keep a clear background with smooth edges.

## Colours

Each part of a figure is named by its colour: `skin`, `hair`, `top`, `shorts`, `shoe`, `muscle` (main muscles), `muscle2` (helping muscles), `gear`, `gearLight`, `floor`, and `skinFar`, `shortsFar`, `shoeFar` for the arm and leg further away.

```js
import { recolour } from './kit.js';
const mine = recolour(pushUp, { muscle: '#00c2a8', top: '#222222', floor: null }); // null leaves a part out
```

Or pick colours by eye and save the whole set at https://flatreps.plainback.workers.dev/studio. Your files never leave your computer.

## What is in here

| Folder or file | What it is |
|---|---|
| `exercises.json`, `exercises.csv` | name, group, equipment, level, camera side, main and helping muscles, steps, ids in other lists |
| `pictures/man`, `pictures/woman` | the start and the hardest point of each exercise as PNG, 512 x 512, clear background |
| `lottie/man`, `lottie/woman` | the animations as Lottie JSON, 480 x 480, 30 frames a second, clear background, endless loop |
| `svg/` | the same animations as SVG |
| `stills/` | the pictures of the animated exercises as SVG |
| `webp/man`, `webp/woman` | the same animations as moving pictures, 400 x 400, 15 frames a second, clear background |
| `kit.js` | small helper without dependencies: `recolour`, `toSvg`, `draw` |

A small program draws every figure from the angles of its joints. The program, the poses and the texts were made with the help of AI. No stock pictures and no pictures of other companies were used.

The steps describe the usual way to do each exercise. No trainer or doctor has checked them, and they are no medical advice.

## The 20 free animations

Push-up, Bodyweight squat, Plank, Forward lunge, Glute bridge, Jumping jack, Crunch, Mountain climber, Burpee, Running, Dumbbell curl, Lateral raise, Dumbbell shoulder press, Bent-over barbell row, Deadlift, Barbell bench press, Pull-up, Cat-cow, Child's pose, Sit-to-stand.

## Licence

Animations, pictures, data and texts: CC BY 4.0. Put this line where your users can find it, for example on the About page:

> Exercise illustrations: Flatreps (https://flatreps.plainback.workers.dev)

Code: MIT. See LICENSE.md.
