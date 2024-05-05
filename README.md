# WHS Timetable - Backend

## Getting Started

1. Login into GitLab Container Registry

```bash
docker login gitlab.w-hs.de:5050
```

2. Pull and start image:

```bash
docker run --name timetable-backend -p '8081:8081' -d gitlab.w-hs.de:5050/swt-timetable/whs-timetable-backend:latest
```

## Development Environment

### Build

1. Login into GitLab Container Registry

```bash
docker login gitlab.w-hs.de:5050
```

2. Build and Push Image

```bash
docker buildx build --platform linux/amd64,linux/arm64,linux/arm/v7 -t gitlab.w-hs.de:5050/swt-timetable/whs-timetable-backend --push .
```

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

1. Start the node server with `npm run dev`.
2. Open the _Run and Debug_ section of vscode and run **Debug Program**.
3. Now you can place breakpoints
