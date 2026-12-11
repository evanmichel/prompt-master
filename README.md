# Prompt Master

Turn a rough, rushed prompt into a clear one with one click, right inside Claude Code.

Type whatever comes to mind in the prompt box, click **✨ Prompt master** just above it, and your draft is rewritten in place. Nothing is sent until you read it and press Enter.

```
Before:  fix my code its broken

After:   Please help me fix a bug in my code. …
```

The rewrite keeps every name, file, number and constraint you typed. It adds structure where that helps: the goal up front, context, the format you want back, and a request to ask you questions if something is unclear.

## Why it's safe to use
- **Nothing is sent for you.** The rewrite goes into your prompt box, and you decide whether to press Enter.
- **Undo:** an **Undo** button puts your original draft back exactly as you typed it.
- **No API key:** each rewrite is a single Claude Sonnet request made through your own Claude Code session, so there's no account or key to set up.
- **It only reads your draft.** It never reads or changes your conversation, files or settings.
- **It doesn't invent things.** It's told never to add facts or requirements you didn't give.

## Install
You need [Claude Code](https://claude.com/claude-code) installed and signed in.

1. Open Terminal and add this repo as a plugin source:

   ```bash
   claude plugin marketplace add evanmichel/prompt-master
   ```

2. Install the plugin:

   ```bash
   claude plugin install prompt-master@prompt-master
   ```

3. Restart Claude Code. The **✨ Prompt master** button appears above the prompt box.

## How to use it
| Action | What happens |
|---|---|
| Click **✨ Prompt master** | Rewrites the draft in your prompt box. While it works, you'll see "Prompt master is rewriting your prompt…" |
| Type `/prompt-master` | Does the same thing as the button |
| Click **Undo** | Puts your original draft back. It disappears once you send the prompt |

If the prompt box is empty, it asks you to type something first. If a rewrite fails, your draft stays as it was.

There's nothing to configure.

## Work on it locally
Clone the repo, then add your copy instead of the GitHub version:

```bash
git clone https://github.com/evanmichel/prompt-master.git ~/prompt-master
```

```bash
claude plugin marketplace add ~/prompt-master
```

To change how prompts are rewritten, edit the `SYSTEM` instructions in `hooks/register.tsx`.

## Uninstall
```bash
claude plugin uninstall prompt-master@prompt-master
```

```bash
claude plugin marketplace remove prompt-master
```

## License
MIT
