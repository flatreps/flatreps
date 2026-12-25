# Flatreps: 20 exercise animations as Lottie and SVG

Light vector figures for fitness apps. A man and a woman for every exercise, working muscles in colour, about 5 KB each when compressed.

<p><img src="svg/man/push-up.svg" width="150" alt="Push-up"><img src="svg/woman/dumbbell-curl.svg" width="150" alt="Dumbbell curl"><img src="svg/man/forward-lunge.svg" width="150" alt="Forward lunge"><img src="svg/woman/barbell-bench-press.svg" width="150" alt="Barbell bench press"><img src="svg/man/jumping-jack.svg" width="150" alt="Jumping jack"></p>

These 20 are free, also in paid apps, if you give credit. The full set has 134: https://flatreps.plainback.workers.dev

Install with `npm install github:flatreps/flatreps`, or copy the files you need.

## Use it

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
| `lottie/man`, `lottie/woman` | the animations as Lottie JSON, 480 x 480, 30 frames a second, clear background, endless loop |
| `svg/` | the same animations as SVG |
| `stills/` | the start and the hardest point of each exercise as still SVG |
| `exercises.json` | name, group, equipment, level, camera side, main and helping muscles, steps, length, frame numbers of the stills |
| `kit.js` | small helper without dependencies: `recolour`, `toSvg`, `draw` |

The steps describe the usual way to do each exercise. No trainer or doctor has checked them, and they are no medical advice.

## In this set

- Push-up
- Bodyweight squat
- Plank
- Forward lunge
- Glute bridge
- Jumping jack
- Crunch
- Mountain climber
- Burpee
- Running
- Dumbbell curl
- Lateral raise
- Dumbbell shoulder press
- Bent-over barbell row
- Deadlift
- Barbell bench press
- Pull-up
- Cat-cow
- Child's pose
- Sit-to-stand

## Licence

Animations: CC BY 4.0 with credit to Flatreps. Code: MIT. See LICENSE.md.
