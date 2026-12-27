# Offline use

BrickCode for **@boardname@** runs in your web browser at @homeurl@. An active internet connection is currently required to load the editor and compile your programs.

## Desktop app and PWA status

BrickCode **does not provide a standalone Electron offline app** for Windows or macOS.

We plan to support **Progressive Web App (PWA)** functionality so the editor can be installed directly from your browser.

### ~ hint

#### Offline mode is not available yet

PWA offline caching is not enabled yet, so BrickCode **does not currently work without an internet connection**. Until offline caching is implemented, keep an internet connection available when opening the editor, adding extensions, or compiling `.uf2` programs.

### ~

## Hosting BrickCode locally #local-serve

If you need to use the editor in an environment without internet access, you can host BrickCode locally on your own computer.

More experienced users can use the [PXT Toolchain](https://github.com/microsoft/pxt) with the @githubUrl@ repository and the [command line interface](/cli) (CLI) to serve the editor and compile projects locally. PXT also integrates with [Visual Studio Code](/code) for local development.
