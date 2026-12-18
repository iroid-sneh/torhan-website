import { PageHero, Btn } from "../components/ui";

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title={["Wrong", "~door."]} text="This page doesn't exist - but the welcome still stands.">
      <div className="hero__actions">
        <Btn to="/" arrow>Back home</Btn>
        <Btn to="/restaurants" variant="ghost">Our restaurants</Btn>
      </div>
    </PageHero>
  );
}
