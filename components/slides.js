"use client";

import dynamic from "next/dynamic";
import Reveal from "./Reveal";

const ShadowFigure = dynamic(() => import("./ShadowFigure"), {
  ssr: false,
  loading: () => null,
});

function TitleSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">a presentation on the horror of the unknown</p>
      </Reveal>
      <Reveal delay={0.4}>
        <h1 className="title" style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}>
          The Thing at the<br />Edge of the Light
        </h1>
      </Reveal>
      <Reveal delay={1.2}>
        <p className="body whisper">
          On silence, shadows, and the things that should not exist.
        </p>
      </Reveal>
    </>
  );
}

function AloneSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">i. the dark</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">The power goes out.</h2>
      </Reveal>
      <Reveal delay={0.9}>
        <p className="body">The house settles, then goes still. No voices through the wall. No traffic. No one breathing but you.</p>
      </Reveal>
      <Reveal delay={1.5}>
        <p className="body whisper">Your eyes open wider, and find nothing to hold on to.</p>
      </Reveal>
    </>
  );
}

function SilenceSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">ii. the missing comfort</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">The silence where people should be.</h2>
      </Reveal>
      <Reveal delay={0.9}>
        <p className="body">
          Comfort is a sound. A television in another room. A dog answering a car door. Someone who says
          <em> it&apos;s just the wind</em>, and believes it.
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
          <p className="kicker">iii. the shape</p>
        </Reveal>
        <Reveal delay={2.1}>
          <p className="body">
            It covers your entire figure. It towers. You cannot make out what it is, only that it has been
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
        <p className="kicker">iv. the body knows first</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">Before thought, there is fire.</h2>
      </Reveal>
      <Reveal delay={0.9}>
        <p className="body">
          Heat floods the limbs. The heart hammers against the ribs. Every muscle is already leaning toward
          the door, the window, anywhere that is not here.
        </p>
      </Reveal>
      <Reveal delay={1.6}>
        <p className="scream">RUN. GET AWAY.</p>
      </Reveal>
      <Reveal delay={2.2}>
        <p className="body whisper">It is older than language.</p>
      </Reveal>
    </>
  );
}

function ContactSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">v. the contact clause</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">The moment it touches you, it is over.</h2>
      </Reveal>
      <Reveal delay={1.0}>
        <p className="body">
          You know this with a certainty that needs no proof. It does not need to be fast. It only needs to
          arrive.
        </p>
      </Reveal>
    </>
  );
}

function HelplessSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">vi. nothing to be done</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">And still, there is nothing you can do.</h2>
      </Reveal>
      <div className="cards">
        <Reveal delay={0.9}>
          <div className="card">
            <h3>Close your eyes</h3>
            <p>It does not leave. It was never a thing that needed to be seen to be present.</p>
          </div>
        </Reveal>
        <Reveal delay={1.2}>
          <div className="card">
            <h3>Scream</h3>
            <p>The dark swallows the sound whole. Nothing answers. Nothing comes running.</p>
          </div>
        </Reveal>
        <Reveal delay={1.5}>
          <div className="card">
            <h3>Run</h3>
            <p>Your legs are already moving, and they are moving toward the same darkness.</p>
          </div>
        </Reveal>
      </div>
    </>
  );
}

function InspirationSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">vii. the forgotten isle</p>
      </Reveal>
      <Reveal delay={0.3}>
        <h2 className="title">Deep, ancient darkness is at work.</h2>
      </Reveal>
      <Reveal delay={0.9}>
        <p className="body">
          Inspired by the Shadow Slave arc, the Forgotten Isle, where powers beyond our understanding
          stir in the dark and the fear of the unknown is not a metaphor.
        </p>
      </Reveal>
      <Reveal delay={1.6}>
        <p className="body whisper">
          The creatures are not hiding. They are walking around, and they have noticed us.
        </p>
      </Reveal>
    </>
  );
}

function CreaturesSlide() {
  return (
    <>
      <Reveal>
        <p className="kicker">viii. things that should not exist</p>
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
        <p className="kicker">ix. the scale of us</p>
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
        <p className="kicker">x. lights out</p>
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
  TitleSlide,
  AloneSlide,
  SilenceSlide,
  ShadowSlide,
  FireSlide,
  ContactSlide,
  HelplessSlide,
  InspirationSlide,
  CreaturesSlide,
  SmallSlide,
  ClosingSlide,
];
