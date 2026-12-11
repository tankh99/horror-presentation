"use client";

import dynamic from "next/dynamic";
import Reveal from "./Reveal";
import ArtImage from "./ArtImage";

const ShadowFigure = dynamic(() => import("./ShadowFigure"), {
  ssr: false,
  loading: () => null,
});

function EveningSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">a quiet evening</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">The television is the only light in the room.</h2>
      </Reveal>
      <Reveal delay={1.0}>
        <p className="body">
          The sofa is warm and the show is one you have seen before. A laugh track rises and falls. Your tea
          has gone lukewarm, and you have stopped minding.
        </p>
      </Reveal>
      <Reveal delay={1.8}>
        <p className="body whisper">A peaceful Saturday night.</p>
      </Reveal>
    </>
  );
}

function TitleSlide() {
  return (
    <>
      {/* <Reveal>
        <div className="intro-tv">
          <ArtImage name="intro.gif" alt="A television showing static in a dark living room" className="intro-tv-screen" />
        </div>
      </Reveal> */}
      {/* <Reveal delay={0.2}>
        <p className="kicker">a presentation on the horror of the unknown</p>
      </Reveal> */}
      <Reveal delay={0.4}>
        <h1 className="title" style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}>
          The Horror of<br />The Unknown
        </h1>
      </Reveal>
      <Reveal delay={1.2}>
        <p className="body whisper">
          On the things that should not, and should have never existed
        </p>
      </Reveal>
    </>
  );
}

function BeforeSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">i. the ordinary</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">Usual Saturday Night</h2>
      </Reveal>
      <Reveal delay={0.8}>
        <ArtImage name="intro.gif" alt="A television showing static in a dark living room" className="intro-tv-screen" />
      </Reveal>
      <Reveal delay={1.4}>
        <p className="body">
          The hum of the television vibrates the air. You tried switching channels but it's been showing static for a while now.
        </p>
      </Reveal>
    </>
  );
}

function AloneSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">ii. the dark</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">The power goes out.</h2>
      </Reveal>
      <Reveal delay={0.9}>
        <p className="body">The house settles, then goes still. No voices through the wall. No traffic. No one breathing but you.</p>
      </Reveal>
      <Reveal delay={1.5}>
        <p className="body whisper">Your eyes open wider, but you cannot see anything.</p>
      </Reveal>
    </>
  );
}

function SilenceSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">iii. the missing comfort</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">The silence where people should be.</h2>
      </Reveal>
      <Reveal delay={0.9}>
        <p className="body">
          Comfort is a sound. A television in another room. A hungry person ordering food. The sound of laughter.
        </p>
      </Reveal>
      <Reveal delay={1.6}>
        <p className="body">
          Take them away and the mind fills the quiet with its own voice, and the voice is never kind.
        </p>
      </Reveal>
    </>
  );
}

function ShadowSlide() {
  return (
    <>
      <div className="fig-wrap">
        <ShadowFigure />
      </div>
      <div className="fig-caption">
        <Reveal delay={1.5}>
          <p className="kicker">iv. the shape</p>
        </Reveal>
        <Reveal delay={2.1}>
          <p className="body">
            It towers over you with its almost-but-not-quite humanlike figure. You cannot make out what It is, only that It has been
            standing there for a while.
          </p>
        </Reveal>
      </div>
    </>
  );
}

function FireSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">v. the body knows first</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">Before you think, your body is already running.</h2>
      </Reveal>
      <Reveal delay={0.9}>
        <p className="body">
          Adrenaline floods your limbs. Your heart slams against your ribs. Every muscle leans toward the
          door, the window, anywhere but here.
        </p>
      </Reveal>
      <Reveal delay={1.6}>
        <p className="scream">RUN.</p>
      </Reveal>
      <Reveal delay={2.2}>
        <p className="body">
          It blocks the door, so you run back into the kitchen and frantically search for a knife. Behind you, It is approaching.
        </p>
      </Reveal>
    </>
  );
}

function ContactSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">vi. the contact clause</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">You turn to face It—and your body gives out.</h2>
      </Reveal>
      <Reveal delay={1.0}>
        <p className="body">
          It makes no sound at all. Still, the air drops dead in your ears like pressure deep underwater. As
          your eyes catch Its shape up close, your vision blurs and the knife slips from numb fingers onto the
          tiles. Waves of nausea fold you in half. You slump to the kitchen floor, and It is already standing
          over you.
        </p>
      </Reveal>
    </>
  );
}

function HelplessSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">vii. nothing to be done</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">Every instinct you inherited stops working.</h2>
      </Reveal>
      <div className="cards">
        <Reveal delay={0.9}>
          <div className="card">
            <h3>Reach for the knife</h3>
            <p>
              The blade lies inches from your fingers, and your hand will not close. Even your muscles know
              steel is only for things that bleed.
            </p>
          </div>
        </Reveal>
        <Reveal delay={1.2}>
          <div className="card">
            <h3>Look up</h3>
            <p>
              Every attempt to make sense of Its shape sends another wave of vertigo through your skull. Your
              own mind blurs the dark just to stay intact.
            </p>
          </div>
        </Reveal>
        <Reveal delay={1.5}>
          <div className="card">
            <h3>Scream</h3>
            <p>
              Your chest heaves, and nothing comes out—as if the air in the room has forgotten how to carry a
              human voice.
            </p>
          </div>
        </Reveal>
      </div>
    </>
  );
}

function ConclusionSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">viii. what remains</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">There is no struggle.</h2>
      </Reveal>
      <Reveal delay={1.0}>
        <p className="body">
          It does not strike, and It does not hurry. The dark above you simply lowers like deep water. One by
          one, sensations switch off—the cold of the tiles against your cheek, the hammering in your ribs, the
          memory of your own name.
        </p>
      </Reveal>
      <Reveal delay={1.9}>
        <p className="body whisper">
          Minutes later, the power clicks back on. The refrigerator hums. In the living room, the laugh track
          plays to an empty sofa—and on the kitchen floor lies a clean knife.
        </p>
      </Reveal>
    </>
  );
}

function InspirationSlide() {
  const works = [
    {
      image: "shadow-slave.png",
      title: "Shadow Slave: Forgotten Shore",
      text: "",
    },
    {
      image: "darkest-dungeon.png",
      title: "Darkest Dungeon",
      text: "",
    },
    {
      image: "backrooms.png",
      title: "The Backrooms",
      text: "",
    },
    {
      image: "fear-and-hunger.png",
      title: "Fear & Hunger",
      text: "",
    },
    {
      image: "dead-space.png",
      title: "Dead Space",
      text: "",
    },
    {
      image: "lotm.png",
      title: "Lord of the Mysteries",
      text: "",
    },
  ];

  return (
    <>
      <Reveal>
        <p className="kicker">ix. where this fear lives</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title" style={{ marginBottom: "1.5rem" }}>
          The works that shaped this talk.
        </h2>
      </Reveal>
      <div className="cards cards-six">
        {works.map((work, i) => (
          <Reveal key={work.image} delay={0.8 + i * 0.25}>
            <div className="card card-compact">
              <ArtImage name={work.image} alt={work.title} />
              <h3>{work.title}</h3>
              <p>{work.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}

function CreaturesSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">x. things that should not exist</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">We know they should not be here.</h2>
      </Reveal>
      <div className="cards">
        <Reveal delay={0.9}>
          <div className="card">
            <h3>The wrong anatomy</h3>
            <p>Shapes that obey no biology we were taught, and move as if they were taught something else.</p>
          </div>
        </Reveal>
        <Reveal delay={1.2}>
          <div className="card">
            <h3>The patient watchers</h3>
            <p>They have been observing us for longer than our species has had names for anything.</p>
          </div>
        </Reveal>
        <Reveal delay={1.5}>
          <div className="card">
            <h3>The indifferent</h3>
            <p>They do not hate us. We are simply standing in the way of something far older.</p>
          </div>
        </Reveal>
      </div>
    </>
  );
}

function SmallSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">xi. the scale of us</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">We measured the world by our own height.</h2>
      </Reveal>
      <Reveal delay={0.9}>
        <p className="body">
          We looked up and the sky was deeper than the map. We looked down and the floor had rooms beneath
          it, with doors that were already open.
        </p>
      </Reveal>
      <Reveal delay={1.7}>
        <p className="body whisper">
          We are a flicker in a room we did not build, lit by a candle someone else keeps.
        </p>
      </Reveal>
    </>
  );
}

function ClosingSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">xii. lights out</p>
      </Reveal>
      <Reveal delay={0.4}>
        <h2 className="title">Keep your light close.</h2>
      </Reveal>
      <Reveal delay={1.1}>
        <p className="body">Keep your voices near. And if you hear something breathing behind the silence, do not turn around.</p>
      </Reveal>
      <Reveal delay={1.9}>
        <p className="body whisper">Questions? Ask them quietly. It is listening.</p>
      </Reveal>
    </>
  );
}

export const slides = [
  { render: EveningSlide, sound: "lively" },
  { render: TitleSlide, sound: "dark" },
  { render: BeforeSlide, sound: "lively" },
  { render: AloneSlide, sound: "silence", cut: true, hold: true },
  { render: SilenceSlide, sound: "silence", hold: true },
  { render: ShadowSlide, sound: "dark", hold: true },
  { render: FireSlide, sound: "dark" },
  { render: ContactSlide, sound: "dark" },
  { render: HelplessSlide, sound: "dark" },
  { render: ConclusionSlide, sound: "silence", cut: true, hold: true },
  { render: InspirationSlide, sound: "dark" },
  { render: CreaturesSlide, sound: "dark" },
  { render: SmallSlide, sound: "dark" },
  { render: ClosingSlide, sound: "silence", cut: true, hold: true },
];
