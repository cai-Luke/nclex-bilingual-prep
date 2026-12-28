# Try One More Look

Use **Preview Lab** for a first pass. Its practice controls work without changing your Study history.

1. From the `codex/one-more-look` worktree, build and serve the local app with the commands below. If the dependencies are already installed, start at `npm run build`.
2. In a fresh browser profile, open [the local app with developer tools enabled](http://127.0.0.1:4173/?dev=1). Choose **Settings** in the top bar.
3. Pick your preferred **Chinese display**, then choose **Open Preview Lab**.
4. Select **Newest** and keep **Live answer** selected. Open **Question**. These nine IDs appear at the top of this draft’s list.
5. Choose an ID and try the question. **Submit answer** shows feedback. **Reset local answer** lets you try it again. Use **Question** to move to another ID.

```sh
npm ci
npm run build
npx vite preview --host 127.0.0.1 --port 4173 --strictPort
```

| ID | Title |
|---|---|
| `gpt_picture_2_01` | Breakfast and a paper task |
| `gpt_picture_2_02` | Two hospital doorways |
| `gpt_picture_2_03` | Forearm measurement |
| `gpt_picture_2_04` | Burn unit handoff |
| `gpt_picture_2_05` | Monitor strip during labor |
| `gpt_picture_2_06` | Walking on level ground |
| `gpt_picture_2_07` | A window on two days |
| `gpt_picture_2_08` | An hour of glucose monitoring |
| `gpt_picture_2_09` | A home visit |

The list is for navigation. Ordinary Study sessions shuffle the questions.
