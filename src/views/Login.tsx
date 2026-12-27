import { user } from "../../userConfig";

export const Login = ({ error }: { error?: string }) => (
  <>
    {error && (
      <p role="alert" class="alert">
        {error}!
      </p>
    )}

    <form method="post" action="/login" id="loginform">
      <input
        type="password"
        name="password"
        placeholder="Password"
        autofocus
        required
      />
      <button type="submit">Log in ʕง-ᴥ-ʔง</button>
    </form>

    <p>
      <small>
        <i>
          Not <a href="/">{user.displayName}</a>?{" "}
          <a href="https://github.com/chartaseus/microposting">
            fork this repo
          </a>{" "}
          to create your own microposting app.
        </i>
      </small>
    </p>
  </>
);
