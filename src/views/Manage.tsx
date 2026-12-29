import type { Micro } from "../../types";
import { Article } from "./Article";
import { MicroActions } from "./MicroActions";

export const Manage = ({ micros }: { micros: Micro[] }) => {
  return (
    <>
      <input type="checkbox" id="hide-deleted" />&nbsp;
      <label for="hide-deleted">hide deleted micros</label>
      {micros.map((micro) => (
        <Article
          key={micro.id}
          micro={micro}
          class={micro.is_deleted ? "deleted" : undefined}
        >
          <MicroActions micro={micro} />
        </Article>
      ))}
    </>
  );
};
