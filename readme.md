# Expo Router Template

A React Native / Expo starting point with file-based routing, a context-backed
state layer, persistent storage, and a small set of styled UI primitives.

It runs as-is: a list screen, a create screen, and a generic collection of
records saved to AsyncStorage. Replace the record shape and the screens with
your own — the wiring underneath stays the same.

### What's included

- **File-based routing** via Expo Router — drop a file in `src/app/` and it becomes a route
- **Context + hooks** — generic state patterns: `useCollection` for persisted data, `useForm` for form fields
- **AsyncStorage** — automatic load on mount, save on change
- **UI kit** — spacing, colours, typography tokens; primitives like Button, Card, Row
- **Two example screens** — a list that reads from context, a form that writes to it
- **ESLint** with Expo config — `npm run lint` to check

## Getting started

```bash
npm install
```

```bash
npx expo start
```

Press `a` for an Android emulator, or scan the QR code with Expo Go.

## Layout

```
src/
  app/            screens — every file here is a route
    _layout.jsx   provider + navigation stack
    index.jsx     list screen
    formScreen.jsx create screen
  components/     presentational pieces
    ui.jsx        primitives: Icon, Label, Divider, Button, Row, Card, Screen
    ButtonPattern.jsx  icon + label button
    ListItem.jsx  expandable card row
  constants/
    theme.js      colours, spacing, typography, radius
  context/
    AppContext.jsx  context + guarded consumer hook
  hooks/
    useCollection.js  persisted list of records
    useForm.js        controlled form fields
  assets/
    example_data.json seed data for first run
```

## Recipes

### Add a screen

Create `src/app/myScreen.jsx` exporting a default component, then register it in
`src/app/_layout.jsx`:

```jsx
<Stack.Screen name='myScreen' options={{ title: 'My Screen' }}/>
```

Navigate to it with `router.push('/myScreen')`.

### Add a hook

Hooks follow one of two shapes in this template.

**State hook** — owns data and returns it with its mutators. Model it on
`useCollection.js`:

```js
export function useThing({ storageKey }) {
    const [thing, setThing] = useState(null);

    useEffect(() => { /* load */ }, [storageKey]);

    const update = (changes) => setThing(prev => ({ ...prev, ...changes }));

    return { thing, update };
}
```

**Consumer hook** — pulls from context and adds behaviour on top:

```js
export function useThingActions() {
    const { items, updateItem } = useAppContext();
    const archive = (id) => updateItem(id, { archived: true });
    return { archive };
}
```

Export it from `src/hooks/index.js` so it imports as `from '../hooks'`.

### Add app-wide state

`useCollection` is mounted once in `_layout.jsx` and shared through
`AppContext`. To expose something else, either return more from the hook or add
a second context following the pattern in `src/context/AppContext.jsx`.

### Change the record shape

`useCollection` never inspects the records beyond `id`. Update the seed data in
`src/assets/example_data.json`, the fields in `formScreen.jsx`, and what
`ListItem.jsx` renders — nothing else needs to change.

### Restyle

Everything reads from `src/constants/theme.js`. Change the tokens there rather
than hardcoding values in components.

## Notes

- **Storage key** is `items`, set in `_layout.jsx`. Seed data is only used the first
  time the app runs; after that the stored collection wins.
- **ESLint** — run `npm run lint` to check code style.

## Before shipping to production

The template includes Expo ~54.0.33, which has transitive vulnerabilities in its
build tooling (mostly in Metro and PostCSS). These don't affect your app's
runtime or security, but before releasing an app built on this template, run:

```bash
npm audit fix --force
```

This upgrades Expo to 57.x (a breaking change). Test your app thoroughly
afterwards — screen layouts and navigation may need adjustments.

## Troubleshooting

**Stale data on first run?** If you cloned this after running the original todo
app on the same emulator, old records may load from AsyncStorage. Clear the app
data in your emulator settings, or change `storageKey` in `src/app/_layout.jsx`
to start fresh.

## License

MIT. Use, modify, and distribute freely — no obligation to open-source apps
built on this template.
