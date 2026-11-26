// Catalogue of the simulations that run in the browser.
// Each entry points at a port in docs/sims/<slug>.py and at the original script it came from.
window.SITE = {
  version: "2026-11-26a", // bump whenever a demo asset changes (busts caches; see README)
  repo: "https://github.com/yal212/vpython-physics-sims",
};

window.SIMS = [
  {
    slug: "basketball-shot",
    title: "Basketball shot, sweeping the launch angle",
    zh: "投籃模擬",
    kind: "Homework",
    week: 2,
    original: "week2-projectiles/hw_20250407_2-2.py",
    summary:
      "A ball leaves the hand at 9 m/s from 2.1 m, aimed at a hoop 6.75 m away. " +
      "The launch angle rises one degree per shot, and the program prints every angle that goes through the hoop.",
    changes: ["Removed the final \"while True: x=1\" loop. On desktop it only kept the window open; in a browser a loop without rate() freezes the page."],
  },
  {
    slug: "orbit-foci",
    title: "Elliptical orbit and its two foci",
    zh: "橢圓雙焦點",
    kind: "Homework",
    week: 4,
    original: "week4-gravitation/hw_20250508_4-1.py",
    summary:
      "A satellite orbits Earth under Newtonian gravity. After one lap the program finds the second focus from the " +
      "orbit's turning points and plots (PF₁ + PF₂) / a, which stays constant.",
    changes: [],
  },
  {
    slug: "stacked-ball-drop",
    title: "Three stacked balls dropped together",
    zh: "三球堆疊彈跳",
    kind: "Homework",
    week: 5,
    original: "week5-collisions/hw_20250516_5-1.py",
    summary:
      "Three balls of 0.1, 0.5 and 3 kg fall as a stack. Contacts are modelled as stiff springs, and the graph splits " +
      "the energy into kinetic, gravitational and spring parts.",
    changes: [],
  },
  {
    slug: "gas-box-2d",
    title: "Twelve balls in a box",
    zh: "二維氣體箱",
    kind: "Homework",
    week: 5,
    original: "week5-collisions/hw_20250516_5-2.py",
    summary:
      "Twelve balls start at random positions and velocities and collide elastically with each other and the walls. " +
      "Total kinetic energy is plotted over time.",
    changes: ["Joined one list comprehension (v_arrow) onto a single line. The browser compiler cannot parse a continuation line that starts with \"for\"."],
  },
  {
    slug: "pendulum-wave",
    title: "Pendulum wave",
    zh: "擺波",
    kind: "Homework",
    week: 6,
    original: "week6-waves/hw_20250526_6-1.py",
    summary:
      "Twelve pendulums with lengths chosen so that pendulum i makes 12 + i swings every 48 s. " +
      "They drift through wave-like patterns and line up again on schedule.",
    changes: ["The timer text uses str.format instead of the % operator, which Web VPython does not support for strings. The text shown is the same."],
  },
  {
    slug: "standing-wave-two-media",
    title: "Standing wave across two media",
    zh: "雙介質駐波",
    kind: "Homework",
    week: 7,
    original: "week7-standing-waves/hw_20250619_7-1.py",
    summary:
      "A rope of 100 masses joined by springs, light on the left half and four times heavier on the right, " +
      "is shaken at one end. The graph tracks the sum of squared displacements.",
    changes: [],
  },
  {
    slug: "slinky-drop",
    title: "Dropping a slinky",
    zh: "彈簧落下",
    kind: "Homework",
    week: 7,
    original: "week7-standing-waves/hw_20250619_7-2.py",
    summary:
      "A slinky of 50 masses and springs hangs and settles for 10 s, then is let go. " +
      "The graph compares the velocity of its bottom end with that of its centre of mass.",
    changes: ["Prints every 100th time step instead of every step. The browser's print box slows down with each new line, and printing all ~21,500 steps kept the slinky from ever being released."],
  },
  {
    slug: "catenary",
    title: "Hanging chain and its force triangle",
    zh: "懸鏈線與力三角形",
    kind: "Classwork",
    week: 7,
    original: "week7-standing-waves/7-2_cw.py",
    summary:
      "A chain of 50 masses on stiff springs sags into a catenary. The tensions at both ends and the total weight " +
      "are redrawn tip to tail, closing into a triangle at equilibrium.",
    changes: [],
  },
];

window.findSim = function (slug) {
  return window.SIMS.find(function (s) { return s.slug === slug; }) || null;
};
