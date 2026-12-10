// The line under the name on the home page. It used to guess what Calvin was doing right now from a shift schedule
// (on shift, asleep, at church, with the employer and town). That told anyone reading the site when he was at work or
// asleep, so it is now a fixed line. Change DEFAULT_LINE here if the role changes.

const DEFAULT_LINE = "EMT and nursing student";

export default function Status() {
  return (
    <p className="status is-on">
      <span className="dot" aria-hidden="true" />
      {DEFAULT_LINE}
    </p>
  );
}
