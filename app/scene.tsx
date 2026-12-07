import ScenePresentation from "./scene-presentation";
import { brand, projects } from "../src/data/studio";

export default function Scene({ hiring = false, showcase = projects }: { hiring?: boolean; showcase?: typeof projects }) {
  const { name, founder, location, portrait, hero, desk } = brand;
  return (
    <ScenePresentation
      hiring={hiring}
      brand={{ name, founder, location, portrait, hero, desk }}
      projects={showcase}
    />
  );
}
