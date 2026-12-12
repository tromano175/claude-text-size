# Text size for Claude

A small mod for the Claude desktop app. It adds a **Text size** dropdown just above the message box, with six sizes from Small to Huge, and sets how large the conversation text (your messages, Claude's replies and headings) is drawn. Your choice is remembered across sessions.

- **Hide** tucks the dropdown away; type `/textsize` to bring it back.
- "Normal" goes back to the app's own sizes.
- If macOS **Increase contrast** is on (System Settings → Accessibility → Display), the app keeps its plain high-contrast look and ignores the sizes. Turn it off, then quit and reopen Claude.

## Install

In a terminal (Terminal on a Mac), run:

```bash
claude plugin install text-size --marketplace tromano175/claude-text-size
```

Then start a new Claude session (or quit and reopen the Claude app). The Text size dropdown appears above the message box.
