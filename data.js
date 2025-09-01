/* Replace with your real data & photos */
window.TEAMS = {
  first: [
    { name:"John Daniels", position:"Fly-half", number:10, photo:"images/players/first-01.jpg" },
    { name:"A. Mbeki", position:"Hooker", number:2, photo:"images/players/first-02.jpg" },
    { name:"S. Petersen", position:"Wing", number:11, photo:"images/players/first-03.jpg" },
  ],
  second: [
    { name:"T. Jacobs", position:"Scrum-half", number:9, photo:"images/players/second-01.jpg" },
    { name:"K. Williams", position:"Lock", number:5, photo:"images/players/second-02.jpg" },
  ],
  third: [
    { name:"R. Fortuin", position:"Prop", number:1, photo:"images/players/third-01.jpg" },
  ],
  u20: [
    { name:"M. Adams", position:"Centre", number:13, photo:"images/w.png" },
    { name:"L. Ndlovu", position:"Flanker", number:7, photo:"images/players/u20-02.jpg" },
  ],
};

window.FIXTURES = {
  upcoming: [
    { date:"2025-09-06", team:"First Team", opponent:"Durbanville RFC", venue:"Home", time:"15:00" },
    { date:"2025-09-06", team:"Second Team", opponent:"Durbanville U20", venue:"Home", time:"13:00" },
    { date:"2025-09-06", team:"Third Team", opponent:"Durbanville RFC", venue:"Home", time:"15:00" },
    { date:"2025-09-06", team:"Under 20", opponent:"Durbanville U20", venue:"Home", time:"12:15" },
    { date:"2025-09-06", team:"First Team", opponent:"Durbanville RFC", venue:"Home", time:"15:00" },
    { date:"2025-09-06", team:"Under 20", opponent:"Durbanville U20", venue:"Home", time:"13:00" },
    { date:"2025-09-06", team:"First Team", opponent:"Durbanville RFC", venue:"Home", time:"15:00" },
    { date:"2025-09-06", team:"Under 20", opponent:"Durbanville U20", venue:"Home", time:"13:00" },
    { date:"2025-09-06", team:"First Team", opponent:"Durbanville RFC", venue:"Home", time:"15:00" },
    { date:"2025-09-06", team:"Under 20", opponent:"Durbanville U20", venue:"Home", time:"13:00" },
    { date:"2025-09-06", team:"First Team", opponent:"Durbanville RFC", venue:"Home", time:"15:00" },
    { date:"2025-09-06", team:"Under 20", opponent:"Durbanville U20", venue:"Home", time:"13:00" },
  ],
  results: [
    { date:"2025-08-23", team:"First Team", opponent:"Villagers RFC", venue:"Away", score:"15 - 12" },
    { date:"2025-08-16", team:"Second Team", opponent:"UCT RFC", venue:"Home", score:"22 - 7" },
  ]
};
const players = {
  first1: {
    name: "Player 1",
    dob: "12 Jan 1998 (27)",
    nationality: "South African",
    position: "Fly-half",
    foot: "Right",
    shirt: "10",
    joined: "2020",
    contract: "2026",
    market: "R2.5M",
    history: "Youth Academy → Bellville RFC (2020)"
  },
  first2: {
    name: "Player 2",
    dob: "5 May 1995 (30)",
    nationality: "South African",
    position: "Prop",
    foot: "Left",
    shirt: "1",
    joined: "2018",
    contract: "2025",
    market: "R1.8M",
    history: "Cape Stormers → Bellville RFC (2018)"
  },
  // ... continue until first23
};
// Mobile menu toggle
const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");
menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");
});
