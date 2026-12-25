// Empty Mug, 3 PM — one line, at most 160 characters.
// The voice matters: a small object with a big excuse, delivered deadpan.
// Kept deliberately tiny so the punchline lands in a single breath.
const line = "3:00 PM. I'm empty, you're fading, and the kettle is right there. This is not a drill — refill me before you reply-all.";
// Guard the 160-character cap before printing, so the entry can never
// overflow the brief even if the line is tweaked later.
if (line.length > 160) throw new Error('line too long');
console.log(line);
