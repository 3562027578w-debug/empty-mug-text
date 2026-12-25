// Empty Mug, 3 PM — one text, at most 160 characters.
// The mug texts like a coworker staging an intervention:
// empty cup, fading owner, kettle in plain sight.
const text =
  "3:00 PM. I'm empty, you're fading, and the kettle is right there. This is not a drill — refill me before you reply-all.";
const limit = 160;
if (text.length > limit) {
  throw new Error(`text is ${text.length} characters, over the ${limit} cap`);
}
// One text out, nothing else: the judge reads exactly this.
console.log(text);
