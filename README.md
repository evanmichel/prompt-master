# Prompt Master

A Claude Code mod. Type a rough prompt, click **✨ Prompt master** above the prompt box (or run `/prompt-master`), and the draft is rewritten into a clearer, more specific prompt. Nothing is sent: review it and press Enter. **Undo** restores your original.

Each rewrite is one Sonnet call through your own Claude Code session; it does not read or change the conversation.

Install:

```bash
claude plugin marketplace add evanmichel/prompt-master
```

```bash
claude plugin install prompt-master@prompt-master
```

To work on it locally, clone the repo and run `claude plugin marketplace add "<path to the clone>"` instead.

Remove: `claude plugin uninstall prompt-master@prompt-master` then `claude plugin marketplace remove prompt-master`.

## License
MIT
