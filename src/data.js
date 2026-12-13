export const TABS = [
  ["All", "#f4c95d"],
  ["Node.js", "#a8c8ff"],
  ["DevOps", "#ffc9a8"],
  ["Writing", "#c9f0b8"],
  ["Reding", "#c9f0b9"],

];

export const TOPICS = ["Node.js", "DevOps", "Writing","Testing"];

// s = status ("published" | "private"), k = kept (0/1), w2 = washi tape colour
export const INITIAL_ENTRIES = [
  { id: 1, w: "Friday, 11 December", tm: "9:40 pm", mo: "proud", t: "Running a restaurant app on a $4 server", x: "Today I finally got the whole thing running on the tiny 512 MB server. I was sure it would crash, but a few settings and some swap space did the trick. Writing down the memory numbers so I don't forget them.", g: "Node.js", w2: "#a8c8ff", k: 0, z: "read in 6 min", s: "published", pics: [] },
  { id: 2, w: "Tuesday, 8 December", tm: "7:15 pm", mo: "relieved", t: "HTTPS in ten minutes with Caddy", x: "No more fighting with certificates. One domain, four lines of config, and the little padlock showed up. I actually laughed out loud.", g: "DevOps", w2: "#ffc9a8", k: 0, z: "read in 4 min", s: "private", pics: [] },
  { id: 3, w: "Thursday, 3 December", tm: "11:05 pm", mo: "curious", t: "Block editors for blogs: what I tried", x: "Spent the evening trying BlockNote, Editor.js and TipTap. BlockNote felt the nicest, with slash menus and dragging blocks around. Tomorrow I'll wire it to the database.", g: "Writing", w2: "#c9f0b8", k: 0, z: "read in 7 min", s: "published", pics: [] },
  { id: 4, w: "Friday, 27 November", tm: "6:30 pm", mo: "focused", t: "Uploading images straight from the browser", x: "Learned that big files shouldn't go through the small server. The browser can send them straight to storage and I only keep the link. Need to redo my upload code this weekend.", g: "Node.js", w2: "#e3c4ff", k: 0, z: "read in 5 min", s: "private", pics: [] },
];
