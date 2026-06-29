export default function ArtistStatement() {
  return (
    <>
      {/* 1. Hero Quote Banner */}
      <section
        className="journey-hero-banner"
        style={{
          backgroundImage: 'url(https://img1.wsimg.com/isteam/ip/50760ed1-3642-4d94-a247-fc1fc9cb4599/345A3394.JPG)'
        }}
      >
        <div className="journey-hero-content">
          <span className="journey-hero-quote-mark">{'\u201C'}</span>
          <h2 className="journey-hero-quote">
            I DO NOT BUILD TO DECORATE.
            <br />
            I BUILD TO REMEMBER.
          </h2>
          <div className="journey-hero-divider"></div>
          <span className="journey-hero-name">Shreya Mahanot</span>
        </div>
      </section>

      {/* 2. Main Page Content Container */}
      <div className="journey-container">
        <div className="journey-body-text">
          <p>
            My work is an act of preservation — not just of form, but of feeling. I am not a sculptor of machines; I am a custodian of memory. Every weaved vintage car I create is not an object, but a <strong>relational artifact</strong> — something that carries the stillness of time, the intimacy of hands, and the silence of forgotten stories.
          </p>
          <p>
            I work with paper because it is <strong>humble, honest, and mortal</strong>.
          </p>
          <p>
            I roll it into pipes because I believe that fragility, when aligned with intention, becomes strength.
          </p>
          <p>
            I weave because I do not like to rush.
          </p>
          <p>
            Because legacy should not be built in a hurry.
          </p>
          <p>
            Each part I shape — bonnet, wheel, headlight, door — is handcrafted, not copied. No two parts are alike. No two relics are repeatable. And that's intentional.
          </p>
          <p>
            In a world obsessed with mass production, I stand for the <strong>singular, the soulful, and the slow</strong>.
          </p>
          <p>
            I do not use machines. I do not delegate the work.
          </p>
          <p>
            Everything I offer has passed through my fingertips, my thoughts, and my silence.
          </p>
          <p>
            My background as a <strong>diamond grader</strong> informs my discipline. It has taught me that light has its own language — that details, even the invisible ones, are what determine truth.
          </p>
          <p>
            And truth, to me, is the only luxury worth preserving.
          </p>
          <p>
            I document my inner landscape in <strong>Relic Diaries</strong>, where I translate process into poetry — not because I expect to be understood, but because I hope to be felt.
          </p>
          <p>
            In the end, I create so that <strong>time has a body</strong>.
          </p>
          <p>
            A body woven by hands, blessed by patience, and touched by memory.
          </p>
        </div>
      </div>

      {/* 3. Closing Quote Banner */}
      <section
        className="journey-hero-banner"
        style={{
          backgroundImage: 'url(https://img1.wsimg.com/isteam/ip/50760ed1-3642-4d94-a247-fc1fc9cb4599/345A3397.JPG)'
        }}
      >
        <div className="journey-hero-content">
          <span className="journey-hero-quote-mark">{'\u201C'}</span>
          <h2 className="journey-hero-quote">
            I BUILD TO REMEMBER — AND TO HELP OTHERS REMEMBER, TOO.
          </h2>
          <div className="journey-hero-divider"></div>
          <span className="journey-hero-name">Shreya Mahanot</span>
        </div>
      </section>
    </>
  )
}
