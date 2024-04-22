# WHS Timetable - Frontend
React + TypeScript + Vite

## Development Environment

### DEV CONTAINERS

Development container that can be used with VSCode.

It works on Linux, Windows and OSX.

#### Requirements

- [VS code](https://code.visualstudio.com/download) installed
- [VS code remote containers extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) installed
- [Docker](https://www.docker.com/products/docker-desktop) installed and running
- [Docker Compose](https://docs.docker.com/compose/install/) installed

#### Setup

Note that the development container will create the empty directories `~/.docker` and `~/.ssh` if you don't have them.

1. **For Docker on OSX or Windows without WSL**: ensure your home directory `~` is accessible by Docker.
2. **For Docker on Windows without WSL:** if you want to use SSH keys, bind mount your host `~/.ssh` to `/tmp/.ssh` instead of `~/.ssh` by changing the `volumes` section in the [docker-compose.yml](docker-compose.yml).
3. Open the command palette in Visual Studio Code (**CTRL+SHIFT+P**).
4. Select `Remote-Containers: Open Folder in Container...` and choose the project directory.

#### Debugging

_requires Chrome browser_

1. Start the node server with `npm run dev`.
2. Open the _Run and Debug_ section of vscode and run **Chrome Debug**.
3. Now you can place breakpoints
