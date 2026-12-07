export type EditBeat = { second: number; label: string; note: string };
export type EditNotes = { audience: string; beats: EditBeat[]; craft: string };

export const editNotes: Record<string, EditNotes> = {
  "steven-1": {
    audience: "For operators who have had to make a difficult cut.",
    beats: [
      { second: 0, label: "Open on the cost", note: "A grid of people thins out as the headcount drops. Before we meet the founder, we understand what is at stake." },
      { second: 9, label: "Change the scale", note: "A staircase takes the company from zero to $58M. Growth complicates the opening image of contraction." },
      { second: 33, label: "Put the numbers to work", note: "A P&L on paper brings the conversation back to what an operator can actually read and act on." }
    ],
    craft: "The cream graphics give dense figures their own beat. Back in the studio, small serif captions follow the voices. Holding on the speaker gives the personal part of the story room."
  },
  "alex-2": {
    audience: "For brand founders deciding when to invest in paid acquisition.",
    beats: [
      { second: 0, label: "Start with scale", note: "The $700K figure appears above Alex before the introductory portrait. The audience has a reason to want her backstory." },
      { second: 18, label: "Mark the turning point", note: "Cash and a payment terminal mark the move into paid marketing. The visual changes when the business decision changes." },
      { second: 36, label: "Explain the mechanics", note: "The Meta Ads chart gives acquisition cost a shape. It turns a growth story into something a founder can interrogate." }
    ],
    craft: "Yellow emphasis picks key words out of the dialogue. The portrait, illustrated social feed and clean charts each do a different job while Alex’s account carries across them."
  },
  "steven-2": {
    audience: "For founders who recognise the feeling of running out of energy.",
    beats: [
      { second: 0, label: "Leave a thought open", note: "The phrase about when a business dies starts on the interviewer’s face. The unfinished thought draws us into the reply." },
      { second: 9, label: "Picture the feeling", note: "A green battery makes ‘recharges you’ literal. One clear shape lets the sentence land quickly." },
      { second: 15, label: "Land the attitude", note: "A spare character illustration carries the ‘send another one’ line. The founder’s response becomes the final image." }
    ],
    craft: "The exchange stays brisk. White graphic fields interrupt the dark studio only at the metaphor and its payoff. Italic caption emphasis gives the same rhythm to both treatments."
  },
  "katy-1": {
    audience: "For e-commerce teams weighing an Amazon event against their own storefront.",
    beats: [
      { second: 0, label: "Open on a reservation", note: "Katy begins mid-thought, with the other participant still visible in a small window. The objection feels like part of a real conversation." },
      { second: 9, label: "Turn the idea into a control", note: "A Prime Day slider gives the explanation a familiar interface. There is one idea to read on the screen at a time." },
      { second: 27, label: "Compare the storefronts", note: "Prime and on-site catalogues sit side by side. The arrangement makes the channel decision legible before the conversation moves on." }
    ],
    craft: "The picture-in-picture switches with the speaking turn. Small captions carry the dialogue through the quiet blue interface graphics, so the listener can follow both people and the comparison."
  },
  "alex-1": {
    audience: "For builders who recognise the tension between launching and overthinking.",
    beats: [
      { second: 0, label: "Ask one question", note: "‘What’s your superpower?’ sits above a crowned stick figure. The question sets a compact brief for the whole clip." },
      { second: 6, label: "Show the friction", note: "A scribble crowds an illustrated thought bubble. It gives overthinking a visual counterpoint to Alex’s learning-on-the-go answer." },
      { second: 15, label: "Return to the voice", note: "The drawing gives way to Alex and a red ‘Ship Fast’ strip. Her delivery gets the final beat." }
    ],
    craft: "The paper, red accents and comic panels give the examples a shared identity. Short illustration beats fit between longer phrases without breaking up the answer."
  },
  "steven-3": {
    audience: "For apparel operators thinking about the value of repeat customers.",
    beats: [
      { second: 0, label: "Lead with conviction", note: "‘One of the genius things we did’ invites the listener to test the claim. The interviewer’s reply adds a little friction." },
      { second: 6, label: "Give the anecdote a texture", note: "A pattern sketch accompanies the admission about not knowing what a pattern maker was. A specific image makes the early inexperience tangible." },
      { second: 24, label: "Move from anecdote to evidence", note: "Green bars illustrate the discussion of lifetime value. The interview then narrows to the example of a crew-curve shirt." }
    ],
    craft: "The wider table shot and close-ups track the shift between speakers. Italic captions keep the conversation in the foreground while brief product and chart inserts clarify the vocabulary."
  },
  "alex-3": {
    audience: "For founders deciding whether a problem needs a hire or a process.",
    beats: [
      { second: 0, label: "Invite disagreement", note: "The interviewer asks for a belief others might dispute. Cutting to Alex gives the next voice a clear job." },
      { second: 12, label: "Make the test visible", note: "‘Can a process solve it?’ occupies a full graphic frame. The question becomes a practical checkpoint in the hiring decision." },
      { second: 18, label: "Set the condition", note: "An infinity sign illustrates the need for ongoing capacity. The edit returns to Alex for the decision to hire." }
    ],
    craft: "Red editorial marks pick out ‘hiring’ and ‘forever capacity.’ The restrained diagrams break a fast answer into successive questions while the dialogue keeps its conversational cadence."
  },
  "katy-2": {
    audience: "For product teams whose listings appear beside cheaper alternatives.",
    beats: [
      { second: 0, label: "Put the dilemma on screen", note: "$36 and $6.99 sit next to each other before the viewer has to remember either number. The price gap supplies the hook." },
      { second: 15, label: "Show the product context", note: "A product insert breaks from the remote interview. Returning to Katy afterwards gives the explanation a recognisable voice and face." },
      { second: 33, label: "Recall the first comparison", note: "The prices return above Katy. The viewer reads the same choice again, now with the product-positioning discussion in mind." }
    ],
    craft: "Blue and orange divide the choices. The stacked layout keeps product information above the speaking face, and small captions bridge the switches between the two participants."
  }
};
