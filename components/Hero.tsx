import { Icon } from "./Icon";

/** Home opener: brand, one headline, one sentence, one aqua button, three lane ropes. */
export function Hero() {
  return (
    <section className="hero">
      <div className="rope" style={{ bottom: 34, opacity: 0.35 }} aria-hidden="true" />
      <div className="rope" style={{ bottom: 88, opacity: 0.25 }} aria-hidden="true" />
      <div className="rope" style={{ bottom: 142, opacity: 0.15 }} aria-hidden="true" />
      <div className="in pad">
        <div className="brand"><span><Icon name="wave" size={24} /></span>Ripple Swim Club</div>
        <h1>Swim classes for kids. Booked in a minute.</h1>
        <p>Pick a season, a time and a group, then pay. No phone calls needed.</p>
        <a className="btn-aqua" href="#seasons">See open seasons <Icon name="arrow-down" /></a>
      </div>
    </section>
  );
}
