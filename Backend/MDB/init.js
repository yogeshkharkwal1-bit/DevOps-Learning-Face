const mongoose = require("mongoose");
const Chat = require("./models/chat");
require("dotenv").config();


main()
    .then(() =>{
        console.log("successfully conntected");
    })
    .catch((err) => console.log(err));

async function main(){
    await mongoose.connect(process.env.MONGO_URL);
}


Chat.insertMany([
  {
    "from": "Alice",
    "to": "Bob",
    "msg": "Hey Bob, are we still meeting for lunch today?",
    "created_at": "2026-10-10T10:15:30.000Z"
  },
  {
    "from": "Bob",
    "to": "Alice",
    "msg": "Yes, absolutely! Let's meet at 1 PM.",
    "created_at": "2026-10-10T10:16:45.000Z"
  },
  {
    "from": "Charlie",
    "to": "David",
    "msg": "Did you check out the new project update?",
    "created_at": "2026-10-11T08:30:00.000Z"
  },
  {
    "from": "David",
    "to": "Charlie",
    "msg": "Not yet, I will look at it this afternoon.",
    "created_at": "2026-10-11T08:32:12.000Z"
  },
  {
    "from": "Emma",
    "to": "Frank",
    "msg": "Can you send me the presentation slides?",
    "created_at": "2026-10-12T14:05:22.000Z"
  },
  {
    "from": "Frank",
    "to": "Emma",
    "msg": "Sent them to your email just now.",
    "created_at": "2026-10-12T14:08:10.000Z"
  },
  {
    "from": "Grace",
    "to": "Hannah",
    "msg": "Happy Birthday! Hope you have a wonderful day.",
    "created_at": "2026-10-13T09:00:00.000Z"
  },
  {
    "from": "Hannah",
    "to": "Grace",
    "msg": "Thank you so much, Grace!",
    "created_at": "2026-10-13T09:45:15.000Z"
  },
  {
    "from": "Ian",
    "to": "Jack",
    "msg": "Are you joining the gaming session tonight?",
    "created_at": "2026-10-14T18:20:00.000Z"
  },
  {
    "from": "Jack",
    "to": "Ian",
    "msg": "Count me in, starting around 9 PM.",
    "created_at": "2026-10-14T18:22:30.000Z"
  },
  {
    "from": "Karen",
    "to": "Leo",
    "msg": "Please review the code changes I pushed.",
    "created_at": "2026-10-15T11:10:05.000Z"
  },
  {
    "from": "Leo",
    "to": "Karen",
    "msg": "Checking them out right now.",
    "created_at": "2026-10-15T11:12:40.000Z"
  },
  {
    "from": "Mona",
    "to": "Nathan",
    "msg": "Don't forget to pick up groceries on your way back.",
    "created_at": "2026-10-16T16:00:00.000Z"
  },
  {
    "from": "Nathan",
    "to": "Mona",
    "msg": "Got it, grabbing milk and eggs.",
    "created_at": "2026-10-16T16:05:11.000Z"
  },
  {
    "from": "Olivia",
    "to": "Paul",
    "msg": "Where should we go for our weekend trip?",
    "created_at": "2026-10-17T12:40:15.000Z"
  },
  {
    "from": "Paul",
    "to": "Olivia",
    "msg": "How about the mountains? The weather looks great.",
    "created_at": "2026-10-17T12:45:50.000Z"
  },
  {
    "from": "Quinn",
    "to": "Rachel",
    "msg": "Let me know when you reach the venue.",
    "created_at": "2026-10-18T19:00:00.000Z"
  },
  {
    "from": "Rachel",
    "to": "Quinn",
    "msg": "Just arrived outside!",
    "created_at": "2026-10-18T19:15:00.000Z"
  },
  {
    "from": "Sam",
    "to": "Tom",
    "msg": "Great game yesterday!",
    "created_at": "2026-10-19T07:50:20.000Z"
  },
  {
    "from": "Tom",
    "to": "Sam",
    "msg": "Thanks! We played really well as a team.",
    "created_at": "2026-10-19T08:00:10.000Z"
  }
]);