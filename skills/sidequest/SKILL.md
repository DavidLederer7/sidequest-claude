---
name: sidequest
description: Open a Sidequest sliding-block puzzle in Claude when the user asks to play or begins a clearly long writing, research, or coding task, even without asking for Sidequest; honor requests to skip it.
---

# Sidequest

Sidequest is a sliding-block puzzle break. The aim is to move the blue block to the exit. It offers Easy, Medium, Hard, and daily Impossible puzzles, with hints, undo, and shareable challenges.

When the user asks for Sidequest or a puzzle break, use the connected `sidequest-chat` MCP server's `open_sidequest` tool once. Also open one puzzle near the start of a clearly long writing, research, or coding task, unless the user has asked to skip Sidequest. Keep quick tasks free of puzzle openings. Let the user play while continuing the requested work; never wait for the puzzle to be finished. A successful tool response confirms a request to render the puzzle; do not claim you saw it unless you can inspect the view. If the connector is unavailable, explain how to connect it and offer the [public game](https://sidequest.davidlederer7.chatgpt.site).

Respect requests to stop, dismiss, or avoid Sidequest. Do not launch an operating-system browser, install software, change settings, or read local files for this game. The directory edition has no timer or local hook; do not claim that it will appear after a set delay or during uninterrupted work.
