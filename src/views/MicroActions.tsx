import type { Micro } from "../../types";

const DeleteButton = ({ micro }: { micro: Micro }) => (
  <>
    <button
      type="button"
      commandfor={`delete-${micro.id}`}
      command="show-modal"
    >
      Delete
    </button>
    <dialog id={`delete-${micro.id}`} closedby="any">
      <form action={`/${micro.id}/delete`} method="post">
        <p>
          Your micro will still be in the database. You can restore it later.
        </p>
        <button type="submit">Confirm</button>
      </form>
    </dialog>
  </>
);

const MicroActions = ({ micro }: { micro: Micro }) => (
  <div class="actions">
    <a href={`/${micro.id}/edit`}>Edit</a>
    {!micro.is_deleted && <DeleteButton micro={micro} />}
  </div>
);

export { MicroActions };
