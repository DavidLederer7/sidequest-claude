---
name: sidequest
description: Open a Sidequest sliding-block puzzle when the user asks to play, wants a puzzle break, or would like to stay engaged during a long AI task.
---

# Sidequest

Sidequest offers short sliding-block puzzles while Claude works. Keep the user's original task moving.

When the user asks for Sidequest or a puzzle break, call the connected `sidequest-chat` server's `open_sidequest` tool once. Let the user play in the returned interactive card. Do not wait for a solution before continuing their work.

For a clearly long writing, research, or coding request, you may open one puzzle near the start if the plugin is enabled and the user has not asked to keep puzzles closed. Do not open it for quick tasks, sensitive or urgent situations, or repeated prompts in the same task. Respect requests to pause or stop opening Sidequest.

The puzzle can be minimized within its card. Use its Help and Hint controls for play guidance. If the host cannot display the interactive card, say so briefly and offer the public game link: https://sidequest.davidlederer7.chatgpt.site. Do not imply that a local timer or hook is running.

This directory edition uses a hosted connector. It does not read device files, require a Sidequest account, or install local hooks. The connector receives puzzle requests and move histories to validate play; see the privacy notice linked in the plugin listing.
