# Microposting

A single-user self-hosted microblogging (a.k.a. microposting) app. Write short posts (called "micros") in
Markdown, and share them on a public page.

## Features

- Write micros in Markdown. You can embed images, video, audio and iframes
  from external sources.
- Add multiple tags to a micro.
- Permalink for every individual micro.
- Customizable structure and styles.
- Private interface to edit, soft-delete and restore micros. Soft-deleting
  removes a micro from the public pages but keeps it in the database.
- [Advanced] Get JSON data of your live microposts.

## Setup

1. Fork this repo
1. Duplicate `.env.example` and rename the file to `.env`
1. Set an encryption key for logins (see [Authentication](#authentication)).
1. Set your display name and timezone in [`userConfig.ts`](userConfig.ts) (see
   [Configuration](#configuration)).

After all of these are set up, run:

```shell
bun run start
```

and visit `http://localhost:3000` in your browser. You'll see the Microposting page (no posts yet) and a login button. Once you log in using the password you've set during [authentication](#authentication), you can then use **Post** and **Manage** to write and manage
your micros.

## Authentication

Two environment variables are required before you can log in.

### `ENCRYPTION_KEY`

Login sessions are stored in an encrypted cookie. You need a signing key to encrypt this cookie.

Get a minimum of 32 bytes of random string from `bun repl` (enter `require('crypto').randomBytes(32).toString('base64');`) or an online tool such as [this](https://www.w3schools.com/tools/tool_token_generator.php).
Paste the string as the value of `ENCRYPTION_KEY`.

### `PASSWORD_HASH`

You will need a password to log into your app, so that only you can post. We need to match this password with a value stored in the server to know if your password is correct, but we won't store the plain password in the `.env`, for extra security (in case it ever got committed to the repo or something). That's why we will match the hash instead. The simplest way to generate the hash of your password is using an online **bcrypt** tool such as [this](https://www.w3schools.com/tools/tool_bcrypt.php). If you encounter a password hash error, it might have not been read correctly, so check your `.env` and try preceding each `$` with a forward slash `\`, for example: `\$2a\$10\$y1...`.

### Notes

- Login sessions expires after 7 days of inactivity by default.
- Changing `ENCRYPTION_KEY` logs you out everywhere.
- Both values are secrets: only store them in the `.env` file which will be ignored by Git.

## Configuration

Set your display name and timezone in [`userConfig.ts`](userConfig.ts):

```ts
export const user = {
  timezone: "Asia/Jakarta", // IANA timezone, used to display post dates
  displayName: "your-chosen-name",
};
```

## Customizing

The public front page and individual micropost view are meant to be made your
own.

- **Header, footer, structure:** edit
  [`src/views/Microposting.tsx`](src/views/Microposting.tsx).
- **Styles:** edit [`src/public/microposting.css`](src/public/microposting.css). You can
  completely replace the content with your own CSS.

## JSON

You might want use your micros data somewhere else (e.g. display them on
your website, and only use this app as the backend). You can request your public
(undeleted) micros in a JSON format by adding `?json=1` to your url, for
example, assuming you host this app in `https://your-domain.com`: `https://your-domain.com/?json=1`.

## Disclaimer

This project was built with some AI assistance, but not vibe-coded. If you get the sense that the commits are unusually polished and coherent, it's because I was just rewriting this for self-hosting. This was originally a Val Town project of mine ([see the backup](https://github.com/chartaseus/vt-backup-microposting)), so the mistakes already happened over there and I've had the design and everything figured out by now.
